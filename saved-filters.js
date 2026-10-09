'use strict';
const {Modal,Notice,TFile,setIcon}=require('obsidian');
const FOLDER='_Mobile Navigator/筛选文件夹';
const el=(p,t,c,text)=>{const n=p.createEl(t,{cls:c||'',...(text===undefined?{}:{text})});return n;};
const button=(p,text,run,c='')=>{const b=el(p,'button',c,text);b.addEventListener('click',run);return b;};
class FilterSheet extends Modal {
 constructor(service,block,page=null){super(service.plugin.app);this.service=service;this.block=block;this.page=page;this.draft=service.filter.normalizeFilter(page?.filter);this.rows=[];this.busy=false;}
 onClose(){}
 onOpen(){
  this.modalEl.classList.add('nc-sheet','nc-filter-sheet');this.modalEl.setAttribute('role','dialog');this.modalEl.setAttribute('aria-label',this.page?'编辑筛选文件夹':'新建筛选文件夹');this.titleEl.textContent=this.page?'编辑筛选文件夹':'新建筛选文件夹';
  el(this.modalEl,'div','nc-sheet-handle');const close=this.modalEl.querySelector('.modal-close-button')||button(this.modalEl,'',()=>this.close(),'nc-sheet-close');close.setAttribute('aria-label','关闭');setIcon(close,'x');
  const field=(label,tag='input')=>{const row=el(this.contentEl,'label','nc-filter-field');el(row,'span','',label);const input=el(row,tag);input.setAttribute('aria-label',label);return input;};
  const choose=(input,choices,value)=>{for(const [id,label]of choices){const o=el(input,'option','',label);o.value=id;}input.value=value;};
  this.name=field('名称');this.name.value=this.page?.name||'';this.name.placeholder='例如：进行中的项目';
  this.tags=field('标签');this.tags.value=this.draft.tags.join(' ');this.tags.placeholder='搜索或输入标签，空格分隔';
  this.match=field('标签匹配','select');choose(this.match,[['all','全部符合'],['any','任一符合']],this.draft.match);
  this.status=field('状态 status');this.status.value=String(this.draft.status);this.status.placeholder='输入或选择状态';
  this.folderInput=field('范围','select');choose(this.folderInput,[['','整个笔记库'],...this.service.folders().map(f=>[f.absPath,f.absPath])],this.draft.folder);
  this.recursive=field('包含子目录','input');this.recursive.type='checkbox';this.recursive.checked=this.draft.includeSubfolders;
  const candidates=this.service.candidates();
  for(const [input,values,id]of [[this.tags,candidates.tags,'tags'],[this.status,[...(candidates.properties.get('status')?.values()||[])],'status']]){const list=el(this.contentEl,'datalist');list.id='nc-filter-'+id+'-'+Date.now();input.setAttribute('list',list.id);for(const v of values){const o=el(list,'option');o.value=String(v);}}
  this.extra=el(this.contentEl,'div','nc-filter-properties');for(const row of this.draft.properties)this.addProperty(row);
  button(this.contentEl,'＋ 更多条件',()=>{this.addProperty({key:'',op:'equals',value:''});this.preview();},'nc-filter-more');
  this.link=field('链接已有筛选 MD（可选）');this.link.placeholder='选择已有筛选页面的路径';this.link.disabled=!!this.page;
  this.count=el(this.contentEl,'p','nc-filter-count');this.error=el(this.contentEl,'p','nc-filter-error');this.error.setAttribute('role','alert');
  const actions=el(this.contentEl,'div','nc-sheet-actions');button(actions,'取消',()=>this.close());button(actions,'重置',()=>{this.tags.value='';this.status.value='';this.folderInput.value='';this.match.value='all';this.recursive.checked=true;this.extra.replaceChildren();this.rows=[];this.preview();});
  this.save=button(actions,this.page?'保存修改':'保存并查看',()=>this.submit(),'mod-cta');
  this.contentEl.addEventListener('input',()=>this.preview());this.contentEl.addEventListener('change',()=>this.preview());this.preview();
 }
 addProperty(value){const row=el(this.extra,'div','nc-filter-property');const key=el(row,'input');key.setAttribute('aria-label','属性名');key.placeholder='属性名';key.value=value.key;const op=el(row,'select');op.setAttribute('aria-label','匹配方式');for(const [v,label]of [['equals','等于'],['contains','包含'],['not-equals','不等于'],['set','已设置'],['unset','未设置']]){const o=el(op,'option','',label);o.value=v;}op.value=value.op;const input=el(row,'input');input.setAttribute('aria-label','属性值');input.placeholder='属性值';input.value=String(value.value??'');const entry={key,op,input};this.rows.push(entry);button(row,'×',()=>{row.remove();this.rows=this.rows.filter(v=>v!==entry);this.preview();},'nc-filter-remove');}
 get(){const f=this.service.filter;return f.normalizeFilter({tags:this.tags.value.split(/[\s,，]+/).filter(Boolean),match:this.match.value,status:f.typedValue(this.status.value,[...(this.service.candidates().properties.get('status')?.values()||[])]),folder:this.folderInput.value,includeSubfolders:this.recursive.checked,properties:this.rows.filter(r=>r.key.value.trim()).map(r=>({key:r.key.value,op:r.op.value,value:f.typedValue(r.input.value,[...(this.service.candidates().properties.get(r.key.value)?.values()||[])])}))});}
 preview(){if(this.count)this.count.textContent='找到 '+this.service.matching(this.service.plugin.lastFilterScan,this.get()).length+' 篇笔记';}
 async submit(){if(this.busy)return;this.busy=true;this.save.disabled=true;this.error.textContent='';try{let file;if(this.link.value.trim()){file=await this.service.link(this.link.value.trim());}else{file=await this.service.save(this.name.value,this.get(),this.page);}this.close();await this.service.plugin.openNavigatorNote(file.path,this.block?.navigationLeaf);}catch(e){this.error.textContent=e.message;}finally{this.busy=false;this.save.disabled=false;}}
}
class SavedFilters {
 constructor(plugin,filter){this.plugin=plugin;this.filter=filter;this.saving=Promise.resolve();}
 folders(){return this.plugin.lastFilterScan?this.plugin.workbench.visible(this.plugin.lastFilterScan).folders.filter(f=>f.absPath!== '_Mobile Navigator'&&!f.absPath.startsWith('_Mobile Navigator/')):[];}
 candidates(){return this.filter.candidates(this.plugin.app.vault.getMarkdownFiles().filter(f=>!this.plugin.managedPaths.has(f.path)),this.plugin.app.metadataCache);}
 matching(scan,filter){if(!scan)return [];return this.plugin.workbench.visible(scan).notes.filter(file=>file.extension==='md'&&this.filter.matches(file,this.plugin.app.metadataCache.getFileCache(file),filter));}
 parse(text,path){const block=text.match(/```navigator-cards\s*\n([\s\S]*?)\n```/);if(!block||!/^view: filtered\s*$/m.test(block[1]))return null;const raw=block[1].match(/^filter: (.+)$/m);if(!raw)throw new Error('筛选 MD 缺少 filter 条件');let value;try{value=JSON.parse(raw[1]);}catch{throw new Error('筛选 MD 的 filter JSON 无效，请修正后重试');}return {path,name:path.split('/').pop().replace(/\.md$/i,''),filter:this.filter.normalizeFilter(value)};}
 async read(path){const file=this.plugin.app.vault.getAbstractFileByPath(path);return file instanceof TFile?this.parse(await this.plugin.app.vault.cachedRead(file),path):null;}
 async pages(){const paths=new Set(this.plugin.settings.savedFilterPaths||[]);for(const f of this.plugin.app.vault.getMarkdownFiles())if(f.path.startsWith(FOLDER+'/'))paths.add(f.path);const pages=[];for(const path of paths){try{const p=await this.read(path);if(p){this.plugin.managedPaths.add(path);pages.push(p);}}catch{pages.push({path,name:path.split('/').pop().replace(/\.md$/i,''),invalid:true});}}return pages.sort((a,b)=>a.name.localeCompare(b.name));}
 async remember(path){this.plugin.settings.savedFilterPaths=[...new Set([...(this.plugin.settings.savedFilterPaths||[]),path])];await this.plugin.saveSettings();this.plugin.managedPaths.add(path);this.plugin.scheduleViewRefresh();}
 async link(path){const page=await this.read(path);if(!page)throw new Error('请选择包含 view: filtered 和 filter 条件的筛选 MD');await this.remember(path);return this.plugin.app.vault.getAbstractFileByPath(path);}
 save(name,filter,page){const task=this.saving.then(async()=>{name=name.trim();if(!name||/[\\/:*?"<>|\u0000-\u001f]/.test(name)||name==='.'||name==='..')throw new Error('请填写有效的筛选文件夹名称');const app=this.plugin.app;let file;
 if(page){file=app.vault.getAbstractFileByPath(page.path);const current=await this.read(page.path);if(!file||!current)throw new Error('筛选页面已不存在或格式已变化，未覆盖');const text=await app.vault.cachedRead(file);await app.vault.modify(file,text.replace(/^filter: .+$/m,()=> 'filter: '+JSON.stringify(this.filter.normalizeFilter(filter))));}
 else {await this.plugin.workbench.ensureFolder(FOLDER);for(let i=1;i<=1000;i++){const path=FOLDER+'/'+name+(i===1?'':'-'+i)+'.md';if(app.vault.getAbstractFileByPath(path))continue;file=await this.plugin.workbench.create(path,'---\nnavigatorCards: true\nautoNavigatorPages: true\n---\n## 自动导航\n\n```navigator-cards\nview: filtered\nfilter: '+JSON.stringify(this.filter.normalizeFilter(filter))+'\n```\n\n---\n');break;}if(!file)throw new Error('筛选页面名称冲突过多');}
 await this.remember(file.path);return file;});this.saving=task.catch(()=>{});return task;}
 open(block,page=null){new FilterSheet(this,block,page).open();}
 async migrate(oldPath,newPath){for(const p of await this.pages()){if(p.invalid)continue;const matches=v=>v===oldPath||v.startsWith(oldPath+'/');if(newPath&&matches(p.filter.folder)){p.filter.folder=newPath+p.filter.folder.slice(oldPath.length);await this.save(p.name,p.filter,p);}}
 this.plugin.settings.savedFilterPaths=(this.plugin.settings.savedFilterPaths||[]).flatMap(p=>p===oldPath||p.startsWith(oldPath+'/')?newPath?[newPath+p.slice(oldPath.length)]:[]:[p]);await this.plugin.saveSettings();}
 async renderHome(block,parent,scan){this.plugin.lastFilterScan=scan;parent.classList.add('nc-folder-home');const leaf=block.navigationLeaf;
 const files=this.plugin.workbench.visible(scan).notes;
 const entries=el(parent,'div','nc-home-entries');
 const entry=(target,label,icon,count,cls)=>{const b=button(target,'',()=>this.plugin.workbench.openView(target===types?label.toLowerCase():label==='收藏'?'favorites':'notes',leaf),cls);setIcon(el(b,'span','nc-home-folder-icon'),icon);el(b,'span','nc-home-entry-name',label);el(b,'span','nc-home-entry-count',String(count));setIcon(el(b,'span','nc-home-entry-arrow'),'chevron-right');return b;};
 let types=null;
 entry(entries,'所有文件','files',files.length,'nc-home-main-entry');
 const pinned=this.plugin.settings.workbenchPinned||[],fav=this.plugin.settings.workbenchFolders||[];
 entry(entries,'收藏','star',files.filter(f=>pinned.includes(f.path)).length+this.folders().filter(f=>fav.includes(f.absPath)).length,'nc-home-main-entry');
 types=el(entries,'div','nc-home-types');
 for(const [type,icon] of [['MD','file-text'],['PDF','file'],['Canvas','layout-dashboard']])entry(types,type,icon,files.filter(f=>f.extension===type.toLowerCase()).length,'nc-home-type-entry');
 const section=(name,label,run)=>{const s=el(parent,'section','nc-home-section');const h=el(s,'div','nc-home-section-head');el(h,'h2','',name);button(h,label,run,'nc-home-section-add');return el(s,'div','nc-home-folder-list');};
 const favorites=section('收藏的文件夹','＋ 添加',()=>this.plugin.workbench.customize('folders'));
 const folders=this.folders().filter(f=>this.plugin.settings.workbenchFolders.includes(f.absPath));
 for(const f of folders){const b=button(favorites,'',()=>block.goTo(f.absPath),'nc-home-folder-entry');setIcon(el(b,'span','nc-home-folder-icon'),'folder');el(b,'span','nc-home-entry-name',f.name);el(b,'span','nc-home-entry-count',String(f.totalNoteCount??f.directNotes.length));setIcon(el(b,'span','nc-home-entry-arrow'),'chevron-right');}
 if(!folders.length)el(favorites,'p','nc-home-empty','还没有收藏的文件夹');
 const filters=section('筛选文件夹','＋ 新建',()=>this.open(block));
 for(const p of await this.pages()){const row=el(filters,'div','nc-home-filter-entry');const b=button(row,'',()=>this.plugin.openNavigatorNote(p.path,leaf),'nc-home-filter-link');setIcon(el(b,'span','nc-home-folder-icon'),'folder-search');const text=el(b,'span','nc-home-entry-text');el(text,'strong','',p.name);el(text,'small','',p.invalid?'筛选条件格式有误':this.filter.summary(p.filter));el(b,'span','nc-home-entry-count',p.invalid?'!':String(this.matching(scan,p.filter).length));const edit=button(row,'',()=>this.open(block,p),'nc-home-filter-edit');edit.setAttribute('aria-label','编辑筛选 '+p.name);setIcon(edit,'ellipsis');}
 if(!filters.children.length)el(filters,'p','nc-home-empty','保存标签、状态等筛选条件，像文件夹一样打开');
 }
}
module.exports={SavedFilters};
