// Self-check of the question bank: node check.js
const fs=require("fs"),path=require("path"),vm=require("vm");
const html=fs.readFileSync(path.join(__dirname,"index.html"),"utf8");
const boot=html.match(/<script>\s*\/\/ a subject[\s\S]*?<\/script>/)[0].replace(/<\/?script>/g,"");
const ctx={console};vm.createContext(ctx);
vm.runInContext(boot+";this.QUIZ=QUIZ",ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname,"data/files.js"),"utf8")+";this.QUIZ_FILES=QUIZ_FILES",ctx);
for(const f of ctx.QUIZ_FILES)vm.runInContext(fs.readFileSync(path.join(__dirname,"data",f+".js"),"utf8"),ctx,{filename:f});
let bad=0;const err=(s,i,m)=>{bad++;console.log(`✗ ${s.id}#${i}: ${m}`)};
for(const s of ctx.QUIZ.subjects){
 const lv=[0,0,0,0],seen=new Map;
 s.q.forEach((x,i)=>{
  const [sec,l,qi,qr,o,hi,hr,ei,er,oru]=x;
  if(!s.sections[sec])err(s,i,"unknown section "+sec);
  if(![1,2,3].includes(l))err(s,i,"level "+l);
  [qi,qr,hi,hr,ei,er].forEach((t,k)=>{if(typeof t!=="string"||!t.trim())err(s,i,"empty text #"+k)});
  if(!Array.isArray(o)||o.length!==4||new Set(o.map(String)).size!==4||o.some(v=>v===undefined||String(v).includes("undefined")||String(v).includes("NaN")))err(s,i,"options "+JSON.stringify(o));
  if(oru!==undefined&&(oru.length!==4||new Set(oru).size!==4))err(s,i,"ru options");
  if(/undefined|NaN|Infinity/.test(qi+qr+ei+er))err(s,i,"bad value in text: "+qi);
  if(seen.has(qi))err(s,i,"duplicate of #"+seen.get(qi));else seen.set(qi,i);
  lv[l]++;
 });
 console.log(`${s.name}: ${s.q.length} (facile ${lv[1]}, medio ${lv[2]}, difficile ${lv[3]})`);
}
// visual widgets (data/viz*.js): each anchor must exist, at the same place, in the Russian and the Italian notes
const V=ctx.QUIZ.viz,vbad=m=>{bad++;console.log("✗ viz "+m)};
for(const[id,secs]of Object.entries(V.at))for(const[n,hooks]of Object.entries(secs)){
 const m=["ru","it"].map(l=>{const sec=ctx.QUIZ.notes[id]?.[l]?.sections[n];return sec?V.marks(sec.md):null});
 if(!m[0]||!m[1]){vbad(`${id} §${n}: section missing`);continue}
 if(m[0].join()!==m[1].join())vbad(`${id} §${n}: ru and it differ (${m[0].join(" ")} / ${m[1].join(" ")})`);
 for(const[a,wd]of hooks){if(!m[0].includes(a))vbad(`${id} §${n}: no anchor ${a}`);if(!V.w[wd])vbad(`no widget ${wd}`)}}
// simulators must reproduce the worked examples of the notes
const avg=a=>a.reduce((x,y)=>x+y)/a.length,ps=[{a:0,b:8},{a:1,b:4},{a:2,b:9},{a:3,b:5}],R=[98,183,37,122,14,124,65,67];
[["fcfs",8.75],["sjf",7.75],["srtf",6.5],["rr",11.75]].forEach(([g,x])=>{if(avg(V.w._sim(ps,g,4).wait)!==x)vbad("scheduling "+g)});
if(V.w._disk(53,R,"fcfs").tot!==640||V.w._disk(53,R,"sstf").tot!==236)vbad("disk");

const practice={window:{}};
for(const name of ["practice-lessons","practice-guides","practice-drills"]){
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,"data",name+".js"),"utf8"),practice,{filename:name});
}
const {PRACTICE_LESSONS,PRACTICE_GUIDES}=practice.window;
for(const id of ["java","rust","cpp"]){
 const lessons=PRACTICE_LESSONS[id], exercises=lessons.flatMap(lesson=>lesson[4]);
 const guides=PRACTICE_GUIDES[id];
 if(lessons.length!==5||guides.length!==lessons.length||
    guides.some(([code,steps,answer])=>!code||!answer||!steps.length||steps.some(([ru,it])=>!ru||!it))||
    lessons.some(lesson=>lesson[4].length!==100)||new Set(exercises.map(q=>q[1])).size!==500||
    exercises.some(([kind,code,answers,ru,it])=>!["output","fill","choice"].includes(kind)||!code||!answers[0]||!ru||!it)){
  bad++;console.log("✗ practice "+id);
 }else console.log(id+": 500 practice exercises");
}
console.log(bad?`${bad} errors`:"OK");process.exit(bad?1:0);
