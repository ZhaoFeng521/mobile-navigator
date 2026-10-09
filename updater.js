"use strict";
const { requestUrl, requireApiVersion } = require("obsidian");
const BUILTIN_READ_CREDENTIAL = Object.freeze({ repository: "ZhaoFeng521/mobile-navigator", token: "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" });
const FILES = ["main.js", "styles.css", "manifest.json"];
const VERSION = /^(?:v)?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
function versionParts(value) {
  const match = typeof value === "string" && value.trim().match(VERSION);
  if (!match) throw new Error("版本号需为 x.y.z，例如 1.2.1");
  return match.slice(1).map(Number);
}
function compareVersions(a, b) {
  const left = versionParts(a), right = versionParts(b);
  for (let i = 0; i < 3; i++) if (left[i] !== right[i]) return left[i] > right[i] ? 1 : -1;
  return 0;
}
function repositoryName(input) {
  const value = String(input || "").trim().replace(/^https:\/\/github\.com\//i, "").replace(/\/$/, "").replace(/\.git$/, "");
  if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})\/[A-Za-z0-9_.-]+$/.test(value) || [".", ".."].includes(value.split("/")[1])) throw new Error("请填写 GitHub 用户名/仓库名，或对应的仓库链接");
  return value;
}
function assetAddress(asset, repository, authenticated = false) {
  if (!asset || !FILES.includes(asset.name)) throw new Error("Release 缺少插件安装文件");
  if (authenticated) {
    const prefix = `https://api.github.com/repos/${repository}/releases/assets/`;
    if (typeof asset.url !== "string" || !asset.url.toLowerCase().startsWith(prefix.toLowerCase()) || !/^\d+$/.test(asset.url.slice(prefix.length))) throw new Error("私有安装文件必须使用所选仓库的 GitHub API 下载地址");
    if (asset.size > 8 * 1024 * 1024) throw new Error(`${asset.name} 超过 8 MB，无法安装`);
    return asset.url;
  }
  let url;
  try { url = new URL(asset.browser_download_url); } catch { throw new Error("Release 的下载地址无效"); }
  const prefix = `/${repository}/releases/download/`.toLowerCase();
  if (url.protocol !== "https:" || url.hostname !== "github.com" || url.username || url.password || !url.pathname.toLowerCase().startsWith(prefix) || decodeURIComponent(url.pathname.split("/").at(-1)) !== asset.name) throw new Error("安装文件必须来自所选 GitHub 仓库的 Release");
  if (asset.size > 8 * 1024 * 1024) throw new Error(`${asset.name} 超过 8 MB，无法安装`);
  return url.href;
}
class GithubUpdater {
  constructor(plugin, request = requestUrl, compatible = requireApiVersion, builtinCredential = BUILTIN_READ_CREDENTIAL) {
    this.plugin = plugin; this.request = request; this.compatible = compatible;
    this.builtinCredential = builtinCredential;
    this.checking = false; this.installing = false;
  }
  async saveCredential(repository, token) {
    if (this.checking || this.installing) throw new Error("正在检查或安装更新，请稍候再保存令牌");
    const value = String(token || "").trim();
    if (!value || /\s/.test(value) || value.length > 4096) throw new Error("请输入有效的 GitHub 令牌");
    await this.persistCredential({ repository: repositoryName(repository), token: value });
  }
  async persistCredential(credential) {
    const root = this.plugin.manifest.dir || `${this.plugin.app.vault.configDir || ".obsidian"}/plugins/${this.plugin.manifest.id}`;
    await this.plugin.app.vault.adapter.write(`${root}/.update-auth.json`, JSON.stringify(credential));
    this.credentialPromise = null;
  }
  async activate(repository, token) {
    if (this.checking || this.installing) throw new Error("正在检查或安装更新，请稍候再激活。");
    const selected = repositoryName(repository);
    let value = String(token || "").trim();
    if (!value) {
      const existing = await this.credential();
      if (existing?.repository.toLowerCase() === selected.toLowerCase()) value = existing.token;
    }
    if (!value || /\s/.test(value) || value.length > 4096) throw new Error("请输入有效的 GitHub Token 密钥。");
    if (this.checking || this.installing) throw new Error("正在检查或安装更新，请稍候再激活。");
    this.checking = true;
    try {
      const credential = { repository: selected, token: value };
      // Verify the supplied key in memory. Failed activation never overwrites
      // a working key, and even same-version releases must validate the manifest.
      const response = await this.download(`https://api.github.com/repos/${selected}/releases/latest`, true, credential);
      const release = response.json;
      if (release?.draft || release?.prerelease || !release?.tag_name) throw new Error("暂时无法验证更新服务，请稍后重试。");
      versionParts(release.tag_name);
      for (const name of FILES) assetAddress(release.assets?.find(asset => asset.name === name && asset.state === "uploaded"), selected, true);
      const asset = release.assets.find(asset => asset.name === "manifest.json");
      const manifestResponse = await this.download(assetAddress(asset, selected, true), false, credential);
      await this.verify(asset, manifestResponse);
      this.validateManifest(JSON.parse(manifestResponse.text), release.tag_name);
      credential.activatedAt = Date.now();
      await this.persistCredential(credential);
      return { activatedAt: credential.activatedAt };
    } finally { this.checking = false; }
  }
  builtInCredential() {
    const value = this.builtinCredential;
    return value?.repository?.toLowerCase() === repositoryName(this.plugin.settings.updateRepository).toLowerCase() ? {...value,activatedAt:null} : null;
  }
  async credential() {
    if (!this.credentialPromise) this.credentialPromise = (async () => {
      const { manifest, app } = this.plugin, adapter = app.vault.adapter;
      const root = manifest.dir || `${app.vault.configDir || ".obsidian"}/plugins/${manifest.id}`;
      const path = `${root}/.update-auth.json`;
      if (!await adapter.exists(path)) return this.builtInCredential();
      try {
        const data = JSON.parse(await adapter.read(path));
        if (typeof data.token !== "string" || !data.token.trim()) return this.builtInCredential();
        const savedRepository = repositoryName(data.repository);
        // Old installations retain credentials for navigator-cards. They must
        // not suppress the built-in credential for the selected repository.
        if (savedRepository.toLowerCase() !== repositoryName(this.plugin.settings.updateRepository).toLowerCase()) return this.builtInCredential();
        return { repository: savedRepository, token: data.token.trim(), activatedAt: Number.isFinite(data.activatedAt) && data.activatedAt > 0 ? data.activatedAt : null };
      } catch { throw new Error("本地更新认证配置无效，请在插件更新设置中重新保存令牌"); }
    })();
    return this.credentialPromise;
  }
  async authenticationReady(repository) {
    const credential = await this.credential();
    return !!credential && credential.repository.toLowerCase() === repository.toLowerCase();
  }
  async installedAt() {
    const { manifest, app } = this.plugin;
    const root = manifest.dir || `${app.vault.configDir || ".obsidian"}/plugins/${manifest.id}`;
    try {
      const installed = JSON.parse(await app.vault.adapter.read(`${root}/manifest.json`));
      return installed.version === manifest.version && Number.isFinite(installed.updatedAt) && installed.updatedAt > 0 ? installed.updatedAt : null;
    } catch { return null; }
  }
  async assetDownload(asset, repository) {
    return this.download(assetAddress(asset, repository, await this.authenticationReady(repository)));
  }
  async download(url, json = false, credentialOverride = undefined) {
    let timer;
    try {
      const headers = { Accept: json ? "application/vnd.github+json" : "application/octet-stream" };
      const credential = credentialOverride === undefined ? await this.credential() : credentialOverride;
      if (credential) {
        const prefix = `https://api.github.com/repos/${credential.repository}/`.toLowerCase();
        if (url.toLowerCase().startsWith(prefix)) { headers.Authorization = `Bearer ${credential.token}`; headers["X-GitHub-Api-Version"] = "2022-11-28"; }
      }
      const result = await Promise.race([this.request({ url, headers, throw: false }), new Promise((_, reject) => { timer = setTimeout(() => reject(new Error("连接 GitHub 超时，请稍后重试")), 20000); })]);
      if (result.status === 404) throw new Error("GitHub 返回 404：更新仓库、Release 或安装文件不存在，或当前密钥无读取权限。请核对仓库地址和密钥；私密仓库无权限时也会返回 404。");
      if (result.status === 401) throw new Error("GitHub 认证已失效，请在插件更新设置中更换令牌");
      if ([403, 429].includes(result.status)) {
        const headers = Object.fromEntries(Object.entries(result.headers || {}).map(([key,value]) => [key.toLowerCase(),String(value)]));
        const message = result.json?.message || "";
        if (/resource not accessible|permission|forbidden/i.test(message) && !/rate limit/i.test(message)) throw new Error("GitHub 拒绝访问：更新密钥可能没有此仓库的读取权限。");
        const reset = Number(headers["x-ratelimit-reset"]);
        const suffix = headers["x-ratelimit-remaining"] === "0" && reset > 0 ? `，预计 ${new Date(reset * 1000).toLocaleTimeString()} 恢复` : headers["retry-after"] ? `，请等待 ${headers["retry-after"]} 秒` : "，请稍后重试";
        throw new Error("GitHub 请求受限" + suffix);
      }
      if (result.status !== 200) throw new Error(`GitHub 下载失败（${result.status}）`);
      if (result.text.length > 8 * 1024 * 1024) throw new Error("下载内容过大，已取消");
      return result;
    } finally { clearTimeout(timer); }
  }
  validateManifest(manifest, releaseVersion) {
    if (manifest?.id !== this.plugin.manifest.id) throw new Error("在线插件 ID 与当前插件不一致，已取消更新");
    if (compareVersions(manifest.version, releaseVersion) !== 0 || !/^\d+\.\d+\.\d+$/.test(manifest.version)) throw new Error("Release 标签与 manifest.json 的版本不一致");
    if (typeof manifest.minAppVersion !== "string" || !this.compatible?.(manifest.minAppVersion)) throw new Error(`此版本需要 Obsidian ${manifest.minAppVersion || "更新版本"} 或更高版本`);
    if (this.plugin.app.isMobile && manifest.isDesktopOnly === true) throw new Error("此版本仅支持电脑，不能安装到手机");
    if (!manifest.name || !manifest.author || typeof manifest.description !== "string") throw new Error("在线 manifest.json 缺少必要信息");
  }
  async verify(asset, response) {
    if (!asset.digest) return;
    if (!/^sha256:[0-9a-f]{64}$/i.test(asset.digest)) throw new Error(`${asset.name} 的校验信息无效`);
    if (!globalThis.crypto?.subtle || !response.arrayBuffer) throw new Error("当前环境无法校验下载文件，请更新 Obsidian 后重试");
    const hash = await crypto.subtle.digest("SHA-256", response.arrayBuffer);
    const actual = [...new Uint8Array(hash)].map(byte => byte.toString(16).padStart(2, "0")).join("");
    if (actual !== asset.digest.slice(7).toLowerCase()) throw new Error(`${asset.name} 校验失败，已取消更新`);
  }
  async listVersions() {
    if (this.checking || this.installing) throw new Error("正在检查或安装更新，请稍候");
    this.checking = true;
    try {
      const repository = repositoryName(this.plugin.settings.updateRepository), versions = new Map();
      const authenticated = await this.authenticationReady(repository);
      for (let page = 1; page <= 10; page++) {
        const response = await this.download(`https://api.github.com/repos/${repository}/releases?per_page=100&page=${page}`, true);
        if (!Array.isArray(response.json)) throw new Error("版本列表无效，请稍后重试");
        for (const release of response.json) {
          if (release.draft || release.prerelease || !VERSION.test(release.tag_name)) continue;
          try {
            for (const name of FILES) assetAddress(release.assets?.find(item => item.name === name && item.state === "uploaded"), repository, authenticated);
            const version = release.tag_name.replace(/^v/, "");
            if (!versions.has(version)) versions.set(version, { version, tag: release.tag_name });
          } catch { /* Incomplete releases cannot be installed. */ }
        }
        if (response.json.length < 100) break;
      }
      return [...versions.values()].sort((a, b) => compareVersions(b.version, a.version));
    } finally { this.checking = false; }
  }
  async check(tag = null) {
    if (this.checking || this.installing) throw new Error("正在检查或安装更新，请稍候");
    this.checking = true;
    try {
      const repository = repositoryName(this.plugin.settings.updateRepository);
      const selected = tag !== null;
      if (selected) versionParts(tag);
      const response = await this.download(`https://api.github.com/repos/${repository}/releases/${selected ? "tags/" + encodeURIComponent(tag) : "latest"}`, true);
      const release = response.json;
      if (release?.draft || release?.prerelease || !release?.tag_name) throw new Error("暂时没有可用的正式 Release");
      versionParts(release.tag_name);
      if (selected && compareVersions(tag, release.tag_name) !== 0) throw new Error("返回的版本与所选版本不一致");
      const difference = compareVersions(release.tag_name, this.plugin.manifest.version);
      const result = { repository, current: this.plugin.manifest.version, latest: release.tag_name.replace(/^v/, ""), notes: typeof release.body === "string" ? release.body : "", newer: difference > 0, selected, downgrade: difference < 0, installable: selected || difference > 0, assets: {}, blocked: "", manifest: null };
      if (!result.installable) return Object.freeze(result);
      try {
        const authenticated = await this.authenticationReady(repository);
        for (const name of FILES) { const asset = release.assets?.find(item => item.name === name && item.state === "uploaded"); assetAddress(asset, repository, authenticated); result.assets[name] = asset; }
        const downloaded = await this.assetDownload(result.assets["manifest.json"], repository);
        await this.verify(result.assets["manifest.json"], downloaded);
        result.manifest = JSON.parse(downloaded.text);
        this.validateManifest(result.manifest, result.latest);
      } catch (error) { result.blocked = error.message; }
      return Object.freeze(result);
    } finally { this.checking = false; }
  }
  async install(candidate, progress = () => {}) {
    if (this.installing || this.checking) throw new Error("已有更新任务正在执行");
    if ((!candidate.newer && !candidate.selected) || candidate.blocked) throw new Error(candidate.blocked || "请先选择并检查要安装的版本");
    if (repositoryName(this.plugin.settings.updateRepository) !== candidate.repository) throw new Error("更新来源已改变，请重新检查更新");
    this.installing = true;
    const { app, manifest } = this.plugin, adapter = app.vault.adapter;
    const root = manifest.dir || `${app.vault.configDir || ".obsidian"}/plugins/${manifest.id}`;
    const backup = `${root}/update-backups/${manifest.version}-${Date.now()}`;
    const originals = new Map(), changed = [];
    let reloadStarted = false;
    try {
      const downloaded = {};
      // Finish downloading and validating everything before touching local files.
      for (const name of FILES) {
        progress(`下载 ${name}…`);
        const asset = candidate.assets[name], response = await this.assetDownload(asset, candidate.repository);
        await this.verify(asset, response);
        downloaded[name] = response.text;
      }
      const online = JSON.parse(downloaded["manifest.json"]);
      this.validateManifest(online, candidate.latest);
      if (!candidate.selected && compareVersions(online.version, manifest.version) <= 0) throw new Error("在线版本不高于当前版本，已取消安装");
      // Historical releases keep their original code, while the installed
      // plugin retains the current product name and author after a rollback.
      online.name = "Mobile Navigator"; online.author = "ZhaoFeng";
      // Keep the installation time with the manifest, so failed writes or
      // reloads restore the original version and its timestamp together.
      online.updatedAt = Date.now();
      downloaded["manifest.json"] = JSON.stringify(online, null, 2) + "\n";
      if (!downloaded["main.js"].trim() || !downloaded["styles.css"].trim()) throw new Error("安装文件为空，已取消更新");
      new Function("require", "module", "exports", downloaded["main.js"]); // Parse only; never execute downloaded code during validation.
      progress("备份当前版本…");
      const parent = `${root}/update-backups`;
      if (!await adapter.exists(parent)) await adapter.mkdir(parent);
      await adapter.mkdir(backup);
      for (const name of FILES) {
        const path = `${root}/${name}`;
        const value = await adapter.exists(path) ? await adapter.read(path) : null;
        originals.set(name, value);
        if (value !== null) await adapter.write(`${backup}/${name}`, value);
      }
      if (this.plugin.cardsUnloaded) throw new Error("插件已停用，请重新启用后再更新");
      progress("安装更新…");
      await this.plugin.workQueue; await this.plugin.settingsSaveQueue;
      for (const name of FILES) { changed.push(name); await adapter.write(`${root}/${name}`, downloaded[name]); }
      const manager = app.plugins;
      if (!["unloadPlugin", "loadManifests", "loadPlugin"].every(key => typeof manager?.[key] === "function")) return { version: online.version, backup, restartRequired: true };
      progress("重新加载插件…"); reloadStarted = true;
      await manager.unloadPlugin(manifest.id);
      await manager.loadManifests();
      await manager.loadPlugin(manifest.id);
      if (manager.plugins?.[manifest.id]?.manifest.version !== online.version) throw new Error("新版插件加载失败");
      return { version: online.version, backup, restartRequired: false };
    } catch (error) {
      const failures = [];
      // A partially failed write can also change its file, so it is included.
      for (const name of changed.reverse()) {
        try { const value = originals.get(name); if (value === null) { if (await adapter.exists(`${root}/${name}`)) await adapter.remove(`${root}/${name}`); } else await adapter.write(`${root}/${name}`, value); }
        catch { failures.push(name); }
      }
      if (reloadStarted && !failures.length) {
        try { await app.plugins.unloadPlugin(manifest.id); await app.plugins.loadManifests(); await app.plugins.loadPlugin(manifest.id); }
        catch { failures.push("旧版本重新加载"); }
      }
      if (failures.length) throw new Error(`更新失败：${error.message}。恢复未完成：${failures.join("、")}。备份位置：${backup}`);
      throw new Error(`更新失败：${error.message}${changed.length ? "；已恢复原版本" : ""}`);
    } finally { this.installing = false; }
  }
}
module.exports = { GithubUpdater, compareVersions, repositoryName };
