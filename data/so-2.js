// Sistemi Operativi — generated exercises (scheduling, paging, banker…) with computed answers and traces.
(()=>{
const {r,int,pick,distinct,wrongs}=QUIZ.gen(4096),q=[];
const seen=new Set,add=(sec,lv,qi,qr,ok,wr,hi,hr,ei,er,oru)=>{if(seen.has(qi))return;seen.add(qi);q.push([sec,lv,qi,qr,[ok,...wr].map(String),hi,hr,ei,er,oru])}; // random draws can repeat
const times=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const num=(ok,c,min=0)=>wrongs(ok,[...c,ok+1,ok-1,ok+2,ok-2,ok+3,ok*2].filter(x=>x>=min));
const f2=x=>String(+x.toFixed(2));
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

// ---- CPU scheduling simulators. P = [{n, a, b}], return {fin, gantt:[[name,start,end]]}
function fcfs(P){let t=0;const g=[],fin={};P.slice().sort((x,y)=>x.a-y.a||x.i-y.i).forEach(p=>{t=Math.max(t,p.a);g.push([p.n,t,t+p.b]);t+=p.b;fin[p.n]=t});return{fin,g}}
function sjf(P){let t=0;const g=[],fin={},left=P.slice();while(left.length){const av=left.filter(p=>p.a<=t);if(!av.length){t=Math.min(...left.map(p=>p.a));continue}
 const p=av.sort((x,y)=>x.b-y.b||x.a-y.a||x.i-y.i)[0];g.push([p.n,t,t+p.b]);t+=p.b;fin[p.n]=t;left.splice(left.indexOf(p),1)}return{fin,g}}
function srtf(P){const rem={},fin={},g=[];P.forEach(p=>rem[p.n]=p.b);let t=0,cur=null;
 while(Object.keys(fin).length<P.length){const av=P.filter(p=>p.a<=t&&!(p.n in fin));if(!av.length){t++;cur=null;continue}
  const m=Math.min(...av.map(p=>rem[p.n])),cand=av.filter(p=>rem[p.n]===m);const p=cand.find(x=>x.n===cur)||cand.sort((x,y)=>x.a-y.a||x.i-y.i)[0];
  if(g.length&&g[g.length-1][0]===p.n&&g[g.length-1][2]===t)g[g.length-1][2]++;else g.push([p.n,t,t+1]);
  rem[p.n]--;t++;cur=p.n;if(rem[p.n]===0){fin[p.n]=t;cur=null}}return{fin,g}}
function rr(P,qt){const rem={},fin={},g=[],Q=[];P.forEach(p=>rem[p.n]=p.b);const order=P.slice().sort((x,y)=>x.a-y.a||x.i-y.i);let k=0,t=0;
 const arrive=upTo=>{while(k<order.length&&order[k].a<=upTo)Q.push(order[k++])};arrive(0);
 while(Object.keys(fin).length<P.length){if(!Q.length){t=order[k].a;arrive(t);continue}const p=Q.shift(),run=Math.min(qt,rem[p.n]);g.push([p.n,t,t+run]);t+=run;rem[p.n]-=run;arrive(t);
  if(rem[p.n]===0)fin[p.n]=t;else Q.push(p)}return{fin,g}}
const ALG={FCFS:fcfs,SJF:sjf,SRTF:srtf,RR:rr};
const gantt=g=>g.map(([n,s,e])=>`${s}–${e} ${n}`).join(" | ");
const stats=(P,fin)=>P.map(p=>({n:p.n,ta:fin[p.n]-p.a,w:fin[p.n]-p.a-p.b}));
// self-check on the course example
{const P=[[0,8],[1,4],[2,9],[3,5]].map(([a,b],i)=>({n:"P"+(i+1),a,b,i})),avg=res=>stats(P,res.fin).reduce((s,x)=>s+x.w,0)/4;
 console.assert(avg(fcfs(P))===8.75&&avg(sjf(P))===7.75&&avg(srtf(P))===6.5&&avg(rr(P,4))===11.75,"scheduling simulators disagree with the notes")}
times(74,t=>{const n=int(3,5),P=Array.from({length:n},(_,i)=>({n:"P"+(i+1),a:i===0?0:int(0,6),b:int(1,9),i}));const alg=["FCFS","SJF","SRTF","RR"][t%4],qt=pick([2,3,4]);
 const res=alg==="RR"?rr(P,qt):ALG[alg](P),S=stats(P,res.fin),avg=S.reduce((s,x)=>s+x.w,0)/n,ask=t%8<4?"avg":"one",tgt=pick(S);
 const others=Object.keys(ALG).filter(a=>a!==alg).map(a=>{const rs=a==="RR"?rr(P,qt):ALG[a](P),s2=stats(P,rs.fin);return ask==="avg"?s2.reduce((s,x)=>s+x.w,0)/n:s2.find(x=>x.n===tgt.n).w});
 const ok=ask==="avg"?avg:tgt.w,name=alg==="RR"?`Round Robin (quanto ${qt})`:alg;
 const tbl=["|Processo|Arrivo|Burst|",...P.map(p=>`|${p.n}|${p.a}|${p.b}|`)].join("\n"),tblR=["|Процесс|Прибытие|Burst (нужно CPU)|",...P.map(p=>`|${p.n}|${p.a}|${p.b}|`)].join("\n");
 const ruleI={FCFS:"FCFS: esegue in ordine di arrivo senza interrompere.",SJF:"SJF: tra i processi arrivati sceglie il burst più breve (non preemptive).",SRTF:"SRTF: a ogni istante esegue chi ha meno tempo residuo (preemptive).",RR:`Round Robin (quanto ${qt}): a turno ogni processo usa la CPU al massimo per ${qt} unità.`}[alg];
 const ruleR={FCFS:"FCFS: процессы идут строго в порядке прихода, без прерывания.",SJF:"SJF: из уже пришедших берём с самым коротким burst (без прерывания).",SRTF:"SRTF: в каждый момент работает процесс с наименьшим остатком (с прерыванием).",RR:`Round Robin (квант ${qt}): процессы по очереди получают CPU максимум на ${qt}.`}[alg];
 const exI=`${ruleI}\nGantt: ${gantt(res.g)}.\nAttesa = fine − arrivo − burst:\n${S.map(x=>`${x.n}: turnaround ${x.ta}, attesa ${x.w}`).join("; ")}.${ask==="avg"?`\nMedia attese = (${S.map(x=>x.w).join(" + ")}) / ${n} = ${f2(avg)}.`:""}`;
 const exR=`${ruleR}\nГант: ${gantt(res.g)}.\nОжидание = конец − прибытие − burst:\n${S.map(x=>`${x.n}: turnaround ${x.ta}, ожидание ${x.w}`).join("; ")}.${ask==="avg"?`\nСреднее ожидание = (${S.map(x=>x.w).join(" + ")}) / ${n} = ${f2(avg)}.`:""}`;
 add(3,alg==="FCFS"?1:alg==="SJF"?2:3,`Processi (arrivo = quando arriva, burst = quanto tempo di CPU gli serve):\n${tbl}\nAlgoritmo di scheduling: ${name}. ${ask==="avg"?"Tempo di attesa medio?":`Tempo di attesa di ${tgt.n}?`}\n(attesa = fine − arrivo − burst)`,`Процессы (прибытие — когда пришёл, burst — сколько времени CPU ему нужно):\n${tblR}\nАлгоритм планирования: ${name}. ${ask==="avg"?"Среднее время ожидания?":`Время ожидания ${tgt.n}?`}\n(ожидание = конец − прибытие − burst)`,f2(ok),
  wrongs(f2(ok),others.map(f2).concat([f2(ok+1),f2(ok+0.5),f2(Math.max(0,ok-1)),f2(ok+2),f2(ok+1.5),f2(ok+3),f2(ask==="avg"?S.reduce((s,x)=>s+x.ta,0)/n:tgt.ta)])),
  `Disegna il Gantt; attesa = fine − arrivo − burst.`,`Нарисуй Ганта; ожидание = конец − прибытие − burst.`,exI,exR)});

// ---- page replacement
function pages(ref,F,alg){const fr=[],rows=[];let faults=0,ptr=0;const lastUse={},loadT={};
 ref.forEach((pg,t)=>{let fault=false,out=null;if(!fr.includes(pg)){fault=true;faults++;
   if(fr.length<F)fr.push(pg);else{let vi;
    if(alg==="FIFO")vi=fr.reduce((a,b)=>loadT[a]<=loadT[b]?a:b);
    else if(alg==="LRU")vi=fr.reduce((a,b)=>lastUse[a]<=lastUse[b]?a:b);
    else{const nxt=x=>{const k=ref.indexOf(x,t+1);return k<0?1e9:k};vi=fr.reduce((a,b)=>nxt(a)>=nxt(b)?a:b)}
    out=vi;fr[fr.indexOf(vi)]=pg}loadT[pg]=t}
  lastUse[pg]=t;rows.push([pg,fr.slice(),fault,out])});return{faults,rows}}
times(48,t=>{const F=pick([3,3,4]),ref=Array.from({length:int(8,12)},()=>int(0,6)),alg=["FIFO","LRU","OPT"][t%3],{faults,rows}=pages(ref,F,alg);
 const other=["FIFO","LRU","OPT"].filter(a=>a!==alg).map(a=>pages(ref,F,a).faults);
 const tr=rows.map(([pg,fr,f,o])=>`${pg}: [${fr.join(" ")}] ${f?(o!==null?`fault, esce ${o}`:"fault"):"hit"}`).join("\n"),trR=rows.map(([pg,fr,f,o])=>`${pg}: [${fr.join(" ")}] ${f?(o!==null?`промах, уходит ${o}`:"промах"):"попадание"}`).join("\n");
 add(6,alg==="FIFO"?1:alg==="LRU"?2:3,`${F} frame, riferimenti ${ref.join(", ")}. Quanti page fault con ${alg}?`,`${F} кадра, обращения ${ref.join(", ")}. Сколько page fault при ${alg}?`,faults,num(faults,other.filter(x=>x!==faults).concat([new Set(ref).size,ref.length]),1),
  alg==="FIFO"?`Esce la pagina caricata per prima.`:alg==="LRU"?`Esce la pagina non usata da più tempo.`:`Esce la pagina che servirà più tardi (o mai).`,
  alg==="FIFO"?`Уходит загруженная раньше всех.`:alg==="LRU"?`Уходит дольше всех не использовавшаяся.`:`Уходит та, что понадобится позже всех (или никогда).`,
  `${tr}\nTotale page fault: ${faults}.`,`${trR}\nВсего промахов: ${faults}.`)});

// ---- banker
const V=a=>`(${a.join(", ")})`,le=(a,b)=>a.every((x,i)=>x<=b[i]),sum=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]);
function bankerState(){const m=int(2,3),n=int(3,4);const alloc=Array.from({length:n},()=>Array.from({length:m},()=>int(0,3))),need=Array.from({length:n},()=>Array.from({length:m},()=>int(0,4))),avail=Array.from({length:m},()=>int(0,4));
 return{m,n,alloc,need,max:alloc.map((a,i)=>sum(a,need[i])),avail}}
