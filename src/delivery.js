// Deterministic, inspectable project-delivery analysis. No generated or invented numbers.
const inProject=(list,id)=>(list||[]).filter(x=>x.projectId===id);
export const moveDate=(date,delta)=>{if(!date)return '';const [y,m,d]=date.split('-').map(Number);const v=new Date(Date.UTC(y,m-1,d+Number(delta)));return v.toISOString().slice(0,10);};
export const daysBetween=(a,b)=>Math.round((Date.parse(`${b}T00:00:00Z`)-Date.parse(`${a}T00:00:00Z`))/86400000);
export function readinessSummary(db,projectId){
 const criteria=inProject(db.readiness,projectId),tasks=inProject(db.tasks,projectId),risks=inProject(db.risks,projectId);
 const approved=criteria.filter(c=>c.status==='Ready'&&c.approval==='Approved');
 const blockers=criteria.filter(c=>c.status==='Blocked'||c.approval==='Rejected'||(c.status==='Ready'&&c.approval!=='Approved'));
 const criticalIssues=risks.filter(r=>r.type==='Issue'&&r.severity==='Critical'&&r.status!=='Resolved');
 const blockedTasks=tasks.filter(t=>t.status==='Blocked');
 return {criteria,approved,blockers,criticalIssues,blockedTasks,pending:criteria.length-approved.length,decision:criteria.length&&approved.length===criteria.length&&criticalIssues.length===0&&blockedTasks.length===0?'Ready for sponsor decision':'Not ready for go-live',canRecommendGo:!!criteria.length&&approved.length===criteria.length&&criticalIssues.length===0&&blockedTasks.length===0};
}
function reachableDependents(tasks,startIds){
 const seen=new Set(startIds);const queue=[...startIds];while(queue.length){const id=queue.shift();for(const t of tasks){if(!seen.has(t.id)&&(t.dependsOn||[]).includes(id)){seen.add(t.id);queue.push(t.id);}}}return [...seen];
}
export function analyzeChange(db,proposal){
 const project=db.projects.find(x=>x.id===proposal.projectId);if(!project)throw Error('Project not found.');
 const tasks=inProject(db.tasks,project.id),milestones=inProject(db.milestones,project.id),stakeholders=inProject(db.stakeholders,project.id);
 const delta=Number(proposal.days);if(!Number.isInteger(delta)||Math.abs(delta)>365)throw Error('Use a whole-day impact between -365 and +365.');
 if(!['Requirement','Deadline'].includes(proposal.type))throw Error('Select requirement or deadline change.');
 const root=proposal.type==='Requirement'?tasks.find(t=>t.id===proposal.anchorId):milestones.find(m=>m.id===proposal.anchorId);
 if(!root)throw Error('Choose a valid item in this project.');
 const startIds=proposal.type==='Requirement'?[root.id]:tasks.filter(t=>t.milestoneId===root.id&&t.status!=='Completed').map(t=>t.id);
 const ids=new Set(reachableDependents(tasks,startIds));
 const impacted=tasks.filter(t=>ids.has(t.id)&&t.status!=='Completed').map(t=>({...t,forecastDate:moveDate(t.dueDate,delta)})).sort((a,b)=>(a.forecastDate||'').localeCompare(b.forecastDate||''));
 const names=new Set(impacted.map(t=>t.assignee).filter(Boolean));
 const people=stakeholders.filter(s=>names.has(s.name));
 const affectedMilestones=milestones.filter(m=>impacted.some(t=>t.milestoneId===m.id)||m.id===root.id);
 const launchDate=project.dueDate;
 const launchExposure=impacted.filter(t=>t.forecastDate&&launchDate&&t.forecastDate>launchDate);
 const unowned=[...names].filter(n=>!people.some(s=>s.name===n));
 const originalLatest=impacted.map(t=>t.dueDate).filter(Boolean).sort().at(-1)||'';
 const projectedLatest=impacted.map(t=>t.forecastDate).filter(Boolean).sort().at(-1)||'';
 const scheduleImpact=launchDate&&projectedLatest&&projectedLatest>launchDate?daysBetween(launchDate,projectedLatest):0;
 return {root,delta,impacted,people,unowned,affectedMilestones,launchExposure,projectedLatest,originalLatest,scheduleImpact,launchDate,assumptions:'What-if only. Dates shift by the entered number of calendar days for unfinished downstream tasks; no resource leveling, parallel recovery, or automatic baseline change. The original schedule stays unchanged.'};
}
export function executiveBrief(db,projectId,asOf=new Date().toISOString().slice(0,10)){
 const project=db.projects.find(p=>p.id===projectId);if(!project)throw Error('Project missing.');
 const tasks=inProject(db.tasks,projectId),milestones=inProject(db.milestones,projectId).sort((a,b)=>(a.dueDate||'').localeCompare(b.dueDate||''));
 const risks=inProject(db.risks,projectId).filter(r=>r.status!=='Resolved');
 const decisions=inProject(db.decisions,projectId).filter(d=>d.status==='Open');
 const proposedChanges=inProject(db.changes,projectId).filter(c=>c.status==='Under Review');
 const completed=tasks.filter(t=>t.status==='Completed').sort((a,b)=>(b.dueDate||'').localeCompare(a.dueDate||''));
 const nextMilestones=milestones.filter(m=>m.dueDate>=asOf).slice(0,4);
 const readiness=readinessSummary(db,projectId);
 const critical=risks.filter(r=>r.severity==='Critical'||r.severity==='High').sort((a,b)=>(a.severity==='Critical'?-1:1));
 return {project,asOf,tasks,completed,nextMilestones,risks,critical,decisions,proposedChanges,readiness,blocked:tasks.filter(t=>t.status==='Blocked'),overdue:tasks.filter(t=>t.status!=='Completed'&&t.dueDate&&t.dueDate<asOf),pct:tasks.length?Math.round(100*completed.length/tasks.length):0};
}
export function briefingMarkdown(db,projectId,asOf){
 const b=executiveBrief(db,projectId,asOf);const bullets=(rows,fn)=>rows.length?rows.map(x=>`- ${fn(x)}`).join('\n'):'- None recorded.';
 const ms=m=>`${m.title} — ${m.dueDate} (${db.tasks.filter(t=>t.milestoneId===m.id&&t.status==='Completed').length}/${db.tasks.filter(t=>t.milestoneId===m.id).length} tasks complete)`;
 return `# Executive project briefing — ${b.project.name}\n\n**As of:** ${b.asOf}  \n**Sponsor / owner:** ${b.project.owner||'Unassigned'}  \n**Clinic footprint:** ${(b.project.sites||[]).join(', ')||'Not specified'}  \n**Reported health:** ${b.project.status}  \n**Target delivery:** ${b.project.dueDate||'Not set'}  \n**Delivery progress:** ${b.completed.length}/${b.tasks.length} tasks (${b.pct}%)  \n**Launch gate:** ${b.readiness.decision} (${b.readiness.approved.length}/${b.readiness.criteria.length} evidenced and approved)\n\n## Accomplishments (completed work)\n${bullets(b.completed.slice(0,5),t=>`${t.title} — ${t.assignee||'Unassigned'}`)}\n\n## Risks, issues & blockers\n${bullets(b.critical.slice(0,5),r=>`[${r.severity} ${r.type}] ${r.title} — ${r.owner||'Unassigned'}; ${r.notes||'Action not recorded'}`)}\n${bullets(b.blocked.slice(0,4),t=>`Blocked task: ${t.title} — ${t.assignee||'Unassigned'}`)}\n\n## Upcoming milestones\n${bullets(b.nextMilestones,ms)}\n\n## Leadership decisions requested\n${bullets(b.decisions,d=>`${d.title} — owner: ${d.owner||'Unassigned'}, needed: ${d.dueDate||'Not set'}. Recommendation: ${d.recommendation||'Not recorded'}`)}\n\n## Pending change-control decisions\n${bullets(b.proposedChanges,c=>`${c.title} — ${c.type}, ${c.days>0?'+':''}${c.days} calendar-day planning assumption; requestor: ${c.requestedBy||'Unassigned'}. Baseline unchanged.`)}\n\n## Delivery recommendation\n${b.readiness.canRecommendGo?'All recorded mandatory readiness gates are approved and no critical issues or blocked tasks remain. Seek explicit sponsor authorization before activation.':`Hold launch authorization. ${b.readiness.pending} of ${b.readiness.criteria.length} mandatory criteria are not evidenced and approved; ${b.readiness.criticalIssues.length} unresolved critical issue(s) and ${b.readiness.blockedTasks.length} blocked task(s). Resolve and re-review the evidence at go/no-go.`}\n\n---\nSource: Current ProjectFlow records. Dates are planned dates, not verified completion dates. Project demonstration data is entirely synthetic. Generated ${b.asOf}.`;
}
