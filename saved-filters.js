'use strict';
const { tr } = require("./localization.js");
const {Modal,Notice,TFile,setIcon}=require('obsidian');
const FOLDER='_Mobile Navigator/筛选文件夹';
const el=(p,t,c,text)=>{const n=p.createEl(t,{cls:c||'',...(text===undefined?{}:{text})});return n;};
const button=(p,text,run,c='')=>{
 const b=el(p,'button',c,text),motion=/^nc-home-(main-entry|type-entry|folder-entry|filter-link)$/.test(c),reduced=()=>b.ownerDocument.defaultView.matchMedia('(prefers-reduced-motion: reduce)').matches;let timer=null,busy=false,origin=null;
 if(motion){const release=()=>{origin=null;b.classList.remove('nc-home-is-pressed');};b.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;origin={x:e.clientX,y:e.clientY};if(!reduced())b.classList.add('nc-home-is-pressed');});b.addEventListener('pointermove',e=>{if(origin&&Math.hypot(e.clientX-origin.x,e.clientY-origin.y)>8)release();});b.addEventListener('pointercancel',release);b.addEventListener('pointerleave',release);b.addEventListener('pointerup',()=>{origin=null;clearTimeout(timer);timer=setTimeout(release,120);});b.addEventListener('blur',release);}
 b.addEventListener('click',e=>{if(!motion||reduced()){run(e);return;}if(busy)return;busy=true;b.classList.add('nc-home-is-pressed');clearTimeout(timer);timer=setTimeout(()=>{b.classList.remove('nc-home-is-pressed');busy=false;if(b.isConnected)run(e);},120);});return b;
};
class FilterSheet extends Modal {
 constructor(service,block,page=null){super(service.plugin.app);this.service=service;this.block=block;this.page=page;this.draft=service.filter.normalizeFilter(page?.filter);this.rows=[];this.busy=false;this.selectedTags=new Set(this.draft.tags);this.selectedStatuses=new Set(this.draft.statuses);this.choiceRefresh=[];}
 onClose(){}
 onOpen(){
  this.modalEl.classList.add('nc-sheet','nc-filter-sheet');this.modalEl.setAttribute('role','dialog');this.modalEl.setAttribute('aria-label',this.page?tr("编辑筛选文件夹"):tr("新建筛选文件夹"));this.titleEl.textContent=this.page?tr("编辑筛选文件夹"):tr("新建筛选文件夹");
  el(this.modalEl,'div','nc-sheet-handle');const close=this.modalEl.querySelector('.modal-close-button')||button(this.modalEl,'',()=>this.close(),'nc-sheet-close');close.setAttribute('aria-label',tr("关闭"));setIcon(close,'x');
  let fieldParent=this.contentEl;
  const field=(label,tag='input')=>{const row=el(fieldParent,'label','nc-filter-field');el(row,'span','',label);const input=el(row,tag);input.setAttribute('aria-label',label);return input;};
  const choose=(input,choices,value)=>{for(const [id,label]of choices){const o=el(input,'option','',label);o.value=id;}input.value=value;};
  this.tags=field(tr("标签"));this.tags.placeholder=tr("搜索已有标签");
  this.match=field(tr("标签匹配"),'select');choose(this.match,[['all',tr("全部符合")],['any',tr("任一符合")]],this.draft.match);
  this.status=field(tr("状态 status"));this.status.placeholder=tr("搜索已有状态");
  this.statusMatch=field(tr("状态匹配"),'select');choose(this.statusMatch,[['all',tr("全部符合")],['any',tr("任一符合")]],this.draft.statusMatch);
  this.advanced=el(this.contentEl,'details','nc-filter-advanced');const summary=el(this.advanced,'summary','');el(summary,'span','',tr("更多条件"));el(summary,'span','nc-filter-advanced-hint',tr("范围 · 属性 · 链接"));const advancedBody=el(this.advanced,'div','nc-filter-advanced-body');fieldParent=advancedBody;this.advanced.open=!!(this.draft.folder||!this.draft.includeSubfolders||this.draft.properties.length);
  this.folderInput=field(tr("范围"),'select');choose(this.folderInput,[['',tr("整个笔记库")],...this.service.folders().map(f=>[f.absPath,f.absPath])],this.draft.folder);
  this.recursive=field(tr("包含子目录"),'input');this.recursive.type='checkbox';this.recursive.checked=this.draft.includeSubfolders;
  const candidates=this.service.candidates();
  this.chooseExisting(this.tags,candidates.tags,'tags');this.chooseExisting(this.status,[...(candidates.properties.get('status')?.values()||[])],'status');
  this.extra=el(advancedBody,'div','nc-filter-properties');for(const row of this.draft.properties)this.addProperty(row);
  button(advancedBody,tr("＋ 添加属性条件"),()=>{this.addProperty({key:'',op:'equals',value:''});this.preview();},'nc-filter-more');
  this.link=field(tr("链接已有筛选 MD（可选）"));this.link.placeholder=tr("选择已有筛选页面的路径");this.link.disabled=!!this.page;
  fieldParent=this.contentEl;
  this.name=field(tr("名称"));this.name.value=this.page?.name||'';this.name.placeholder=tr("例如：进行中的项目");
  this.name.closest('.nc-filter-field').classList.add('nc-filter-name-field');
  this.groupChoices(this.tags,this.match,tr("标签"));this.groupChoices(this.status,this.statusMatch,tr("状态"));
  this.count=el(this.contentEl,'p','nc-filter-count');this.error=el(this.contentEl,'p','nc-filter-error');this.error.setAttribute('role','alert');
  const actions=el(this.contentEl,'div','nc-sheet-actions');actions.classList.add('nc-filter-footer');actions.append(this.count);button(advancedBody,tr("重置"),()=>{this.tags.value='';this.status.value='';this.selectedTags.clear();this.selectedStatuses.clear();this.statusMatch.value='any';this.choiceRefresh.forEach(run=>run());this.folderInput.value='';this.match.value='all';this.recursive.checked=true;this.extra.replaceChildren();this.rows=[];this.preview();},'nc-filter-reset');
  this.save=button(actions,this.page?tr("保存修改"):tr("保存并查看"),()=>this.submit(),'mod-cta');if(this.page){const remove=button(actions,tr("删除"),()=>this.service.confirmRemove(this.block,this.page,this),'nc-filter-delete');remove.setAttribute('aria-label',tr("删除筛选文件夹"));this.save.before(remove);}
  this.contentEl.addEventListener('input',()=>this.preview());this.contentEl.addEventListener('change',()=>this.preview());this.preview();
 }
 groupChoices(input,match,title){
  const row=input.closest('.nc-filter-field'),list=row.nextElementSibling,matchRow=match.closest('.nc-filter-field');const group=el(this.contentEl,'section','nc-filter-choice-group');row.before(group);const heading=el(group,'div','nc-filter-group-heading');el(heading,'h3','',title);heading.append(match);match.classList.add('nc-filter-inline-match');group.append(row,list);matchRow.remove();row.querySelector('span').hidden=true;
 }
 chooseExisting(input,values,key){
  const row=input.closest('.nc-filter-field');row.classList.add('nc-filter-choice-field');
  const list=el(this.contentEl,'div','nc-filter-choice-row');row.after(list);list.setAttribute('role','group');list.setAttribute('aria-label',key==='tags'?tr("已有标签"):tr("已有状态"));
  const refresh=()=>{list.replaceChildren();const query=input.value.trim().replace(key==='tags'?/^#+/:/$^/,'').toLocaleLowerCase();const matches=values.filter(value=>String(value).toLocaleLowerCase().includes(query));
   for(const value of matches){const selected=key==='tags'?this.selectedTags.has(value):this.selectedStatuses.has(value);const item=button(list,(key==='tags'?'#':'')+String(value),()=>{if(key==='tags'){if(this.selectedTags.has(value))this.selectedTags.delete(value);else this.selectedTags.add(value);}else {if(this.selectedStatuses.has(value))this.selectedStatuses.delete(value);else this.selectedStatuses.add(value);}input.value='';refresh();this.preview();},'nc-filter-choice');item.setAttribute('aria-pressed',String(selected));}
   if(!matches.length){
    const empty = key==='tags'
      ? (query ? tr("没有匹配的已有标签") : tr("暂无已有标签"))
      : (query ? tr("没有匹配的已有状态") : tr("暂无已有状态"));
    el(list,'span','nc-filter-choice-empty',empty);
   }
  };input.addEventListener('input',refresh);this.choiceRefresh.push(refresh);refresh();
 }
 addProperty(value){const row=el(this.extra,'div','nc-filter-property');const key=el(row,'input');key.setAttribute('aria-label',tr("属性名"));key.placeholder=tr("属性名");key.value=value.key;const op=el(row,'select');op.setAttribute('aria-label',tr("匹配方式"));for(const [v,label]of [['equals',tr("等于")],['contains',tr("包含")],['not-equals',tr("不等于")],['set',tr("已设置")],['unset',tr("未设置")]]){const o=el(op,'option','',label);o.value=v;}op.value=value.op;const input=el(row,'input');input.setAttribute('aria-label',tr("属性值"));input.placeholder=tr("属性值");input.value=String(value.value??'');const entry={key,op,input};this.rows.push(entry);button(row,'×',()=>{row.remove();this.rows=this.rows.filter(v=>v!==entry);this.preview();},'nc-filter-remove');}
 get(){const f=this.service.filter;return f.normalizeFilter({tags:[...this.selectedTags],match:this.match.value,statuses:[...this.selectedStatuses],status:this.selectedStatuses.size===1?[...this.selectedStatuses][0]:'',statusMatch:this.statusMatch.value,folder:this.folderInput.value,includeSubfolders:this.recursive.checked,properties:this.rows.filter(r=>r.key.value.trim()).map(r=>({key:r.key.value,op:r.op.value,value:f.typedValue(r.input.value,[...(this.service.candidates().properties.get(r.key.value)?.values()||[])])}))});}
 preview(){if(this.count)this.count.textContent=tr("找到 {0} 篇笔记", [this.service.matching(this.service.plugin.lastFilterScan,this.get()).length]);}
 async submit(){if(this.busy)return;this.busy=true;this.save.disabled=true;this.error.textContent='';try{let file;if(this.link.value.trim()){file=await this.service.link(this.link.value.trim());}else{file=await this.service.save(this.name.value,this.get(),this.page);}this.close();await this.service.plugin.openNavigatorNote(file.path,this.block?.navigationLeaf);}catch(e){this.error.textContent=e.message;}finally{this.busy=false;this.save.disabled=false;}}
}
class SavedFilters {
 constructor(plugin,filter){this.plugin=plugin;this.filter=filter;this.saving=Promise.resolve();}
 folders(){return this.plugin.lastFilterScan?this.plugin.workbench.visible(this.plugin.lastFilterScan).folders.filter(f=>f.absPath!== '_Mobile Navigator'&&!f.absPath.startsWith('_Mobile Navigator/')):[];}
 candidates(){return this.filter.candidates(this.plugin.app.vault.getMarkdownFiles().filter(f=>!this.plugin.managedPaths.has(f.path)),this.plugin.app.metadataCache);}
 matching(scan,filter){if(!scan)return [];return this.plugin.workbench.visible(scan).notes.filter(file=>file.extension==='md'&&this.filter.matches(file,this.plugin.app.metadataCache.getFileCache(file),filter));}
 parse(text,path){const block=text.match(/```navigator-cards\s*\n([\s\S]*?)\n```/);if(!block||!/^view: filtered\s*$/m.test(block[1]))return null;const raw=block[1].match(/^filter: (.+)$/m);if(!raw)throw new Error(tr("筛选 MD 缺少 filter 条件"));let value;try{value=JSON.parse(raw[1]);}catch{throw new Error(tr("筛选 MD 的 filter JSON 无效，请修正后重试"));}return {path,name:path.split('/').pop().replace(/\.md$/i,''),filter:this.filter.normalizeFilter(value)};}
 async read(path){const file=this.plugin.app.vault.getAbstractFileByPath(path);return file instanceof TFile?this.parse(await this.plugin.app.vault.cachedRead(file),path):null;}
 async pages(){const paths=new Set(this.plugin.settings.savedFilterPaths||[]);for(const f of this.plugin.app.vault.getMarkdownFiles())if(f.path.startsWith(FOLDER+'/'))paths.add(f.path);const pages=[];for(const path of paths){try{const p=await this.read(path);if(p){this.plugin.managedPaths.add(path);pages.push(p);}}catch{pages.push({path,name:path.split('/').pop().replace(/\.md$/i,''),invalid:true});}}return pages.sort((a,b)=>a.name.localeCompare(b.name));}
 async remember(path){this.plugin.settings.savedFilterPaths=[...new Set([...(this.plugin.settings.savedFilterPaths||[]),path])];await this.plugin.saveSettings();this.plugin.managedPaths.add(path);this.plugin.scheduleViewRefresh();}
 async link(path){const page=await this.read(path);if(!page)throw new Error(tr("请选择包含 view: filtered 和 filter 条件的筛选 MD"));await this.remember(path);return this.plugin.app.vault.getAbstractFileByPath(path);}
 save(name,filter,page){const task=this.saving.then(async()=>{name=name.trim();if(!name||/[\\/:*?"<>|\u0000-\u001f]/.test(name)||name==='.'||name==='..')throw new Error(tr("请填写有效的筛选文件夹名称"));const app=this.plugin.app;let file;
 if(page){file=app.vault.getAbstractFileByPath(page.path);const current=await this.read(page.path);if(!file||!current)throw new Error(tr("筛选页面已不存在或格式已变化，未覆盖"));const oldPath=file.path,newPath=oldPath.slice(0,oldPath.lastIndexOf('/')+1)+name+'.md';if(newPath!==oldPath){if(app.vault.getAbstractFileByPath(newPath)||await app.vault.adapter.exists(newPath))throw new Error(tr("已有同名筛选文件夹，请换一个名称。"));await app.fileManager.renameFile(file,newPath);this.plugin.settings.savedFilterPaths=(this.plugin.settings.savedFilterPaths||[]).map(v=>v===oldPath?newPath:v);this.plugin.managedPaths.delete(oldPath);this.plugin.managedPaths.add(newPath);}const text=await app.vault.cachedRead(file);await app.vault.modify(file,text.replace(/^filter: .+$/m,()=> 'filter: '+JSON.stringify(this.filter.normalizeFilter(filter))));}
 else {await this.plugin.workbench.ensureFolder(FOLDER);for(let i=1;i<=1000;i++){const path=FOLDER+'/'+name+(i===1?'':'-'+i)+'.md';if(app.vault.getAbstractFileByPath(path))continue;file=await this.plugin.workbench.create(path,'---\nnavigatorCards: true\nautoNavigatorPages: true\n---\n'+tr("## 自动导航")+'\n\n```navigator-cards\nview: filtered\nfilter: '+JSON.stringify(this.filter.normalizeFilter(filter))+'\n```\n\n---\n');break;}if(!file)throw new Error(tr("筛选页面名称冲突过多"));}
 await this.remember(file.path);return file;});this.saving=task.catch(()=>{});return task;}
 open(block,page=null){new FilterSheet(this,block,page).open();}
 confirmRemove(block,page,editor=null){const modal=new Modal(this.plugin.app);modal.onOpen=()=>{};modal.onClose=()=>{};modal.modalEl.classList.add('nc-sheet');modal.titleEl.textContent=tr("删除筛选文件夹");modal.modalEl.setAttribute('role','dialog');modal.modalEl.setAttribute('aria-label',tr("删除筛选文件夹"));el(modal.contentEl,'p','',tr("将“{0}”移入回收站，只删除筛选页面，匹配到的笔记会保留。", [page.name]));const error=el(modal.contentEl,'p','nc-filter-error'),actions=el(modal.contentEl,'div','nc-sheet-actions');button(actions,tr("取消"),()=>modal.close());const remove=button(actions,tr("移入回收站"),async()=>{remove.disabled=true;try{await this.remove(page);modal.close();editor?.close();await this.plugin.openCards('',block?.navigationLeaf);}catch(e){error.textContent=e.message;remove.disabled=false;}},'mod-warning');modal.open();}
 remove(page){const task=this.saving.then(async()=>{const known=(await this.pages()).some(p=>p.path===page.path),file=this.plugin.app.vault.getAbstractFileByPath(page.path);if(!known||!(file instanceof TFile))throw new Error(tr("筛选页面已不存在。"));await this.plugin.app.vault.trash(file,false);this.plugin.settings.savedFilterPaths=(this.plugin.settings.savedFilterPaths||[]).filter(v=>v!==page.path);this.plugin.managedPaths.delete(page.path);await this.plugin.saveSettings();this.plugin.scheduleViewRefresh();});this.saving=task.catch(()=>{});return task;}

 async migrate(oldPath,newPath){for(const p of await this.pages()){if(p.invalid)continue;const matches=v=>v===oldPath||v.startsWith(oldPath+'/');if(newPath&&matches(p.filter.folder)){p.filter.folder=newPath+p.filter.folder.slice(oldPath.length);await this.save(p.name,p.filter,p);}}
 this.plugin.settings.savedFilterPaths=(this.plugin.settings.savedFilterPaths||[]).flatMap(p=>p===oldPath||p.startsWith(oldPath+'/')?newPath?[newPath+p.slice(oldPath.length)]:[]:[p]);await this.plugin.saveSettings();}
 async renderHome(block,parent,scan){this.plugin.lastFilterScan=scan;parent.classList.add('nc-folder-home');const leaf=block.navigationLeaf;
 const files=this.plugin.workbench.visible(scan).notes;
 const entries=el(parent,'div','nc-home-entries');
 const entry=(target,view,label,icon,count,cls,description='')=>{const b=button(target,'',()=>this.plugin.workbench.openView(view,leaf),cls);setIcon(el(b,'span','nc-home-folder-icon'),icon);const text=el(b,'span','nc-home-entry-text');el(text,'span','nc-home-entry-name',label);el(text,'small','nc-home-entry-description',description||tr("{0} 项", [count]));el(b,'span','nc-home-entry-count',String(count));setIcon(el(b,'span','nc-home-entry-arrow'),'chevron-right');return b;};
 entry(entries,'notes',tr("所有文件"),'files',files.length,'nc-home-main-entry',tr("{0} 项 · {1} 文件夹", [files.length, this.folders().length]));
 const pinned=this.plugin.settings.workbenchPinned||[],fav=this.plugin.settings.workbenchFolders||[];
 const favoriteFiles=files.filter(f=>pinned.includes(f.path)).length,favoriteFolders=this.folders().filter(f=>fav.includes(f.absPath)).length;
 entry(entries,'favorites',tr("收藏"),'star',favoriteFiles+favoriteFolders,'nc-home-main-entry',tr("{0} 项 · {1} 文件夹", [favoriteFiles, favoriteFolders]));
 const types=el(entries,'div','nc-home-types');
 for(const [type,icon] of [['MD','file-text'],['PDF','file'],['Canvas','layout-dashboard']]){
  const view=type.toLowerCase();
  entry(types,view,type,icon,files.filter(f=>f.extension===view).length,'nc-home-type-entry');
 }
 const section=(name,label,run)=>{const s=el(parent,'section','nc-home-section');const h=el(s,'div','nc-home-section-head');el(h,'h2','',name);button(h,label,run,'nc-home-section-add');return el(s,'div','nc-home-folder-list');};
 const favorites=section(tr("收藏的文件夹"),tr("＋ 添加"),()=>this.plugin.workbench.customize('folders'));
 const folders=this.folders().filter(f=>this.plugin.settings.workbenchFolders.includes(f.absPath));
 for(const f of folders){const b=button(favorites,'',()=>block.goTo(f.absPath),'nc-home-folder-entry');setIcon(el(b,'span','nc-home-folder-icon'),'folder');el(b,'span','nc-home-entry-name',f.name);el(b,'span','nc-home-entry-count',String(f.totalNoteCount??f.directNotes.length));setIcon(el(b,'span','nc-home-entry-arrow'),'chevron-right');}
 if(!folders.length)el(favorites,'p','nc-home-empty',tr("还没有收藏的文件夹"));
 const filters=section(tr("筛选文件夹"),tr("＋ 新建"),()=>this.open(block));
 for(const p of await this.pages()){const row=el(filters,'div','nc-home-filter-entry');const b=button(row,'',()=>this.plugin.openNavigatorNote(p.path,leaf),'nc-home-filter-link');setIcon(el(b,'span','nc-home-folder-icon'),'folder-search');const text=el(b,'span','nc-home-entry-text');el(text,'strong','',p.name);el(text,'small','',p.invalid?tr("筛选条件格式有误"):this.filter.summary(p.filter));el(b,'span','nc-home-entry-count',p.invalid?'!':String(this.matching(scan,p.filter).length));const edit=button(row,'',()=>this.open(block,p),'nc-home-filter-edit');edit.setAttribute('aria-label',tr("编辑筛选 ")+p.name);setIcon(edit,'ellipsis');}
 if(!filters.children.length)el(filters,'p','nc-home-empty',tr("保存标签、状态等筛选条件，像文件夹一样打开"));
 const footer=el(parent,'div','nc-home-footer');const settings=button(footer,tr("导航设置"),()=>this.plugin.openPluginSettings(),'nc-home-footer-settings');setIcon(el(settings,'span','nc-home-footer-icon'),'settings');
 }
}
module.exports={SavedFilters};
