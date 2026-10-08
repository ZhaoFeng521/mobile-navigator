const assert=require('node:assert/strict'),fs=require('node:fs');
const loaded={exports:{}};new Function('require','module',fs.readFileSync('updater.js','utf8'))(()=>({}),loaded);
const {GithubUpdater}=loaded.exports;
const repository='test/private-plugin',builtin={repository,token:'fixture-read-only'};
const manifest={id:'mobile-navigator',name:'Mobile Navigator',author:'Tester',description:'Fixture',version:'1.0.2',minAppVersion:'1.4.0',isDesktopOnly:false};
const assets=['manifest.json','main.js','styles.css'].map((name,i)=>({name,state:'uploaded',size:100,url:`https://api.github.com/repos/${repository}/releases/assets/${i+1}`,browser_download_url:`https://github.com/${repository}/releases/download/1.0.2/${name}`}));
const calls=[];const plugin={manifest:{...manifest,version:'1.0.1'},settings:{updateRepository:repository},app:{isMobile:true,vault:{configDir:'.obsidian',adapter:{exists:async()=>false}}}};
const request=async options=>{calls.push(options);assert.ok(options.headers.Authorization==='Bearer '+builtin.token);assert.ok(options.url.startsWith(`https://api.github.com/repos/${repository}/`));const asset=assets.find(a=>a.url===options.url);const value=asset?.name==='manifest.json'?manifest:options.url.includes('/releases?')?[{tag_name:'1.0.2',assets}]:{tag_name:'1.0.2',assets};return{status:200,json:value,text:JSON.stringify(value)};};
(async()=>{
 const updater=new GithubUpdater(plugin,request,()=>true,builtin);const result=await updater.check();assert.equal(result.blocked,'');assert.equal(result.newer,true);assert.equal(result.manifest.version,'1.0.2');assert.ok(calls.some(c=>c.url.endsWith('/assets/1')));
 assert.deepEqual(await updater.listVersions(),[{tag:'1.0.2',version:'1.0.2'}]);
 await updater.assetDownload(assets[1],repository);await updater.assetDownload(assets[2],repository);
 await updater.download('https://outside.test/file',false,null).catch(()=>{});assert.ok(!calls.at(-1).headers.Authorization,'No token leaves GitHub repository scope');
 const other={...plugin,settings:{updateRepository:'test/other'}};const noCredential=new GithubUpdater(other,()=>{},()=>true,builtin);assert.equal(await noCredential.credential(),null);
 const denied=new GithubUpdater(plugin,async()=>({status:403,text:'',json:{message:'Resource not accessible by personal access token'}}),()=>true,builtin);await assert.rejects(denied.check(),/读取权限/);
 const limited=new GithubUpdater(plugin,async()=>({status:403,text:'',json:{message:'API rate limit exceeded'},headers:{'X-RateLimit-Remaining':'0','X-RateLimit-Reset':String(Math.floor(Date.now()/1000)+60)}}),()=>true,builtin);await assert.rejects(limited.check(),/预计.*恢复/);
 console.log('PASS: built-in private update credential, authenticated metadata and all asset routes, repository/host scope, and permission vs rate-limit errors.');
})().catch(e=>{console.error(e.message);process.exitCode=1;});
