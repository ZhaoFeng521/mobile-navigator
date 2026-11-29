"use strict";
const { tr, language, dateLabel: formatDate } = require("./localization.js");
const { TFile, Notice, setIcon } = require("obsidian");
const dayKey = date => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
const validDay = value => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && dayKey(new Date(value+"T12:00:00")) === value;
const levelFor = count => count === 0 ? 0 : count === 1 ? 1 : count < 4 ? 2 : count < 8 ? 3 : 4;
// January 1, 2024 was a Monday, matching the first column of the grid.
const calendarWeekdays = () => Array.from({length:7}, (_, index) =>
  formatDate(new Date(2024,0,index+1), {weekday:language().startsWith("zh")?"narrow":"short"})
);
const create = (parent, tag, cls, value) => {
  const el = parent.ownerDocument.createElement(tag);
  if (cls) el.className = cls;
  if (value !== undefined) el.textContent = value;
  parent.appendChild(el); return el;
};
function action(parent, label, icon, callback, cls="") {
  const el = create(parent,"button","nc-calendar-button "+cls);
  el.type="button"; el.setAttribute("aria-label",label);
  if(icon) setIcon(create(el,"span","nc-calendar-icon"),icon);
  create(el,"span","",label);
  el.addEventListener("click",event=>{
    event.preventDefault();event.stopPropagation();
    Promise.resolve().then(()=>callback(event)).catch(error=>new Notice(error.message));
  });
  return el;
}
class ActivityCalendarService {
  constructor(plugin,workbench) {
    this.plugin=plugin;this.workbench=workbench;this.app=plugin.app;
    this.states=new WeakMap();this.saveTimer=null;
  }
  normalize() {
    const next=Object.create(null);
    for(const [day,records] of Object.entries(this.plugin.settings.calendarFileActivity||{})) {
      if(!validDay(day)||!records||typeof records!=="object"||Array.isArray(records))continue;
      const entries=Object.entries(records).filter(([path,time])=>typeof path==='string'&&path&&Number.isFinite(time)&&time>=0);
      if(entries.length)next[day]=Object.fromEntries(entries);
    }
    // Older editions recorded distinct paths per day without modification times.
    for(const [day,paths] of Object.entries(this.plugin.settings.homeWidgetActivity||{})) {
      if(!validDay(day)||!Array.isArray(paths))continue;
      for(const path of paths)if(typeof path==='string'&&path) {
        const records=next[day]||=(Object.create(null));
        if(!Object.hasOwn(records,path))records[path]=0;
      }
    }
    this.plugin.settings.calendarFileActivity=next;
  }
  eligible(file) {
    if(!(file instanceof TFile)||file.path===this.plugin.settings.diaryTemplatePath)return false;
    const extension=/\.excalidraw\.md$/i.test(file.name)?'excalidraw':file.extension.toLowerCase();
    if(!this.plugin.settings.visibleExtensions?.includes(extension))return false;
    if(this.workbench.core.isManagedNavigatorFile(file,this.app.metadataCache,this.plugin.managedPaths)||this.plugin.navigatorCreatedPaths?.has(file.path))return false;
    for(let folder=file.parent;folder?.path;folder=folder.parent)if(this.workbench.core.isFolderExcluded(folder,this.plugin.settings))return false;
    const names=this.plugin.settings.excludedFileNames||[];
    if(names.some(name=>name===file.name||name===file.basename))return false;
    return true;
  }
  remember(file) {
    if(!this.eligible(file))return false;
    const time=Number(file.stat?.mtime);
    if(!Number.isFinite(time)||time<=0||time>Date.now())return false;
    const day=dayKey(new Date(time)),activity=this.plugin.settings.calendarFileActivity;
    const records=activity[day]||=(Object.create(null));
    if(records[file.path]>=time)return false;
    records[file.path]=time;return true;
  }
  record(file) {if(this.remember(file))this.persistSoon();}
  seed(files) {let changed=false;for(const file of files)changed=this.remember(file)||changed;if(changed)this.persistSoon();}
  persistSoon() {
    if(this.saveTimer)window.clearTimeout(this.saveTimer);
    this.saveTimer=window.setTimeout(()=>{
      this.saveTimer=null;
      this.plugin.saveSettings().catch(error=>console.error(tr("[navigator-cards] 保存日历活动失败"),error));
    },500);
  }
  migrate(oldPath,newPath) {
    let changed=false;
    for(const records of Object.values(this.plugin.settings.calendarFileActivity||{})) {
      for(const [path,time] of Object.entries(records)) {
        if(path!==oldPath&&!path.startsWith(oldPath+"/"))continue;
        delete records[path];changed=true;
        if(newPath!==null){const next=newPath+path.slice(oldPath.length);records[next]=Math.max(records[next]||0,time);}
      }
    }
    return changed;
  }
  entries(files) {
    const byPath=new Map(files.map(file=>[file.path,file])),days=new Map();
    for(const [day,records] of Object.entries(this.plugin.settings.calendarFileActivity)) {
      const entries=Object.entries(records).flatMap(([path,time])=>{
        const file=byPath.get(path);return file?[{file,time}]:[];
      }).sort((a,b)=>b.time-a.time||a.file.path.localeCompare(b.file.path));
      if(entries.length)days.set(day,entries);
    }
    return days;
  }
  render(block,parent,files) {
    this.seed(files);
    const days=this.entries(files),today=dayKey(new Date()),leaf=this.plugin.leafForElement(block.contentEl);
    let state=this.states.get(leaf);
    if(!state){const date=new Date(today+"T12:00:00");state={day:today,year:date.getFullYear(),month:date.getMonth()};this.states.set(leaf,state);}
    const root=create(parent,"section","nc-activity-calendar");root.setAttribute("aria-label",tr("文件修改日历"));
    const month=create(root,"div","nc-calendar-month"),head=create(month,"div","nc-calendar-head");
    action(head,tr("上个月"),"chevron-left",()=>changeMonth(-1),"nc-calendar-arrow");
    const title=create(head,"h2","nc-calendar-title");
    action(head,tr("下个月"),"chevron-right",()=>changeMonth(1),"nc-calendar-arrow");
    action(head,tr("今天"),null,()=>{const now=new Date();state.year=now.getFullYear();state.month=now.getMonth();state.day=dayKey(now);draw();},"nc-calendar-today");
    const grid=create(month,"div","nc-calendar-grid");grid.setAttribute("role","group");grid.setAttribute("aria-label",tr("选择日期"));
    const legend=create(month,"div","nc-calendar-legend");create(legend,"span","",tr("修改文件数"));
    for(const [level,label] of [[0,"0"],[1,"1"],[2,"2–3"],[3,"4–7"],[4,"8+"]]){
      const item=create(legend,"span","nc-calendar-legend-item");item.dataset.level=level;
      create(item,"span","nc-calendar-swatch");create(item,"span","",label);
    }
    const details=create(root,"section","nc-calendar-details");details.setAttribute("aria-label",tr("所选日期修改的文件"));
    const heading=create(details,"div","nc-calendar-details-head"),dateLabel=create(heading,"h2","nc-calendar-selected-date"),countLabel=create(heading,"span","nc-calendar-selected-count");
    countLabel.setAttribute("aria-live","polite");
    const list=create(details,"div","nc-calendar-files");
    list.tabIndex=0;list.setAttribute("role","region");list.setAttribute("aria-label",tr("所选日期的文件列表"));
    create(root,"p","nc-calendar-history-note",tr("历史记录来自已有编辑记录及文件最后修改日期；此后每天的修改会持续记录。同一天同一文件只计一次。"));
    const drawFiles=()=>{
      const entries=days.get(state.day)||[],date=new Date(state.day+"T12:00:00");
      dateLabel.textContent=formatDate(date,{month:"long",day:"numeric",weekday:"long"});
      countLabel.textContent=tr("{0} 个文件", [entries.length]);list.replaceChildren();
      if(!entries.length){create(list,"p","nc-calendar-empty",tr("这一天没有记录到文件修改。"));return;}
      for(const {file,time} of entries){
        const row=action(list,file.basename,file.extension==='canvas'?'layout-dashboard':'file-text',()=>{
          const current=this.app.vault.getAbstractFileByPath(file.path);
          if(!(current instanceof TFile))throw new Error(tr("文件已不存在，请刷新日历。"));
          return this.plugin.openOrdinaryFile(current,null,false,leaf);
        },"nc-calendar-file");row.dataset.path=file.path;
        create(row,"small","nc-calendar-file-path",file.path);
        create(row,"small","nc-calendar-file-time",file.extension.toUpperCase()+(time?" · "+formatDate(new Date(time), {hour:"2-digit",minute:"2-digit",hour12:false}):""));
      }
    };
    const select=day=>{
      state.day=day;
      for(const cell of grid.querySelectorAll("[data-day]")){const selected=cell.dataset.day===day;cell.setAttribute("aria-pressed",String(selected));}
      drawFiles();block.notifySizeChange();
    };
    const draw=()=>{
      title.textContent=formatDate(new Date(state.year,state.month,1),{year:"numeric",month:"long"});
      grid.replaceChildren();
      for(const label of calendarWeekdays())create(grid,"span","nc-calendar-weekday",label);
      const offset=(new Date(state.year,state.month,1).getDay()+6)%7;
      for(let i=0;i<offset;i++){const spacer=create(grid,"span","nc-calendar-spacer");spacer.setAttribute("aria-hidden","true");}
      for(let day=1;day<=new Date(state.year,state.month+1,0).getDate();day++){
        const key=dayKey(new Date(state.year,state.month,day,12)),count=(days.get(key)||[]).length;
        const cell=action(grid,String(day),null,()=>select(key),"nc-calendar-day");
        cell.dataset.day=key;cell.dataset.level=levelFor(count);cell.dataset.count=count;
        cell.setAttribute("aria-label",tr("{0}，修改 {1} 个文件", [key, count]));cell.setAttribute("aria-pressed",String(key===state.day));
        if(key===today){cell.classList.add("is-today");cell.setAttribute("aria-current","date");}
        create(cell,"small","nc-calendar-day-count",count||"\u00a0");
        cell.addEventListener("keydown",event=>{
          const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[event.key];if(!delta)return;
          event.preventDefault();const next=new Date(key+"T12:00:00");next.setDate(next.getDate()+delta);
          state.day=dayKey(next);state.year=next.getFullYear();state.month=next.getMonth();draw();
          grid.querySelector(`[data-day="${state.day}"]`)?.focus({preventScroll:true});
        });
      }
      drawFiles();block.notifySizeChange();
    };
    const changeMonth=delta=>{
      const date=new Date(state.year,state.month+delta,1,12);state.year=date.getFullYear();state.month=date.getMonth();
      state.day=state.year===new Date().getFullYear()&&state.month===new Date().getMonth()?today:dayKey(date);draw();
    };
    draw();
  }
  dispose() {
    if(this.saveTimer){window.clearTimeout(this.saveTimer);this.saveTimer=null;this.plugin.saveSettings().catch(error=>console.error("[navigator-cards]",error));}
  }
}
module.exports={ActivityCalendarService,dayKey,validDay,levelFor};