function safeSeq(S){let work=S.avail.slice();const done=[],steps=[];let progress=true;while(done.length<S.n&&progress){progress=false;for(let i=0;i<S.n;i++)if(!done.includes(i)&&le(S.need[i],work)){steps.push(`P${i}: Need ${V(S.need[i])} ≤ Work ${V(work)} → Work = ${V(sum(work,S.alloc[i]))}`);work=sum(work,S.alloc[i]);done.push(i);progress=true}}
 return{safe:done.length===S.n,seq:done,steps,work}}
const validSeq=(S,seq)=>{let w=S.avail.slice();for(const i of seq){if(!le(S.need[i],w))return false;w=sum(w,S.alloc[i])}return true};
times(20,t=>{let S,res;for(let k=0;k<50;k++){S=bankerState();res=safeSeq(S);if(res.safe===(t%3!==0))break}
 // shown as a table: what each process holds (Allocation) and may need at most (Max)
 const tbl="\n"+["|Processo|Allocation (ha già)|Max (può chiedere in tutto)|",...S.alloc.map((a,i)=>`|P${i}|${V(a)}|${V(S.max[i])}|`)].join("\n")+"\n";
 if(res.safe){const ok=res.seq.map(i=>"P"+i).join(", ");const bad=[];for(let k=0;k<60&&bad.length<3;k++){const p=sh([...Array(S.n).keys()]);if(!validSeq(S,p)){const s=p.map(i=>"P"+i).join(", ");if(!bad.includes(s))bad.push(s)}}
  if(bad.length<2)return;while(bad.length<3)bad.push("Lo stato non è sicuro");
  add(5,3,`Algoritmo del banchiere.${tbl}Available (libere ora) = ${V(S.avail)}. Quale è una sequenza sicura?`,`Алгоритм банкира.${tbl}Available (свободно сейчас) = ${V(S.avail)}. Какая последовательность безопасна?`,ok,bad,
   `Need = Max − Alloc; scegli chi ha Need ≤ Work, poi Work += Alloc.`,`Need = Max − Alloc; выбирай, у кого Need ≤ Work, затем Work += Alloc.`,
   `Need: ${S.need.map((x,i)=>`P${i} ${V(x)}`).join(", ")}.\nWork = ${V(S.avail)}.\n${res.steps.join("\n")}\nTutti finiscono → stato sicuro, sequenza ${ok}. (Le altre opzioni a un certo punto hanno Need > Work.)`,
   `Need: ${S.need.map((x,i)=>`P${i} ${V(x)}`).join(", ")}.\nWork = ${V(S.avail)}.\n${res.steps.join("\n")}\nВсе завершаются → безопасно, последовательность ${ok}. (В остальных вариантах в какой-то момент Need > Work.)`,
   [ok,...bad.map(s=>s.replace("Lo stato non è sicuro","Состояние небезопасно"))])}
 else add(5,3,`Algoritmo del banchiere.${tbl}Available (libere ora) = ${V(S.avail)}. Lo stato è sicuro?`,`Алгоритм банкира.${tbl}Available (свободно сейчас) = ${V(S.avail)}. Состояние безопасно?`,"No, non è sicuro",["Sì, è sicuro","Sì, con qualsiasi ordine","È in deadlock certamente"],
  `Prova a far finire i processi uno alla volta.`,`Попробуй завершать процессы по одному.`,
  `Need: ${S.need.map((x,i)=>`P${i} ${V(x)}`).join(", ")}.\nWork = ${V(S.avail)}.\n${res.steps.join("\n")||"Nessun processo ha Need ≤ Work."}\nRestano ${[...Array(S.n).keys()].filter(i=>!res.seq.includes(i)).map(i=>"P"+i).join(", ")} con Need > Work ${V(res.work)} → non sicuro (non per forza deadlock).`,
  `Need: ${S.need.map((x,i)=>`P${i} ${V(x)}`).join(", ")}.\nWork = ${V(S.avail)}.\n${res.steps.join("\n")||"Ни у кого Need ≤ Work."}\nОстаются ${[...Array(S.n).keys()].filter(i=>!res.seq.includes(i)).map(i=>"P"+i).join(", ")} с Need > Work ${V(res.work)} → небезопасно (не обязательно deadlock).`,
  ["Нет, небезопасно","Да, безопасно","Да, в любом порядке","Точно deadlock"])});
