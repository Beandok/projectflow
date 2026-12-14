import {makeDemoData,STATUSES} from './data.js';
import {rolloutDemo,ROLLOUT_ID} from './implementation-demo.js';
export const STORAGE_KEY='projectflow:v1';
export const deepCopy=obj=>JSON.parse(JSON.stringify(obj));
export function migrateData(db){
  if(!db || typeof db!=='object')return db;
  for(const key of ['readiness','decisions','changes'])if(!Array.isArray(db[key]))db[key]=[];
  if((db.version||1)<2 && db.projects?.some(p=>p.id==='health'&&p.illustrative) && !db.projects.some(p=>p.id===ROLLOUT_ID)){
    const demo=rolloutDemo();for(const key of ['projects','tasks','milestones','stakeholders','risks','readiness','decisions','changes'])db[key].push(...demo[key]);
  }
  db.version=2;return db;
}
export function validateData(db){
  if(!db||typeof db!=='object'||!['projects','tasks','milestones','stakeholders','risks'].every(k=>Array.isArray(db[k])))throw new Error('Invalid ProjectFlow data file.');
  const ids=new Set(db.projects.map(p=>p.id));
  if(db.projects.some(p=>!p.id||!p.name)||db.tasks.some(t=>!t.id||!ids.has(t.projectId)||!STATUSES.includes(t.status)))throw new Error('Data includes invalid projects or tasks.');
  for(const key of ['milestones','stakeholders','risks']) if(db[key].some(x=>!x.id||!ids.has(x.projectId)))throw new Error(`Invalid ${key} data.`);
  for(const key of ['readiness','decisions','changes']){
    if(db[key]!==undefined&&!Array.isArray(db[key]))throw new Error(`Invalid ${key} collection.`);
    if((db[key]||[]).some(x=>!x.id||!ids.has(x.projectId)))throw new Error(`Invalid ${key} references.`);
  }
  const taskIds=new Set(db.tasks.map(x=>x.id)),milestoneIds=new Set(db.milestones.map(x=>x.id));
  if(db.tasks.some(t=>(t.dependsOn||[]).some(id=>!taskIds.has(id)||id===t.id||db.tasks.find(x=>x.id===id)?.projectId!==t.projectId)))throw new Error('Task dependencies must reference tasks in the same project.');
  if((db.readiness||[]).some(c=>!['Pending','In Progress','Ready','Blocked'].includes(c.status)||!['Pending','Approved','Rejected'].includes(c.approval)|| (c.taskIds||[]).some(id=>!taskIds.has(id)||db.tasks.find(t=>t.id===id)?.projectId!==c.projectId)))throw new Error('Invalid readiness criteria.');
  if((db.changes||[]).some(c=>!['Requirement','Deadline'].includes(c.type)||!['Under Review','Approved','Rejected'].includes(c.status)||!Number.isInteger(Number(c.days))||Math.abs(Number(c.days))>365||!(c.type==='Requirement'?taskIds.has(c.anchorId):milestoneIds.has(c.anchorId))))throw new Error('Invalid change proposal.');
  return db;
}
export function createStore(storage=globalThis.localStorage){
 let db;
 try { const raw=storage.getItem(STORAGE_KEY); db=raw?validateData(migrateData(JSON.parse(raw))):makeDemoData(); } catch(e) {console.warn('Could not load saved data:',e);db=makeDemoData();}
 let saveError='';
 function save(){try{storage.setItem(STORAGE_KEY,JSON.stringify(db));saveError='';return true;}catch(e){saveError='Saving failed. Storage may be full or disabled; export a backup.';return false;}}
 try{if(!storage.getItem(STORAGE_KEY)||db.version===2)save();}catch(e){saveError='Saving failed. Storage may be full or disabled; export a backup.';}
 return {
  get:()=>deepCopy(db),
  error:()=>saveError,
  update(mutator){const next=deepCopy(db);mutator(next);validateData(next);db=next;save();return deepCopy(db);},
  import(next){validateData(next);db=migrateData(deepCopy(next));save();return deepCopy(db);},
  reset(){db=makeDemoData();save();return deepCopy(db);}
 };
}
export const uid=(prefix='id')=>`${prefix}-${globalThis.crypto?.randomUUID?.()||Math.random().toString(36).slice(2)}`;
export const projectProgress=(tasks,projectId)=>{const rows=tasks.filter(t=>t.projectId===projectId);return rows.length?Math.round(rows.filter(t=>t.status==='Completed').length/rows.length*100):0;};
export const overdue=task=>task.status!=='Completed'&&!!task.dueDate&&task.dueDate<new Date().toISOString().slice(0,10);
export const upcoming=task=>task.status!=='Completed'&&!!task.dueDate&&task.dueDate>=new Date().toISOString().slice(0,10)&&task.dueDate<=new Date(Date.now()+7*86400000).toISOString().slice(0,10);
