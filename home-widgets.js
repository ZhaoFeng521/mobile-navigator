"use strict";
const { tr } = require("./localization.js");
const { Modal, Notice, TFile, setIcon } = require("obsidian");
const node = (parent, tag, className, value) => {
  const child = parent.ownerDocument.createElement(tag);
  if (className) child.className = className;
  if (value !== undefined) child.textContent = value;
  parent.appendChild(child); return child;
};
function button(parent, label, icon, callback, className = "") {
  const el = node(parent, "button", "nc-fixed-button " + className);
  el.type = "button"; el.setAttribute("aria-label", label);
  if (icon) setIcon(node(el, "span", "nc-fixed-icon"), icon);
  node(el, "span", "", label);
  el.addEventListener("click", event => {
    event.preventDefault(); event.stopPropagation();
    Promise.resolve().then(() => callback?.(event, el)).catch(error => new Notice(error.message));
  });
  return el;
}
const dayKey = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
function readingExcerpt(body) {
  const paragraphs=[];let fenced=false;
  for(const line of body.split(/\r?\n/)) {
    if(/^\s*(```|~~~)/.test(line)){fenced=!fenced;continue;}
    if(fenced||/^\s*(?:#+\s|[-*+]\s+\[[ xX]\])/.test(line))continue;
    const clean=text(line).replace(/(?:^|\s)#[\p{L}\p{N}_/-]+/gu,'').trim();
    if(clean)paragraphs.push(clean);
    if(paragraphs.length===3)break;
  }
  return paragraphs.join(' ').slice(0,500);
}
const text=v=>String(v??"").replace(/!\[\[[^\]]*\]\]/g,"").replace(/\[\[([^|\]]+)(?:\|([^\]]+))?\]\]/g,(_,a,b)=>b||a).replace(/!\[[^\]]*\]\([^)]*\)/g,"").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/^\s*#+\s*/gm,"").replace(/[*_`]/g,"").trim();
function parse(file,content,cache){
 const lines=content.split(/\r?\n/),header=content.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[0]||"",front={};
 for(const line of header.split(/\r?\n/)){const m=line.match(/^([\w-]+):\s*(.+)$/);if(m)front[m[1]]=m[2].trim().replace(/^["']|["']$/g,"");}Object.assign(front,cache?.frontmatter||{});
 const body=content.slice(header.length),tags=new Set((cache?.tags||[]).map(x=>String(x.tag||"").replace(/^#/,"")));
 for(const m of body.matchAll(/(?:^|\s)#([\p{L}\p{N}_/-]+)/gu))tags.add(m[1]);
 if(front.tags){const values=Array.isArray(front.tags)?front.tags:String(front.tags).replace(/[\[\]"']/g,"").split(/[,\s]+/);for(const v of values)if(v)tags.add(String(v).replace(/^#/,""));}
 const tasks=[];let fenced=false,frontEnd=header?header.split(/\r?\n/).length-1:0;
 lines.forEach((line,index)=>{if(index<frontEnd)return;if(/^\s*(```|~~~)/.test(line)){fenced=!fenced;return;}if(fenced)return;const m=line.match(/^(\s*(?:[-*+]|\d+\.)\s+\[)([ xX])(\]\s*)(.+)$/);if(m&&m[4].trim())tasks.push({path:file.path,line:index,original:line,label:text(m[4]),done:m[2]!==' '});});
 return {file,front,tags:[...tags],tasks,excerpt:readingExcerpt(body)};
}

class HomeWidgetsService {
  constructor(plugin, workbench) {
    this.plugin=plugin; this.workbench=workbench; this.app=plugin.app;
    this.parsed=new Map(); this.readingLeaves=new WeakSet(); this.allowed=new Set(); this.roots=new Set();
  }
  normalize() {
    const s=this.plugin.settings, seen=new Set();
    s.homeReadingHistory=(Array.isArray(s.homeReadingHistory)?s.homeReadingHistory:[])
      .filter(record=>record&&typeof record.path==='string'&&!seen.has(record.path)&&seen.add(record.path)).slice(0,20)
      .map(record=>({path:record.path,state:Object.fromEntries(Object.entries(record.state||{}).filter(([key,value])=>['mode','scroll','line','page','subpath'].includes(key)&&(typeof value==='string'||Number.isFinite(value)))),scrollTop:Math.max(0,Number(record.scrollTop)||0),updated:Number(record.updated)||0}));
    // Leave advanced edition preferences on disk so switching editions is reversible.
  }
  recordActivity(file) { if (file instanceof TFile) this.parsed.delete(file.path); }
 start(){this.currentDay=dayKey();this.dayTimer=window.setInterval(()=>{const today=dayKey();if(today!==this.currentDay){this.currentDay=today;this.plugin.scheduleViewRefresh();}},60000);this.plugin.register?.(()=>window.clearInterval(this.dayTimer));this.app.workspace.getLeavesOfType('markdown').forEach(leaf=>this.watchReading(leaf));}
 watchReading(leaf){if(!leaf||this.readingLeaves.has(leaf))return;this.readingLeaves.add(leaf);const capture=()=>{if(!this.plugin.cardsUnloaded)this.captureReading(leaf);};this.plugin.registerEvent?.(leaf.on('history-change',()=>{this.watchReading(leaf);capture();}));const host=leaf.containerEl;host?.addEventListener('scroll',capture,true);this.plugin.register?.(()=>host?.removeEventListener('scroll',capture,true));}
 captureReading(leaf){const f=leaf?.view?.file;if(!(f instanceof TFile)||this.workbench.core.isManagedNavigatorFile(f,this.app.metadataCache,this.plugin.managedPaths)||!this.allowed.has(f.path))return;const source=leaf.getViewState?.()?.state||leaf.view.getState?.()||{},state={};for(const key of ['mode','scroll','line','page','subpath'])if(typeof source[key]==='number'||typeof source[key]==='string')state[key]=source[key];const host=leaf.view.containerEl?.querySelector('.cm-scroller')||leaf.view.previewMode?.containerEl;const record={path:f.path,state,scrollTop:Math.max(0,host?.scrollTop||0),updated:Date.now()};this.plugin.settings.homeReading=record;this.plugin.settings.homeReadingHistory=[record,...(this.plugin.settings.homeReadingHistory||[]).filter(x=>x.path!==f.path)].slice(0,20);this.persistSoon();}
 persistSoon(){if(this.persistTimer)window.clearTimeout(this.persistTimer);this.persistTimer=window.setTimeout(()=>{this.persistTimer=null;this.plugin.saveSettings().catch(e=>console.error(tr("[navigator-cards] 保存阅读记录失败"),e));},500);}
 async prepare(notes){this.allowed=new Set(notes.map(f=>f.path));const md=notes.filter(f=>f.extension==='md');const parsed=new Array(md.length);let cursor=0,skipped=0;await Promise.all(Array.from({length:Math.min(8,md.length)},async()=>{while(cursor<md.length){const index=cursor++,file=md[index],signature=`${file.stat?.mtime}:${file.stat?.size}`;if(file.stat?.size>2*1024*1024){skipped++;continue;}let cached=this.parsed.get(file.path);if(cached?.signature===signature){parsed[index]=cached.value;continue;}try{const content=await this.app.vault.cachedRead(file);const value=parse(file,content,this.app.metadataCache.getFileCache(file));this.parsed.set(file.path,{signature,value});parsed[index]=value;}catch{skipped++;}}}));for(const path of this.parsed.keys())if(!this.allowed.has(path))this.parsed.delete(path);const entries=parsed.filter(Boolean),byPath=new Map(entries.map(e=>[e.file.path,e])),tags=new Map();for(const e of entries)for(const tag of e.tags)tags.set(tag,(tags.get(tag)||0)+1);return {notes,entries,byPath,tags,skipped};}
 async toggleTask(task,done){return this.workbench.run(async()=>{const file=this.app.vault.getAbstractFileByPath(task.path);if(!(file instanceof TFile)||!this.allowed.has(file.path))throw new Error(tr("任务来源已不存在或被隐藏。"));const transform=content=>{const lines=content.split(/(\r?\n)/),position=task.line*2;if(lines[position]!==task.original)throw new Error(tr("任务已在其他地方修改，请刷新后再试。"));lines[position]=lines[position].replace(/^(\s*(?:[-*+]|\d+\.)\s+\[)[ xX](\])/,(_,a,b)=>a+(done?'x':' ')+b);return lines.join('');};if(typeof this.app.vault.process==='function')await this.app.vault.process(file,transform);else await this.app.vault.modify(file,transform(await this.app.vault.read(file)));this.parsed.delete(file.path);this.plugin.scheduleViewRefresh();});}
 async openReading(file,leaf,saved){await this.plugin.openOrdinaryFile(file,saved?.state?.mode||null,false,leaf,saved?.path===file.path?saved.state:null);if(saved?.path!==file.path||!saved.scrollTop)return;const win=leaf.view.containerEl?.ownerDocument.defaultView||window;win.requestAnimationFrame(()=>win.requestAnimationFrame(()=>{if(leaf.view.file?.path!==file.path)return;const host=leaf.view.containerEl?.querySelector('.cm-scroller')||leaf.view.previewMode?.containerEl;if(host)host.scrollTop=saved.scrollTop;}));}
  section(root, id, title, subtitle, count) {
    const section=node(root,"section","nc-fixed-section nc-fixed-"+id);
    section.dataset.section=id; section.setAttribute("aria-label",title);
    const head=node(section,"div","nc-fixed-section-head"), copy=node(head,"div");
    node(copy,"span","nc-fixed-eyebrow",subtitle);
    const heading=node(copy,"h2","nc-fixed-heading",title);
    if (count !== undefined) node(heading,"span","nc-fixed-count",String(count));
    return {section,head};
  }
  scroll(parent, label, className="") {
    const list=node(parent,"div","nc-fixed-scroll "+className);
    list.tabIndex=0; list.setAttribute("role","region"); list.setAttribute("aria-label",label);
    return list;
  }
  empty(parent, message, icon) {
    const empty=node(parent,"div","nc-fixed-empty");
    if (icon) setIcon(node(empty,"span","nc-fixed-icon"),icon);
    node(empty,"p","",message);
  }
  readingCandidates(model,limit=4) {
    const byPath=new Map(model.notes.map(file=>[file.path,file])), seen=new Set(), result=[];
    const add=(path,saved)=>{const file=byPath.get(path);if (!file||seen.has(path)) return;seen.add(path);result.push({file,saved});};
    const current=this.plugin.settings.homeReading; if(current)add(current.path,current);
    for(const record of this.plugin.settings.homeReadingHistory||[]) add(record.path,record);
    add(this.plugin.settings.lastOpenedNote,null);
    for(const file of [...model.notes].sort((a,b)=>(b.stat?.mtime||0)-(a.stat?.mtime||0)))add(file.path,null);
    return result.slice(0,limit);
  }
  renderStatistics(root, model) {
    const {section}=this.section(root,"stats",tr("笔记库统计"),"YOUR LIBRARY");
    const monday=new Date();monday.setHours(0,0,0,0);monday.setDate(monday.getDate()-((monday.getDay()+6)%7));
    const weekly=model.notes.filter(f=>f.stat?.ctime>=monday.getTime()).length;
    const metrics=node(section,"div","nc-fixed-metrics");
    for(const [value,label] of [[model.notes.length,tr("全部文件")],[weekly,tr("本周新增")],[model.tags.size,tr("标签")]]){const metric=node(metrics,"div","nc-fixed-metric");node(metric,"strong","",value.toLocaleString());node(metric,"span","",label);}
    const caption=node(section,"p","nc-fixed-library-caption",["md","pdf","canvas"].map(type=>model.notes.filter(file=>file.extension===type).length+" "+({md:tr("篇笔记"),pdf:tr("个 PDF"),canvas:tr("个 Canvas")})[type]).join(" · "));
    caption.title=tr("按当前可浏览的笔记、PDF 和 Canvas 统计");
    return section;
  }
  renderReading(root, model, leaf, full=false) {
    const candidates=this.readingCandidates(model,full?20:2), {section,head}=this.section(root,"reading",tr("继续阅读"),"",undefined);
    if(!full)button(head,tr("查看全部"),"arrow-up-right",()=>this.workbench.openView("reading",leaf),"nc-fixed-text-action");
    const list=node(section,"div","nc-fixed-reading-list");
    if(!candidates.length){this.empty(list,tr("打开笔记或资料后，从这里接着读。"),"book-open");return;}
    for(const {file,saved} of candidates){
      const row=node(list,"article","nc-fixed-reading-row");row.dataset.path=file.path;
      const mark=node(row,"div","nc-fixed-file-mark");setIcon(node(mark,"span","nc-fixed-icon"),file.extension==='pdf'?'file-text':file.extension==='canvas'?'layout-dashboard':'book-open');node(mark,"small","",file.extension.toUpperCase());
      const copy=node(row,"div","nc-fixed-reading-copy");
      const link=node(copy,"h3","nc-fixed-reading-link",file.basename);link.title=file.path;
      let excerpt=model.byPath.get(file.path)?.excerpt?.replace(/\s+/g,' ').trim();
      if(excerpt?.startsWith(file.basename))excerpt=excerpt.slice(file.basename.length).trim();
      if(full&&excerpt)node(copy,"p","nc-fixed-reading-excerpt",excerpt.slice(0,180));
      const path=node(copy,"p","nc-fixed-path",file.path);path.title=file.path;
      const position=Number(saved?.state?.page)>0?tr("第 {0} 页", [saved.state.page]):saved?.scrollTop>0?tr("上次位置"):tr("继续阅读");
      const open=button(row,position,"arrow-up-right",()=>saved?this.openReading(file,leaf,saved):this.plugin.openOrdinaryFile(file,null,false,leaf),"nc-fixed-reading-open");open.setAttribute("aria-label",tr("继续阅读：{0}", [file.basename]));
    }
  }
  renderTasks(root, model, leaf, full=false) {
    const tasks=model.entries.flatMap(entry=>entry.tasks).filter(task=>!task.done);
    const {section,head}=this.section(root,"tasks",tr("待办清单"),"ONE THING AT A TIME",tasks.length);
    const list=node(section,"div","nc-fixed-task-list");
    if(!tasks.length)this.empty(list,tr("暂时没有未完成的待办，留点时间给自己。"),"check-check");
    for(const task of (full?tasks:tasks.slice(0,3))){
      const row=node(list,"div","nc-fixed-task-row"), checkLabel=node(row,"label","nc-fixed-task-check"),check=node(checkLabel,"input");check.type="checkbox";check.setAttribute("aria-label",tr("完成：{0}", [task.label]));
      const copy=node(row,"div","nc-fixed-task-copy");
      const link=node(copy,"p","nc-fixed-task-link",task.label);link.title=task.label;
      const path=node(copy,"small","nc-fixed-path",task.path);path.title=task.path;
      if(full)button(row,tr("打开来源"),"arrow-up-right",()=>{const file=this.app.vault.getAbstractFileByPath(task.path);if(file instanceof TFile)return this.plugin.openOrdinaryFile(file,null,false,leaf);throw new Error(tr("任务来源已不存在。"));},"nc-fixed-task-source");
      check.addEventListener("change",async()=>{check.disabled=true;try{await this.toggleTask(task,check.checked);}catch(error){check.checked=false;new Notice(error.message);}finally{check.disabled=false;}});
    }
    if(full)node(section,"p","nc-fixed-footnote",tr("{0} 篇笔记中的待办", [new Set(tasks.map(task=>task.path)).size])+(model.skipped?" · "+tr("{0} 个较大或不可读取文件未计入", [model.skipped]):""));
    else button(section,tr("查看全部"),"arrow-up-right",()=>this.workbench.openView("tasks",leaf),"nc-fixed-section-more");
  }
  renderTags(root, model, leaf, full=false) {
    const {section}=this.section(root,"tags",tr("标签漫游"),"FOLLOW YOUR CURIOSITY",model.tags.size);
    const list=node(section,"div","nc-fixed-tags-list");
    const tags=[...model.tags].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
    if(!tags.length)this.empty(list,tr("在笔记中添加 #标签，让想法有迹可循。"),"hash");
    for(const [tag,count] of (full?tags:tags.slice(0,5))){
      const files=model.entries.filter(entry=>entry.tags.includes(tag)).map(entry=>entry.file);
      const link=button(list,"#"+tag,null,()=>this.showFiles(tr("标签：#{0}", [tag]),files,leaf),"nc-fixed-tag");
      link.setAttribute("aria-label","#"+tag+" · "+count);link.title=tag+" · "+tr("{0} 篇笔记", [count]);
      node(link,"small","",count);
    }
    if(!full)button(section,tr("查看全部"),"arrow-up-right",()=>this.workbench.openView("tags",leaf),"nc-fixed-section-more");
  }
  async render(block, parent, model) {
    block.homeWidgetsCleanup?.();
    if(this.plugin.cardsUnloaded||block.cardLifecycleActive===false||!parent.isConnected)return;
    const root=node(parent,"div","nc-fixed-workbench");root.setAttribute("aria-label",tr("固定工作台"));this.roots.add(root);
    const leaf=this.plugin.leafForElement(block.contentEl);this.watchReading(leaf);
    const layout=node(root,"div","nc-fixed-layout");
    const stats=this.renderStatistics(layout,model), page=parent.closest('.nc-page');
    const header=page?.querySelector(':scope > .nc-floating-header');
    if(header)stats.prepend(header);
    this.renderReading(layout,model,leaf);this.renderTasks(layout,model,leaf);this.renderTags(layout,model,leaf);
    block.homeWidgetsCleanup=(restoreHeader=true)=>{
      // Keep the shared controls alive when data refreshes replace the body.
      if(restoreHeader&&header?.parentElement===stats)page.insertBefore(header,page.firstChild);
      this.roots.delete(root);block.homeWidgetsCleanup=null;
    };
    block.notifySizeChange();
  }
  renderCollection(block,parent,model,id) {
    const root=node(parent,"div","nc-fixed-workbench nc-fixed-collection");
    const leaf=this.plugin.leafForElement(block.contentEl);
    if(id==='tasks')this.renderTasks(root,model,leaf,true);
    else if(id==='tags')this.renderTags(root,model,leaf,true);
    else this.renderReading(root,model,leaf,true);
    block.notifySizeChange();
  }
  showFiles(title,files,leaf) {
    const modal=new Modal(this.app);modal.titleEl.textContent=title;modal.modalEl.classList.add("nc-workbench-modal","nc-fixed-tags-modal","nc-sheet");this.plugin.applyAppearance(modal.modalEl);modal.modalEl.setAttribute("role","dialog");modal.modalEl.setAttribute("aria-label",title);
    const tools=node(modal.contentEl,"div","nc-fixed-tag-tools");
    const searchRow=node(modal.contentEl,"div","nc-fixed-tag-search-row");searchRow.hidden=true;
    const input=node(searchRow,"input","nc-create-input");input.type="search";input.placeholder=tr("搜索笔记名称或路径");input.setAttribute("aria-label",tr("搜索标签笔记"));
    const list=this.scroll(modal.contentEl,tr("标签笔记列表"),"nc-fixed-tag-files");
    const draw=()=>{list.replaceChildren();const query=input.value.trim().toLocaleLowerCase(),matches=files.filter(file=>file.path.toLocaleLowerCase().includes(query));
      for(const file of matches){const row=button(list,file.basename,"file-text",()=>{modal.close();return this.plugin.openOrdinaryFile(file,null,false,leaf);},"nc-fixed-tag-file");node(row,"small","nc-fixed-path",file.path);}
      if(!matches.length)this.empty(list,tr("没有匹配的笔记。"));
    };
    const toggle=button(tools,tr("搜索"),"search",()=>{searchRow.hidden=false;toggle.setAttribute('aria-expanded','true');input.focus({preventScroll:true});},"nc-fixed-tag-search-toggle");
    toggle.setAttribute('aria-expanded','false');
    const closeSearch=()=>{input.blur();input.value='';searchRow.hidden=true;toggle.setAttribute('aria-expanded','false');draw();toggle.focus({preventScroll:true});};
    button(searchRow,tr("关闭搜索"),"x",closeSearch,"nc-fixed-tag-search-close");
    input.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();closeSearch();}});
    input.addEventListener("input",draw);draw();button(modal.contentEl,tr("关闭"),null,()=>modal.close(),"nc-fixed-modal-close");
    modal.onOpen=()=>{modal.modalEl.tabIndex=-1;modal.modalEl.focus({preventScroll:true});};modal.onClose=()=>modal.contentEl.replaceChildren();modal.open();
  }
  migrate(oldPath,newPath) {
    const match=path=>typeof path==='string'&&(path===oldPath||path.startsWith(oldPath+'/'));let changed=false;
    const reading=this.plugin.settings.homeReading;if(reading&&match(reading.path)){this.plugin.settings.homeReading=newPath===null?null:{...reading,path:newPath+reading.path.slice(oldPath.length)};changed=true;}
    this.plugin.settings.homeReadingHistory=(this.plugin.settings.homeReadingHistory||[]).flatMap(record=>{if(!match(record.path))return [record];changed=true;return newPath===null?[]:[{...record,path:newPath+record.path.slice(oldPath.length)}];});
    this.parsed.clear();return changed;
  }
  dispose() {
    window.clearInterval(this.dayTimer);
    if(this.persistTimer){window.clearTimeout(this.persistTimer);this.persistTimer=null;this.plugin.saveSettings().catch(error=>console.error('[navigator-cards]',error));}
    this.roots.clear();this.parsed.clear();
  }
}
module.exports={HomeWidgetsService,parse};