times(12,()=>{const S=bankerState(),i=int(0,S.n-1),ok=V(S.need[i]);
 add(5,1,`Banchiere: P${i} ha Allocation ${V(S.alloc[i])} e Max ${V(S.max[i])}. Need di P${i}?`,`Банкир: у P${i} Allocation ${V(S.alloc[i])} и Max ${V(S.max[i])}. Need у P${i}?`,ok,wrongs(ok,[V(sum(S.alloc[i],S.max[i])),V(S.alloc[i]),V(S.max[i]),V(sub(S.alloc[i],S.need[i]).map(Math.abs)),V(S.need[i].map(x=>x+1)),V(S.need[i].slice().reverse().map(x=>x+2))]),
  `Need = Max − Allocation (quanto serve ancora a ciascun processo).`,`Need = Max − Allocation (сколько ещё нужно процессу, чтобы закончить).`,
  `Si sottrae componente per componente: Need = Max − Allocation = ${V(S.max[i])} − ${V(S.alloc[i])} = ${ok}.`,
  `Вычитаем покомпонентно: Need = Max (всего нужно) − Allocation (уже выдано) = ${V(S.max[i])} − ${V(S.alloc[i])} = ${ok}.`)});
times(8,()=>{const S=bankerState(),tot=S.alloc.reduce((a,b)=>sum(a,b)),total=sum(tot,S.avail),ok=V(S.avail);
 add(5,1,`Risorse totali ${V(total)}. Allocation: ${S.alloc.map((a,i)=>`P${i} ${V(a)}`).join(", ")}. Available?`,`Всего ресурсов ${V(total)}. Allocation: ${S.alloc.map((a,i)=>`P${i} ${V(a)}`).join(", ")}. Available?`,ok,wrongs(ok,[V(tot),V(total),V(sum(S.avail,[1,0,0].slice(0,S.m))),V(sub(total,S.alloc[0])),V(S.avail.map(x=>x+1)),V(S.avail.map(x=>x+2))]),
  `Totale − somma delle allocazioni.`,`Всего − сумма выделенного.`,`Assegnato in tutto: ${V(tot)}. Available = ${V(total)} − ${V(tot)} = ${ok}.`,`Выдано всего: ${V(tot)}. Available = ${V(total)} − ${V(tot)} = ${ok}.`)});

