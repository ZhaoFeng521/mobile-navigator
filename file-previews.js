"use strict";
const { tr } = require("./localization.js");
const { loadPdfJs } = require("obsidian");
const escapeSvg = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[c]);
const cleanText = value => String(value ?? "").replace(/!\[\[[^\]]*\]\]/g, "").replace(/^\s*>\s?/gm, "").replace(/[#*_`]/g, "").replace(/\s+/g," ").trim();
const PALETTE = {1:"#f5c5c5",2:"#f6d3b0",3:"#f4e5ad",4:"#c9e2c9",5:"#c4deef",6:"#dbceee"};
function canvasPreview(content) {
 const data=JSON.parse(content);if(!data||typeof data!=="object"||Array.isArray(data))throw new Error("Invalid Canvas");
 const all=Array.isArray(data.nodes)?data.nodes:[], edges=Array.isArray(data.edges)?data.edges:[];
 const nodes=all.filter(n=>n&&[n.x,n.y,n.width,n.height].every(Number.isFinite)&&n.width>0&&n.height>0).slice(0,200);
 const labels=all.slice(0,200).map(n=>cleanText(n?.text||n?.label||n?.file?.split('/').pop()||n?.url)).filter(Boolean);
 const text=labels.length?labels.join("\n").slice(0,1100):"Canvas";
 if(!nodes.length)return {thumbnail:"",text};
 const x=Math.min(...nodes.map(n=>n.x))-20,y=Math.min(...nodes.map(n=>n.y))-20;
 const w=Math.max(...nodes.map(n=>n.x+n.width))-x+20,h=Math.max(...nodes.map(n=>n.y+n.height))-y+20;
 const map=new Map(nodes.map(n=>[n.id,n]));const point=(n,side)=>side==='left'?[n.x,n.y+n.height/2]:side==='right'?[n.x+n.width,n.y+n.height/2]:side==='top'?[n.x+n.width/2,n.y]:[n.x+n.width/2,n.y+n.height];
 let svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="640" height="480"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f4f6f5"/>`;
 for(const e of edges.slice(0,400)){const a=map.get(e?.fromNode),b=map.get(e?.toNode);if(!a||!b)continue;const [ax,ay]=point(a,e.fromSide),[bx,by]=point(b,e.toSide);svg+=`<path d="M${ax} ${ay} L${bx} ${by}" fill="none" stroke="#8c9d94" stroke-width="3"/>`;}
 for(const n of nodes){const label=cleanText(n.text||n.label||n.file?.split('/').pop()||n.url||""),color=PALETTE[n.color]||(/^#[a-fA-F0-9]{6}$/.test(n.color||"")?n.color:"#ffffff");const font=Math.min(22,Math.max(12,n.width/18)),chars=Math.max(2,Math.floor((n.width-24)/font));svg+=`<rect x="${n.x}" y="${n.y}" width="${n.width}" height="${n.height}" rx="8" fill="${color}" fill-opacity="${n.type==='group'?'.35':'1'}" stroke="#84958b" stroke-width="2"/>`;for(let line=0;line<Math.min(4,Math.floor((n.height-16)/(font*1.4)));line++){const part=Array.from(label).slice(line*chars,(line+1)*chars).join('');if(!part)break;svg+=`<text x="${n.x+12}" y="${n.y+font+12+line*font*1.4}" font-family="sans-serif" font-size="${font}" fill="#28382f">${escapeSvg(part)}</text>`;}}
 return {thumbnail:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg+'</svg>'),text};
}
class FilePreviewService {
 constructor(plugin){this.plugin=plugin;this.cache=new Map();this.queue=[];this.active=0;this.library=null;}
 entry(file){const signature=`${file.stat?.mtime}:${file.stat?.size}`,cached=this.cache.get(file.path);if(cached?.signature===signature){this.cache.delete(file.path);this.cache.set(file.path,cached);return cached;}const entry={signature,text:file.extension==='pdf'?'PDF':tr("Canvas · 画布预览加载中"),thumbnail:'',ready:false};this.cache.set(file.path,entry);this.trimCache();return entry;}
 load(file,doc){const entry=this.entry(file);if(entry.pending)return entry.pending;if(entry.ready)return Promise.resolve(entry);entry.pending=new Promise(resolve=>{this.queue.push({file,doc,entry,resolve});this.pump();});return entry.pending;}
 pump(){while(this.active<2&&this.queue.length){const job=this.queue.shift();this.active++;this.generate(job.file,job.doc).then(result=>Object.assign(job.entry,result)).catch(error=>{job.entry.thumbnail='';job.entry.text=job.file.extension==='pdf'?(error?.name==='PasswordException'?tr("PDF · 需要密码，点击打开阅读"):tr("PDF · 暂时无法生成预览，点击打开阅读")):tr("Canvas · 无法读取画布，点击打开查看");}).finally(()=>{job.entry.ready=true;job.resolve(job.entry);this.active--;this.trimCache();this.pump();});}}
 async generate(file,doc){if(this.plugin.cardsUnloaded)throw new Error('Unloaded');if(file.extension==='canvas'){if(file.stat?.size>4*1024*1024)return {thumbnail:'',text:tr("Canvas · 画布较大，点击打开查看")};return canvasPreview(await this.plugin.app.vault.cachedRead(file));}
  if(file.stat?.size>64*1024*1024)return {thumbnail:'',text:tr("PDF · 文件较大，点击打开阅读")};
  if(!this.library)this.library=(typeof loadPdfJs==='function'?loadPdfJs():Promise.resolve(doc.defaultView.pdfjsLib)).catch(error=>{this.library=null;throw error;});
  const library=await this.library;if(!library?.getDocument)throw new Error('PDF renderer unavailable');
  const bytes=new Uint8Array(await this.plugin.app.vault.readBinary(file));let task,pdf;
  try{task=library.getDocument({data:bytes,isEvalSupported:false});task.onPassword=()=>{task.passwordRequired=true;task.destroy();};pdf=await task.promise;if(this.plugin.cardsUnloaded)throw new Error('Unloaded');const page=await pdf.getPage(1),original=page.getViewport({scale:1}),scale=Math.min(640/original.width,900/original.height),viewport=page.getViewport({scale});const canvas=doc.createElement('canvas');canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);const context=canvas.getContext('2d');await page.render({canvasContext:context,viewport,background:'#ffffff'}).promise;const thumbnail=canvas.toDataURL('image/png');canvas.width=canvas.height=0;return {thumbnail,text:tr("PDF · {0} 页", [pdf.numPages])};}
  catch(error){if(task?.passwordRequired)error.name='PasswordException';throw error;}
  finally{if(pdf)await pdf.destroy();else if(task)await task.destroy();}
 }
 trimCache(){for(const [path,value] of this.cache){if(this.cache.size<=48)break;if(value.ready)this.cache.delete(path);}}
 clear(){this.cache.clear();}
}
module.exports={FilePreviewService,canvasPreview};
