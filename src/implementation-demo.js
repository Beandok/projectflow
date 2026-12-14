// Entirely synthetic cross-clinic rollout. Relative dates keep the scenario useful over time.
import {isoDate} from './data.js';
export const ROLLOUT_ID='carelink-rollout';
const day=n=>isoDate(n);
const milestone=(id,title,offset,description)=>({id,projectId:ROLLOUT_ID,title,dueDate:day(offset),description});
const task=(id,title,status,priority,due,assignee,milestoneId,dependsOn=[],description='',site='All clinics')=>({id,projectId:ROLLOUT_ID,title,status,priority,dueDate:day(due),assignee,milestoneId,dependsOn,description,site,createdAt:new Date().toISOString()});
const check=(id,title,workstream,site,owner,taskIds,evidence,status='Pending',approver='',approval='Pending')=>({id,projectId:ROLLOUT_ID,title,workstream,site,owner,taskIds,evidence,status,approver,approval});
export function rolloutDemo(){
 const projects=[{id:ROLLOUT_ID,name:'CareLink · Four-Clinic Rollout',code:'CLR',description:'Fictional implementation of a care coordination platform across four outpatient clinics. Pilot-first rollout with data migration, UAT, training, clinical sign-off, and a controlled go/no-go decision.',status:'At Risk',startDate:day(-50),dueDate:day(35),owner:'Jordan Ellis · Implementation Manager',color:'#2d7e85',archived:false,illustrative:true,sites:['Northside','Riverside','Westbrook','Lakeshore']}];
 const milestones=[
 milestone('cl-m1','Requirements & workflow sign-off',-18,'Scope baseline, clinic workflow mapping, and requirements approval'),
 milestone('cl-m2','Data migration reconciliation',5,'Four-site test extract and reconciliation approval'),
 milestone('cl-m3','Pilot UAT exit',12,'Northside and Riverside pilot acceptance'),
 milestone('cl-m4','Training & support readiness',23,'Super-users trained and hypercare roster staffed'),
 milestone('cl-m5','Executive go / no-go',30,'Formal launch authorization based on evidence'),
 milestone('cl-m6','Wave 1 production launch',35,'Northside and Riverside activation; remaining clinics follow after stabilization')];
 const stakeholders=[
 ['cl-s1','Jordan Ellis','Implementation manager','jordan.ellis@example.org','Owns integrated plan, RAID, change control; delivery lead','Delivery'],
 ['cl-s2','Dr. Maya Chen','Clinical executive sponsor','maya.chen@example.org','Accountable for clinical safety and go/no-go','Leadership'],
 ['cl-s3','Priya Nair','IT integration lead','priya.nair@example.org','Owns interfaces, SSO, deployment controls','Technology'],
 ['cl-s4','Elena Torres','Revenue & operations director','elena.torres@example.org','Approves operational workflow, capacity and backfill','Operations'],
 ['cl-s5','Marcus Bell','Data migration analyst','marcus.bell@example.org','Owns reconciliation and variance resolution','Technology'],
 ['cl-s6','Avery Brooks','Clinical education lead','avery.brooks@example.org','Owns super-user curriculum and attendance evidence','Enablement'],
 ['cl-s7','Dr. Sofia Patel','Northside clinical lead','sofia.patel@example.org','Pilot clinical acceptance','Northside'],
 ['cl-s8','Noah Kim','Riverside site manager','noah.kim@example.org','Pilot staffing and local readiness','Riverside'],
 ['cl-s9','Renee Walsh','Westbrook site manager','renee.walsh@example.org','Wave 2 local rollout readiness','Westbrook'],
 ['cl-s10','Amir Hassan','Lakeshore site manager','amir.hassan@example.org','Wave 2 local rollout readiness','Lakeshore']
 ].map(([id,name,role,email,notes,site])=>({id,projectId:ROLLOUT_ID,name,role,email,notes,site}));
 const tasks=[
 task('cl-t1','Validate cross-clinic workflow inventory','Completed','High',-24,'Jordan Ellis','cl-m1',[],'Document referral intake, handoffs, and care-plan approvals.'),
 task('cl-t2','Secure signed workflow baseline','Completed','Urgent',-18,'Dr. Maya Chen','cl-m1',['cl-t1'],'Clinical sponsor signed v1 baseline.'),
 task('cl-t3','Complete interface mapping & SSO review','Completed','High',-8,'Priya Nair','cl-m2',['cl-t2']),
 task('cl-t4','Reconcile migrated care plans at Northside','In Progress','Urgent',3,'Marcus Bell','cl-m2',['cl-t3'],'95.8% match; 42 exceptions remain open.','Northside'),
 task('cl-t5','Reconcile migrated care plans at Riverside','Blocked','Urgent',5,'Marcus Bell','cl-m2',['cl-t3'],'Legacy referral IDs inconsistent; vendor mapping patch required.','Riverside'),
 task('cl-t6','Reconcile extracts for Westbrook & Lakeshore','To Do','High',9,'Marcus Bell','cl-m2',['cl-t4','cl-t5'],'Wave 2 dry run.','Westbrook / Lakeshore'),
 task('cl-t7','Execute Northside clinical UAT','In Progress','High',8,'Dr. Sofia Patel','cl-m3',['cl-t4'],'27/32 scenarios passed, 5 open.','Northside'),
 task('cl-t8','Execute Riverside clinical UAT','Blocked','Urgent',10,'Noah Kim','cl-m3',['cl-t5'],'Blocked until referral mapping is corrected.','Riverside'),
 task('cl-t9','Close UAT critical defects and obtain sign-off','To Do','Urgent',12,'Jordan Ellis','cl-m3',['cl-t7','cl-t8']),
 task('cl-t10','Publish super-user training pack','Completed','Medium',-2,'Avery Brooks','cl-m4',['cl-t2']),
 task('cl-t11','Deliver Northside & Riverside super-user training','In Progress','High',18,'Avery Brooks','cl-m4',['cl-t10'],'Northside 15/18; Riverside 9/16 attendees confirmed.','Northside / Riverside'),
 task('cl-t12','Confirm clinic floor-walker and hypercare cover','To Do','High',22,'Elena Torres','cl-m4',['cl-t11'],'One Riverside shift lacks backfill.'),
 task('cl-t13','Conduct IT rollback & access rehearsal','To Do','High',24,'Priya Nair','cl-m5',['cl-t5','cl-t9']),
 task('cl-t14','Present evidence at go/no-go review','To Do','Urgent',30,'Jordan Ellis','cl-m5',['cl-t9','cl-t12','cl-t13']),
 task('cl-t15','Authorize Wave 1 clinic activation','To Do','Urgent',31,'Dr. Maya Chen','cl-m6',['cl-t14']),
 task('cl-t16','Run Wave 1 activation & incident bridge','To Do','High',35,'Priya Nair','cl-m6',['cl-t15'])
 ];
 const risks=[
 {id:'cl-r1',projectId:ROLLOUT_ID,type:'Issue',title:'Riverside referral IDs fail migration matching',severity:'Critical',status:'Open',owner:'Marcus Bell',notes:'Vendor mapping patch due within 3 business days; reconcile 100% of high-risk records before Riverside UAT restart. Escalation: clinical sponsor.'},
 {id:'cl-r2',projectId:ROLLOUT_ID,type:'Risk',title:'UAT exit may slip if critical scenarios remain open',severity:'High',status:'Mitigating',owner:'Jordan Ellis',notes:'Daily defect triage; no launch without zero unresolved safety-critical defects.'},
 {id:'cl-r3',projectId:ROLLOUT_ID,type:'Issue',title:'Riverside super-user training coverage below threshold',severity:'High',status:'Open',owner:'Avery Brooks',notes:'Target ≥90% staff coverage with recorded make-up sessions and named floor walkers.'},
 {id:'cl-r4',projectId:ROLLOUT_ID,type:'Risk',title:'Go-live support capacity across two sites',severity:'Medium',status:'Monitoring',owner:'Elena Torres',notes:'Add weekend backfill and confirm an on-call escalation rota before go/no-go.'}
 ];
 const readiness=[
 check('cl-c1','Signed clinical workflow baseline','Governance','All clinics','Dr. Maya Chen',['cl-t1','cl-t2'],'Signed baseline v1.0 · approved at steering review','Ready','Dr. Maya Chen','Approved'),
 check('cl-c2','No unmatched high-risk patient records','Data integrity','Northside','Marcus Bell',['cl-t4'],'95.8% match; 42 exceptions still under review','In Progress','Dr. Sofia Patel','Pending'),
 check('cl-c3','Riverside referral migration reconciled','Data integrity','Riverside','Marcus Bell',['cl-t5'],'Vendor patch outstanding; reconciliation blocked','Blocked','Dr. Maya Chen','Pending'),
 check('cl-c4','Pilot UAT passed with zero critical defects','Clinical validation','Northside / Riverside','Jordan Ellis',['cl-t7','cl-t8','cl-t9'],'Northside 27/32; Riverside paused','Blocked','Dr. Maya Chen','Pending'),
 check('cl-c5','Training attendance ≥90% and super-users assigned','People readiness','Northside / Riverside','Avery Brooks',['cl-t11'],'Northside 15/18; Riverside 9/16; make-up sessions planned','In Progress','Elena Torres','Pending'),
 check('cl-c6','Hypercare staffing and escalation coverage confirmed','Operations','Northside / Riverside','Elena Torres',['cl-t12'],'Riverside evening shift uncovered','In Progress','Elena Torres','Pending'),
 check('cl-c7','SSO, access control and rollback rehearsed','Technology','All clinics','Priya Nair',['cl-t3','cl-t13'],'SSO mapping verified; rollback rehearsal scheduled','In Progress','Priya Nair','Pending'),
 check('cl-c8','Sponsor go/no-go approval on evidence pack','Governance','Wave 1','Dr. Maya Chen',['cl-t14','cl-t15'],'Decision scheduled; contingent on all mandatory gates','Pending','Dr. Maya Chen','Pending')
 ];
 const decisions=[
 {id:'cl-d1',projectId:ROLLOUT_ID,title:'Approve 2-day vendor remediation window for Riverside',owner:'Dr. Maya Chen',dueDate:day(2),status:'Open',recommendation:'Approve the fixed remediation window; keep clinical UAT blocked until reconciliation evidence is signed.',context:'Data migration issue cl-r1; dependent tasks cl-t5, cl-t8, cl-t9.',relatedRiskId:'cl-r1'},
 {id:'cl-d2',projectId:ROLLOUT_ID,title:'Fund additional Riverside super-user coverage',owner:'Elena Torres',dueDate:day(6),status:'Open',recommendation:'Reallocate two shifts from the training reserve to reach the ≥90% target.',context:'Readiness criterion cl-c5 is not yet met.',relatedRiskId:'cl-r3'},
 {id:'cl-d3',projectId:ROLLOUT_ID,title:'Retain or defer Wave 1 target at formal go/no-go',owner:'Dr. Maya Chen',dueDate:day(30),status:'Open',recommendation:'Do not approve production activation until data, UAT, training, rollback and staffing gates are evidenced.',context:'Go/no-go is a decision gate, not an automatic consequence of task completion.'}
 ];
 const changes=[
 {id:'cl-cr1',projectId:ROLLOUT_ID,title:'Add Riverside referral validation to UAT exit',type:'Requirement',anchorId:'cl-t5',days:3,description:'Proposed extra reconciliation sampling and referral workflow testing before pilot sign-off.',status:'Under Review',requestedBy:'Noah Kim',createdAt:new Date().toISOString(),decisionNote:'Steering committee to decide after vendor patch confirmation.'}
 ];
 return {projects,milestones,tasks,stakeholders,risks,readiness,decisions,changes};
}