// ---- disk scheduling
function disk(start,req,alg){let pos=start,path=[start],tot=0;const left=req.slice();
 if(alg==="FCFS")left.forEach(x=>{tot+=Math.abs(x-pos);pos=x;path.push(x)});
 else if(alg==="SSTF")while(left.length){const k=left.reduce((b,x,i)=>Math.abs(x-pos)<Math.abs(left[b]-pos)?i:b,0);tot+=Math.abs(left[k]-pos);pos=left[k];path.push(pos);left.splice(k,1)}
 else{const up=left.filter(x=>x>=pos).sort((a,b)=>a-b),down=left.filter(x=>x<pos).sort((a,b)=>b-a);[...up,...down].forEach(x=>{tot+=Math.abs(x-pos);pos=x;path.push(x)})} // LOOK, direction up
 return{tot,path}}
times(30,t=>{const start=int(20,120),req=Array.from({length:int(5,8)},()=>int(0,199)),alg=["FCFS","SSTF","LOOK"][t%3],{tot,path}=disk(start,req,alg);
 const other=["FCFS","SSTF","LOOK"].filter(a=>a!==alg).map(a=>disk(start,req,a).tot);
 add(7,alg==="FCFS"?1:alg==="SSTF"?2:3,`Testina sul cilindro ${start}${alg==="LOOK"?" (in salita)":""}; richieste ${req.join(", ")}. Spostamento totale con ${alg}?`,`Головка на цилиндре ${start}${alg==="LOOK"?" (движется вверх)":""}; запросы ${req.join(", ")}. Суммарное перемещение при ${alg}?`,tot,
  num(tot,other.filter(x=>x!==tot).concat([Math.max(...req)-Math.min(...req),tot+start]),1),
  alg==="FCFS"?`In ordine di arrivo.`:alg==="SSTF"?`Sempre la richiesta più vicina.`:`Sali fino all'ultima richiesta in alto, poi scendi.`,
  alg==="FCFS"?`По порядку.`:alg==="SSTF"?`Всегда ближайший запрос.`:`Вверх до последнего запроса, потом вниз.`,
  `Percorso: ${path.join(" → ")}.\nSomma dei salti: ${path.slice(1).map((x,k)=>Math.abs(x-path[k])).join(" + ")} = ${tot}.`,`Путь: ${path.join(" → ")}.\nСумма переходов: ${path.slice(1).map((x,k)=>Math.abs(x-path[k])).join(" + ")} = ${tot}.`)});

// ---- paging address translation
const hx=(x,d)=>x.toString(16).toUpperCase().padStart(d,"0");
times(14,()=>{const pg=int(0,9),off=int(0,4095),frames=sh([...Array(16).keys()]).slice(0,10),f=frames[pg],la=pg*4096+off,pa=f*4096+off,ok="0x"+hx(pa,4);
 add(6,2,`Pagine da 4 KB. Tabella: ${frames.map((x,i)=>`${i}→${x}`).join(", ")}. Indirizzo logico 0x${hx(la,4)}: indirizzo fisico?`,`Страницы по 4 КБ. Таблица: ${frames.map((x,i)=>`${i}→${x}`).join(", ")}. Логический адрес 0x${hx(la,4)}: физический адрес?`,ok,
  wrongs(ok,["0x"+hx(la,4),"0x"+hx(pg*4096+(off^0xF),4),"0x"+hx(f*256+(off&255),4),"0x"+hx(((frames[(pg+1)%10])*4096+off),4)]),
  `Offset = ultime 3 cifre esadecimali; cambia solo il numero di pagina.`,`Смещение — последние 3 шестнадцатеричные цифры; меняется только номер страницы.`,
  `4 KB = 2¹² → offset 12 bit = 3 cifre esadecimali. 0x${hx(la,4)} → pagina ${pg}, offset ${hx(off,3)}. Pagina ${pg} → frame ${f} (= ${hx(f,1)}). Fisico: 0x${hx(f,1)}${hx(off,3)}.`,
  `4 КБ = 2¹² → смещение 12 бит = 3 шестнадцатеричные цифры. 0x${hx(la,4)} → страница ${pg}, смещение ${hx(off,3)}. Страница ${pg} → кадр ${f} (= ${hx(f,1)}). Физический: 0x${hx(f,1)}${hx(off,3)}.`)});
// ---- TLB effective access time
times(10,()=>{const tlb=pick([5,10,20]),mem=pick([50,80,100,120]),h=pick([0.8,0.9,0.95,0.98]),ok=h*(tlb+mem)+(1-h)*(tlb+2*mem);
 add(6,2,`TLB ${tlb} ns, memoria ${mem} ns, hit ratio ${h*100}%. Tempo medio di accesso?`,`TLB ${tlb} нс, память ${mem} нс, доля попаданий ${h*100}%. Среднее время доступа?`,f2(ok)+" ns",
  wrongs(f2(ok)+" ns",[f2(h*mem+(1-h)*2*mem),f2(tlb+mem),f2(h*(tlb+mem)+(1-h)*(tlb+mem)),f2(ok+tlb),f2(2*mem)].map(x=>x+" ns")),
  `Hit: TLB + mem; miss: TLB + 2·mem.`,`Hit: TLB + mem; miss: TLB + 2·mem.`,
  `Hit: ${tlb} + ${mem} = ${tlb+mem}. Miss: ${tlb} + ${mem} (tabella) + ${mem} = ${tlb+2*mem}.\n${h}·${tlb+mem} + ${f2(1-h)}·${tlb+2*mem} = ${f2(ok)} ns.`,`Hit: ${tlb} + ${mem} = ${tlb+mem}. Miss: ${tlb} + ${mem} (таблица) + ${mem} = ${tlb+2*mem}.\n${h}·${tlb+mem} + ${f2(1-h)}·${tlb+2*mem} = ${f2(ok)} нс.`)});
// ---- fork
[1,2,3,4,5].forEach(n=>add(9,n<3?1:2,`Un programma esegue ${n} volte fork() di seguito (senza if) e poi printf("ciao"). Quante volte si stampa «ciao»?`,`Программа вызывает fork() ${n} раз подряд (без if) и потом printf("ciao"). Сколько раз напечатается «ciao»?`,2**n,num(2**n,[n,n+1,2*n,2**n-1],1),
 `Ogni fork raddoppia i processi.`,`Каждый fork удваивает процессы.`,`Dopo ogni fork il numero di processi raddoppia: 1 → ${Array.from({length:n},(_,k)=>2**(k+1)).join(" → ")}. Ognuno esegue printf: ${2**n} stampe.`,`После каждого fork процессов вдвое больше: 1 → ${Array.from({length:n},(_,k)=>2**(k+1)).join(" → ")}. Каждый выполняет printf: ${2**n} строк.`));
[[5,10,-2],[3,4,7],[10,1,1]].forEach(([x,a,b])=>add(9,2,`int x = ${x}; pid = fork(); se figlio: x += ${a}; printf(x); se padre: wait(NULL); x ${b<0?"−=":"+="} ${Math.abs(b)}; printf(x). Cosa stampano figlio e padre?`,`int x = ${x}; pid = fork(); сын: x += ${a}; printf(x); отец: wait(NULL); x ${b<0?"−=":"+="} ${Math.abs(b)}; printf(x). Что напечатают сын и отец?`,
 `figlio ${x+a}, padre ${x+b}`,[`figlio ${x+a}, padre ${x+a+b}`,`figlio ${x+a+b}, padre ${x+b}`,`figlio ${x}, padre ${x}`],`Il figlio ha una copia delle variabili.`,`У сына копия переменных.`,
 `Dopo fork ognuno ha la sua x = ${x}. Figlio: ${x} + ${a} = ${x+a}. Padre (la modifica del figlio non lo tocca): ${x} ${b<0?"−":"+"} ${Math.abs(b)} = ${x+b}.`,`После fork у каждого своя x = ${x}. Сын: ${x} + ${a} = ${x+a}. Отец (изменение сына его не касается): ${x} ${b<0?"−":"+"} ${Math.abs(b)} = ${x+b}.`,
 [`сын ${x+a}, отец ${x+b}`,`сын ${x+a}, отец ${x+a+b}`,`сын ${x+a+b}, отец ${x+b}`,`сын ${x}, отец ${x}`]));
// ---- i-node size
[[4,4],[1,4],[2,4],[8,8],[4,8],[1,2]].forEach(([kb,ptr],t)=>{const per=kb*1024/ptr,kind=["indiretto singolo","dirette (12)","doppio indiretto"][t%3];
 const val=kind.startsWith("dirette")?12*kb:kind.startsWith("indiretto")?per*kb:per*per*kb;const fmt=v=>v>=1024*1024?`${v/1024/1024} GB`:v>=1024?`${v/1024} MB`:`${v} KB`,ok=fmt(val);
 add(9,3,`i-node: blocchi da ${kb} KB, puntatori da ${ptr} byte. Quanti dati raggiungono i puntatori ${kind}?`,`i-node: блоки по ${kb} КБ, указатели по ${ptr} байт. Сколько данных адресуют ${kind==="dirette (12)"?"прямые указатели (12)":kind==="indiretto singolo"?"одинарный косвенный":"двойной косвенный"}?`,ok,
  wrongs(ok,[fmt(12*kb),fmt(per*kb),fmt(per*per*kb),fmt(per),fmt(val*2)]),`Puntatori per blocco = blocco / puntatore.`,`Указателей в блоке = блок / указатель.`,
  `Un blocco contiene ${kb*1024}/${ptr} = ${per} puntatori. Diretti: 12 × ${kb} KB; indiretto: ${per} × ${kb} KB; doppio: ${per} × ${per} × ${kb} KB. Risposta: ${ok}.`,`В блоке ${kb*1024}/${ptr} = ${per} указателей. Прямые: 12 × ${kb} КБ; косвенный: ${per} × ${kb} КБ; двойной: ${per} × ${per} × ${kb} КБ. Ответ: ${ok}.`)});
// ---- semaphore trace
times(12,()=>{const S0=int(0,2);let s=S0,blocked=[];const ops=[],st=[];for(let k=0;k<int(4,7);k++){const p="P"+int(1,4),op=r()<.6?"wait":"signal";ops.push(`${p}: ${op}`);
  if(op==="wait"){s--;if(s<0){blocked.push(p);st.push([`${p} wait → S = ${s} < 0: ${p} si blocca`,`${p} wait → S = ${s} < 0: ${p} блокируется`])}else st.push([`${p} wait → S = ${s}`,`${p} wait → S = ${s}`])}
  else{s++;if(blocked.length){const w=blocked.shift();st.push([`${p} signal → S = ${s}, sveglia ${w}`,`${p} signal → S = ${s}, будит ${w}`])}else st.push([`${p} signal → S = ${s}`,`${p} signal → S = ${s}`])}}
 const ok=`S = ${s}, bloccati: ${blocked.length}`;
 add(4,2,`Semaforo S = ${S0}. Operazioni: ${ops.join("; ")}. Valore finale di S e processi bloccati?`,`Семафор S = ${S0}. Операции: ${ops.join("; ")}. Итоговое S и число заблокированных?`,ok,
  wrongs(ok,[`S = ${s+1}, bloccati: ${blocked.length}`,`S = ${Math.max(0,s)}, bloccati: ${Math.max(0,-s)}`,`S = ${s}, bloccati: ${blocked.length+1}`,`S = ${S0}, bloccati: 0`,`S = ${s-1}, bloccati: ${blocked.length+1}`]),
  `wait: −1 e blocco se < 0; signal: +1 e sveglia uno.`,`wait: −1 и блок при < 0; signal: +1 и будит одного.`,
  `${st.map(x=>x[0]).join("\n")}\nFine: S = ${s}; bloccati ${blocked.length}${blocked.length?` (${blocked.join(", ")})`:""}. Con S negativo, |S| = numero di processi in attesa.`,
  `${st.map(x=>x[1]).join("\n")}\nИтог: S = ${s}; заблокировано ${blocked.length}${blocked.length?` (${blocked.join(", ")})`:""}. При отрицательном S |S| = числу ждущих.`,
  [ok.replace("bloccati","заблокировано"),...wrongs(ok,[`S = ${s+1}, bloccati: ${blocked.length}`,`S = ${Math.max(0,s)}, bloccati: ${Math.max(0,-s)}`,`S = ${s}, bloccati: ${blocked.length+1}`,`S = ${S0}, bloccati: 0`,`S = ${s-1}, bloccati: ${blocked.length+1}`]).map(x=>x.replace("bloccati","заблокировано"))])});

QUIZ.add({id:"so",q});
})();
