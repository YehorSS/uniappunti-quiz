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

// ---- Real exam additions (UNICAM SO prove 2018–2025)
// 1) FAT chain byte -> physical block lookup (Esame 20/02/2024)
times(10,()=>{
 const bk=pick([1,2,3,4]),bs=bk*1024;
 const chain=distinct(5,1,15);
 const fat={};
 for(let i=0;i<chain.length-1;i++)fat[chain[i]]=chain[i+1];
 fat[chain[chain.length-1]]="EOF";
 // Add 2 decoy entries
 for(let d=0;d<2;d++){const k=int(1,15);if(!(k in fat))fat[k]=int(1,15);}
 const logIdx=int(1,chain.length-1),off=int(50,bs-50),bytePos=logIdx*bs+off,ok=chain[logIdx];
 const rows=Object.keys(fat).map(Number).sort((a,b)=>a-b).map(k=>`${k}→${fat[k]}`).join(", ");
 const wrongBlk=wrongs(ok,[chain[Math.max(0,logIdx-1)],chain[Math.min(chain.length-1,logIdx+1)],chain[0],Math.floor(bytePos/1024),logIdx,ok+1,ok+2].filter(x=>x!==undefined&&x!=="EOF"));
 add(8,3,`File system FAT con blocchi da ${bk} KB (${bs} byte). Frammento FAT: {${rows}}. Il file inizia al blocco ${chain[0]}. In quale blocco fisico si trova il byte ${bytePos}?`,
  `Файловая система FAT, блоки по ${bk} КБ (${bs} байт). Фрагмент FAT: {${rows}}. Файл начинается с блока ${chain[0]}. В каком физическом блоке находится байт ${bytePos}?`,
  ok,wrongBlk,
  `Dividi ${bytePos} / ${bs} per trovare il blocco logico, poi segui la catena FAT da ${chain[0]}.`,
  `Подели ${bytePos} / ${bs}, чтобы получить логический блок, затем пройди по цепочке FAT от ${chain[0]}.`,
  `1) Blocco logico = ⌊${bytePos} / ${bs}⌋ = ${logIdx} (offset ${off} byte).\n2) Catena FAT partendo da ${chain[0]}: ${chain.slice(0,logIdx+1).join(" → ")}.\n3) Il blocco logico ${logIdx} corrisponde al blocco fisico ${ok}.`,
  `1) Логический блок = ⌊${bytePos} / ${bs}⌋ = ${logIdx} (смещение ${off} байт).\n2) Цепочка FAT от ${chain[0]}: ${chain.slice(0,logIdx+1).join(" → ")}.\n3) Логический блок ${logIdx} находится в физическом блоке ${ok}.`);
});

// 2) Contiguous vs Linked disk accesses (Esame 15/07/2024)
times(8,(t)=>{
 const last=int(1,5),next=last+int(2,6),isContig=t%2===0;
 const ok=isContig?1:(next-last);
 add(8,2,`Un file ha record di 512 B su blocchi da 512 B (info già in RAM). Ultimo record letto: ${last}. Prossimo da scrivere: ${next}. Quanti accessi a disco con allocazione ${isContig?"contigua":"concatenata"}?`,
  `Файл состоит из записей по 512 Б на блоках по 512 Б (метаданные в RAM). Последняя прочитанная запись: ${last}. Следующая для записи: ${next}. Сколько обращений к диску при ${isContig?"смежном (contigua)":"связном (concatenata)"} размещении?`,
  ok,num(ok,[1,next-last,next-last+1,next,next-last-1],1),
  isContig?`Allocazione contigua: indirizzo calcolato direttamente in RAM.`:`Allocazione concatenata: devi seguire i puntatori blocco per blocco.`,
  isContig?`Смежное размещение: адрес вычисляется напрямую в RAM.`:`Связное размещение: нужно идти по указателям блок за блоком.`,
  isContig?`Con allocazione contigua il blocco del record ${next} si calcola direttamente (base + offset): basta 1 solo accesso a disco per scriverlo.`:`Con allocazione concatenata bisogna leggere i blocchi intermedi (${last+1}…${next-1}) per seguire i puntatori e poi scrivere il blocco ${next}: ${next-last} accessi totali.`,
  isContig?`При смежном размещении номер блока для записи ${next} вычисляется напрямую (base + offset): нужно всего 1 обращение к диску для записи.`:`При связном размещении нужно пройти промежуточные блоки (${last+1}…${next-1}) по указателям и записать блок ${next}: всего ${next-last} обращений.`);
});

// 3) Variable partition allocation: First Fit, Best Fit, Worst Fit (Esame 24/02/2025)
times(9,(t)=>{
 const holes=[10,4,20,18,7,9,12,15].map(x=>x+(t%3)*2);
 const req=[int(5,11),int(6,13)];
 const alg=["First Fit","Best Fit","Worst Fit"][t%3];
 const h=holes.slice(),chosen=[];
 for(const rq of req){
  let idx=-1;
  if(alg==="First Fit")idx=h.findIndex(v=>v>=rq);
  else if(alg==="Best Fit"){let best=1e9;h.forEach((v,i)=>{if(v>=rq&&v<best){best=v;idx=i}})}
  else{let worst=-1;h.forEach((v,i)=>{if(v>=rq&&v>worst){worst=v;idx=i}})}
  chosen.push(h[idx]);h[idx]-=rq;
 }
 const ok=`${chosen[0]} KB, ${chosen[1]} KB`;
 const sim=name=>{const hh=holes.slice(),c=[];for(const rq of req){let idx=-1;if(name==="First Fit")idx=hh.findIndex(v=>v>=rq);else if(name==="Best Fit"){let b=1e9;hh.forEach((v,i)=>{if(v>=rq&&v<b){b=v;idx=i}})}else{let w=-1;hh.forEach((v,i)=>{if(v>=rq&&v>w){w=v;idx=i}})}c.push(hh[idx]);hh[idx]-=rq}return `${c[0]} KB, ${c[1]} KB`};
 add(6,2,`Buchi di memoria liberi (in ordine): ${holes.join(" KB, ")} KB. Richieste in sequenza: ${req[0]} KB e ${req[1]} KB. Quali buchi iniziali sceglie ${alg}?`,
  `Свободные «дыры» памяти (по порядку): ${holes.join(" КБ, ")} КБ. Последовательные запросы: ${req[0]} КБ и ${req[1]} КБ. Какие исходные блоки выберет ${alg}?`,
  ok,wrongs(ok,[sim("First Fit"),sim("Best Fit"),sim("Worst Fit"),`${holes[0]} KB, ${holes[1]} KB`,`${Math.max(...holes)} KB, ${Math.min(...holes)} KB`]),
  alg==="First Fit"?`Primo buco grande abbastanza.`:alg==="Best Fit"?`Il buco più piccolo che contiene la richiesta.`:`Il buco più grande disponibile.`,
  alg==="First Fit"?`Первый подходящий по размеру блок.`:alg==="Best Fit"?`Самый маленький подходящий блок.`:`Самый большой доступный блок.`,
  `1) Per ${req[0]} KB con ${alg} → scelto buco da ${chosen[0]} KB (resta ${chosen[0]-req[0]} KB).\n2) Per ${req[1]} KB con ${alg} → scelto buco da ${chosen[1]} KB.`,
  `1) Для ${req[0]} КБ по ${alg} → выбран блок ${chosen[0]} КБ (остаток ${chosen[0]-req[0]} КБ).\n2) Для ${req[1]} КБ по ${alg} → выбран блок ${chosen[1]} КБ.`);
});

// 4) Page Table & Logical Address Space sizing (Esami 18/06/2024, 11/02/2025, 18/12/2025)
[[256,16,128],[512,16,256],[256,18,128],[128,16,64],[512,18,128],[1024,20,512]].forEach(([entries,paBits,frames])=>{
 const fBits=Math.log2(frames),offBits=paBits-fBits,pageSize=2**offBits,las=entries*pageSize;
 const fmt=v=>v>=1024*1024?`${v/1024/1024} MB`:`${v/1024} KB`;
 const ok=fmt(las);
 add(6,3,`Tabella delle pagine con max ${entries} entry. Indirizzo fisico: ${paBits} bit. La RAM ha ${frames} frame. Dimensione dello spazio di indirizzamento logico?`,
  `Таблица страниц: макс. ${entries} записей. Физический адрес: ${paBits} бит. В RAM ${frames} кадров. Размер логического адресного пространства?`,
  ok,wrongs(ok,[fmt(las/2),fmt(las*2),fmt(2**paBits),fmt(entries*256),fmt(frames*pageSize),fmt(las*4),fmt(las/4),fmt(entries*pageSize*2+pageSize*frames)]),
  `Bit offset = bit fisici − log₂(frame). Spazio logico = entry × dimensione pagina.`,
  `Биты смещения = физ. биты − log₂(кадры). Лог. пространство = записи × размер страницы.`,
  `1) Frame = ${frames} = 2^${fBits} → ${fBits} bit per il frame.\n2) Offset = ${paBits} − ${fBits} = ${offBits} bit → pagina da 2^${offBits} = ${pageSize} B.\n3) Spazio logico = ${entries} × ${pageSize} B = ${ok}.`,
  `1) Кадры = ${frames} = 2^${fBits} → ${fBits} бит на кадр.\n2) Смещение = ${paBits} − ${fBits} = ${offBits} бит → страница 2^${offBits} = ${pageSize} Б.\n3) Лог. пространство = ${entries} × ${pageSize} Б = ${ok}.`);
});

// 5) Banker's minimum x in Available for safe state (Esami 20/02/2024, 24/02/2025)
times(8,()=>{
 const alloc=[[0,0,0],[0,int(1,2),1],[0,int(2,3),0]];
 const max=[[int(2,3),int(2,3),int(1,2)],[1,int(3,4),2],[2,int(3,4),2]];
 const need=max.map((m,i)=>sub(m,alloc[i]));
 const aAvail=int(2,3),cAvail=int(1,2);
 let minX=null;
 for(let x=0;x<=6;x++){
  if(safeSeq({n:3,m:3,alloc,need,max,avail:[aAvail,x,cAvail]}).safe){minX=x;break}
 }
 if(minX===null)return;
 const tbl="\n"+["|P|Alloc|Max|Need|",...alloc.map((a,i)=>`|P${i}|${V(a)}|${V(max[i])}|${V(need[i])}|`)].join("\n")+"\n";
 add(5,3,`Banchiere: Available = (${aAvail}, x, ${cAvail}).${tbl}Qual è il minimo valore intero di x affinché lo stato sia sicuro?`,
  `Банкир: Available = (${aAvail}, x, ${cAvail}).${tbl}Каково минимальное целое x, чтобы состояние было безопасным?`,
  minX,num(minX,[Math.max(0,minX-1),minX+1,minX+2,minX+3],0),
  `Prova x = 0, 1, 2… finché almeno un processo ha Need ≤ Available e poi libera Alloc.`,
  `Перебери x = 0, 1, 2… пока хотя бы у одного процесса Need ≤ Available и затем освободи Alloc.`,
  `Con x = ${minX}, Available = (${aAvail}, ${minX}, ${cAvail}) permette di completare tutti i processi (Need ≤ Work a ogni passo). Con x < ${minX} nessuno può terminare in sicurezza.`,
  `При x = ${minX} вектор Available = (${aAvail}, ${minX}, ${cAvail}) позволяет безопасно завершить все процессы. При x < ${minX} безопасной последовательности нет.`);
});

// 6) Disk scheduling: C-LOOK and SCAN with explicit direction (Esami 18/06/2024, 11/02/2025, 18/12/2025)
function diskAdv(start,req,alg,dir,maxCyl=199){
 let pos=start,path=[start],tot=0;
 const up=req.filter(x=>x>=pos).sort((a,b)=>a-b);
 const down=req.filter(x=>x<pos).sort((a,b)=>b-a);
 const go=seq=>seq.forEach(x=>{tot+=Math.abs(x-pos);pos=x;path.push(x)});
 if(alg==="SCAN"){
  if(dir==="up"){go(up);if(down.length){if(pos!==maxCyl){tot+=maxCyl-pos;pos=maxCyl;path.push(maxCyl)}go(down)}}
  else{go(down);if(up.length){if(pos!==0){tot+=pos;pos=0;path.push(0)}go(up)}}
 }else{ // C-LOOK
  if(dir==="up"){go(up);if(down.length)go(down.slice().reverse())}
  else{go(down);if(up.length)go(up.slice().reverse())}
 }
 return{tot,path};
}
times(16,(t)=>{
 const start=int(60,120),req=distinct(6,5,190),alg=t%2===0?"SCAN":"C-LOOK",dir=t%4<2?"up":"down";
 const {tot,path}=diskAdv(start,req,alg,dir,199);
 const alt=diskAdv(start,req,alg==="SCAN"?"C-LOOK":"SCAN",dir,199).tot;
 const altDir=diskAdv(start,req,alg,dir==="up"?"down":"up",199).tot;
 const dirIt=dir==="up"?"crescente (es. 89→90)":"decrescente (es. 90→89)";
 const dirRu=dir==="up"?"вверх (напр. 89→90)":"вниз (напр. 90→89)";
 add(7,3,`Disco con cilindri 0–199. Testina su ${start}, direzione ${dirIt}. Richieste: ${req.join(", ")}. Spostamento totale con ${alg}?`,
  `Диск: цилиндры 0–199. Головка на ${start}, направление ${dirRu}. Запросы: ${req.join(", ")}. Суммарное перемещение при ${alg}?`,
  tot,num(tot,[alt,altDir,disk(start,req,"FCFS").tot,disk(start,req,"SSTF").tot],1),
  alg==="SCAN"?`SCAN arriva fino al bordo del disco (${dir==="up"?199:0}) prima di invertire.`:`C-LOOK serve fino all'ultima richiesta nella direzione e poi salta all'estremo opposto (senza toccare il bordo).`,
  alg==="SCAN"?`SCAN доходит до края диска (${dir==="up"?199:0}), затем разворачивается.`:`C-LOOK идёт до последнего запроса в направлении, затем прыгает к дальнему запросу с другой стороны (не трогая край).`,
  `Percorso ${alg}: ${path.join(" → ")}.\nSomma salti = ${tot}.`,
  `Путь ${alg}: ${path.join(" → ")}.\nСумма переходов = ${tot}.`);
});

// 7) Real exam theory: Process states, CPU/IO-bound, Sync, File System, Holt
const soExamTheory=[
 [1,2,"Che cosa si intende per processo CPU-bound rispetto a un processo I/O-bound?","Чем процесс CPU-bound отличается от I/O-bound?",
  ["CPU-bound usa molto calcolo e poco I/O; I/O-bound fa frequenti attese I/O","CPU-bound usa solo RAM; I/O-bound usa solo disco","CPU-bound non può essere interrotto","I/O-bound ha sempre priorità minima"],
  "Pensa a dove passa più tempo il processo.","Подумай, где процесс проводит больше времени.",
  "Un processo CPU-bound alterna lunghi burst di CPU a brevi operazioni I/O; un I/O-bound fa brevi burst di CPU e frequenti richieste I/O (come editor o browser).",
  "CPU-bound проводит много времени в вычислениях с короткими операциями I/O; I/O-bound делает короткие всплески CPU и часто ждёт I/O.",
  ["CPU-bound много считает и мало ждёт I/O; I/O-bound часто ждёт I/O","CPU-bound использует только RAM; I/O-bound только диск","CPU-bound нельзя прерывать","У I/O-bound всегда минимальный приоритет"]],
 [3,2,"Quali algoritmi di scheduling della CPU privilegiano i processi I/O-bound?","Какие алгоритмы планирования CPU благоволят процессам I/O-bound?",
  ["SJF/SRTF, Round Robin e code multilivello con feedback (MLFQ)","Solo FCFS","Solo scheduling batch senza preemption","Nessuno, sono tutti identici"],
  "Chi ha burst brevi viene servito prima.","Те, у кого короткий burst, обслуживаются раньше.",
  "I processi I/O-bound hanno CPU burst brevi: SJF/SRTF li sceglie subito, Round Robin evita che vengano bloccati da un CPU-bound e MLFQ li tiene nelle code ad alta priorità.",
  "У процессов I/O-bound короткие CPU burst: SJF/SRTF выбирает их первыми, Round Robin не даёт CPU-bound их «забить», а MLFQ держит в очередях высокого приоритета.",
  ["SJF/SRTF, Round Robin и MLFQ","Только FCFS","Только пакетное планирование без вытеснения","Никакие, все одинаковы"]],
 [2,2,"Nel diagramma degli stati di un processo, quale transizione avviene quando scade il quanto di tempo (time slice)?","На диаграмме состояний процесса какой переход происходит при истечении кванта времени?",
  ["Running → Ready","Running → Blocked","Ready → Blocked","Blocked → Running"],
  "Il processo è ancora pronto a lavorare, gli è solo finita la fascia CPU.","Процесс готов работать дальше, у него просто кончился квант CPU.",
  "Alla scadenza del quanto il processo passa da Running a Ready (preemption). Va in Blocked solo se aspetta I/O o un semaforo.",
  "При окончании кванта процесс переходит из Running в Ready (вытеснение). В Blocked он уходит только при ожидании I/O или семафора."],
 [2,2,"Quale transizione di stato di un processo NON è possibile?","Какой переход состояния процесса НЕВОЗМОЖЕН?",
  ["Blocked → Running","Running → Blocked","Blocked → Ready","Running → Ready"],
  "Un processo appena sbloccato deve prima mettersi in coda.","Только что разблокированный процесс сначала должен встать в очередь.",
  "Quando termina un'operazione di I/O, il processo passa da Blocked a Ready (in coda), mai direttamente a Running senza passare dallo scheduler.",
  "После завершения I/O процесс переходит из Blocked в Ready (в очередь), но никогда напрямую в Running мимо планировщика."],
 [4,3,"Un semaforo binario usato correttamente per una sezione critica garantisce…","Двоичный семафор при корректном использовании для критической секции гарантирует…",
  ["Mutua esclusione e progresso, ma non necessariamente attesa limitata (bounded waiting)","Solo attesa limitata","Assenza totale di deadlock in ogni programma","Che non serva mai il SO"],
  "Safety sì, fairness/starvation dipende dalla coda.","Mutual exclusion — да, отсутствие голодания зависит от очереди.",
  "Se la coda del semaforo non è FIFO garantisce mutua esclusione (safety), ma non necessariamente liveness/bounded waiting (un processo può subire starvation). Inoltre un uso errato può causare deadlock.",
  "Если очередь семафора не FIFO, гарантируется взаимное исключение (safety), но не ограниченное ожидание (возможен starvation). Также семафор НЕ предотвращает deadlock при неправильном порядке операций.",
  ["Взаимное исключение и прогресс, но не обязательно ограниченное ожидание","Только ограниченное ожидание","Полное отсутствие deadlock в любой программе","Что ОС не нужна"]],
 [4,3,"Perché l'uso dei semafori NON evita da solo il problema del deadlock?","Почему сами по себе семафоры НЕ спасают от deadlock?",
  ["Perché due processi possono acquisire due semafori in ordine opposto e bloccarsi a vicenda","Perché i semafori funzionano solo con un processo","Perché la P() non è atomica","Perché non esistono semafori binari"],
  "Pensa a P(A) then P(B) vs P(B) then P(A).","Представь P(A) затем P(B) против P(B) затем P(A).",
  "Se P1 fa P(S1) poi P(S2) e P2 fa P(S2) poi P(S1), entrambi si bloccano per sempre in attesa circolare: deadlock.",
  "Если P1 делает P(S1), потом P(S2), а P2 делает P(S2), потом P(S1), оба навсегда застревают в циклическом ожидании: deadlock.",
  ["Два процесса могут захватить два семафора в обратном порядке и заблокировать друг друга","Семафоры работают только с одним процессом","Операция P() не атомарна","Двоичных семафоров не существует"]],
 [4,2,"Nell'istruzione atomica TSL (Test-and-Set Lock), cosa fa enter_region(lock)?","В атомарной инструкции TSL (Test-and-Set Lock) что делает enter_region(lock)?",
  ["Imposta lock = 1 in modo atomico e cicla finché il vecchio valore era 1","Spegne il processore","Libera il semaforo con V()","Mette il processo in coda su disco"],
  "È busy waiting su un'istruzione indivisibile.","Это активное ожидание на неделимой инструкции.",
  "TSL legge il vecchio valore di lock e lo scrive a 1 in un solo passo atomico. Se era 0 il processo entra; se era 1 continua a riprovare (spin-lock).",
  "TSL читает старое значение lock и записывает 1 за один атомарный шаг. Если был 0 — процесс входит; если 1 — крутится в цикле (spin-lock).",
  ["Атомарно ставит lock = 1 и крутится, пока старое значение равно 1","Выключает процессор","Освобождает семафор через V()","Ставит процесс в очередь на диск"]],
 [4,2,"Nella versione senza busy waiting di Down-P(S), che cosa fa il processo se S.value < 0 dopo il decremento?","В реализации Down-P(S) без активного ожидания что делает процесс, если после декремента S.value < 0?",
  ["Si aggiunge alla coda S.list ed esegue la system call bloccante block()","Continua a girare in un while infinito","Aumenta S.value di 1 ed esce","Termina il processo"],
  "Si addormenta finché una V() lo sveglia.","Засыпает, пока V() его не разбудит.",
  "Per evitare busy waiting, il processo viene inserito nella coda associata al semaforo e sospeso con block() fino a quando un altro processo chiama signal/V() e fa wakeup().",
  "Чтобы не тратить CPU в пустом цикле, процесс ставится в очередь семафора и усыпляется системным вызовом block() до вызова signal/V() (wakeup).",
  ["Добавляется в очередь S.list и вызывает блокирующий block()","Продолжает крутиться в бесконечном while","Увеличивает S.value на 1 и выходит","Завершает процесс"]],
 [5,2,"Nel grafo di Holt (grafo di allocazione delle risorse), la presenza di un ciclo è condizione…","В графе Холта (графе распределения ресурсов) наличие цикла — это условие…",
  ["Necessaria sempre; sufficiente solo se ogni tipo di risorsa ha una sola istanza","Sempre sia necessaria sia sufficiente","Solo sufficiente, mai necessaria","Irrilevante per il deadlock"],
  "Con più istanze della stessa risorsa un processo esterno può liberare il ciclo.","При нескольких экземплярах ресурса внешний процесс может разорвать цикл.",
  "Senza ciclo non c'è mai deadlock (condizione necessaria). Se c'è un ciclo e ogni risorsa ha 1 istanza, il deadlock è certo (sufficiente); con più istanze potrebbe non esserci.",
  "Без цикла deadlock невозможен (необходимое условие). При 1 экземпляре каждого ресурса цикл гарантирует deadlock (достаточное); при нескольких экземплярах — не обязательно.",
  ["Всегда необходимое; достаточное, только если у каждого типа ресурса 1 экземпляр","Всегда и необходимое, и достаточное","Только достаточное, никогда не необходимое","Не имеет значения для deadlock"]],
 [6,2,"Quando si verifica un page fault in un sistema a paginazione?","Когда происходит page fault в системе со страничной памятью?",
  ["Quando la pagina riferita non è presente in RAM (bit di validità/presenza = 0)","Quando la cache L1 è piena","Quando il processo usa più di 1 thread","Solo all'avvio del PC"],
  "La MMU controlla il bit di presenza nella page table.","MMU проверяет бит присутствия в таблице страниц.",
  "Un page fault scatta quando il programma accede a una pagina logica il cui bit di presenza è 0: il SO la carica da disco in un frame libero (o sostituendone una) e aggiorna la tabella.",
  "Page fault возникает при обращении к логической странице с битом присутствия 0: ОС загружает её с диска в свободный (или вытесненный) кадр и обновляет таблицу.",
  ["Когда нужной страницы нет в RAM (бит присутствия = 0)","Когда переполнен кэш L1","Когда у процесса больше 1 потока","Только при старте ПК"]],
 [6,2,"In un sistema a partizioni variabili, la frammentazione esterna è…","В системе с переменными разделами внешняя фрагментация — это…",
  ["Spazio libero totale sufficiente, ma spezzato in buchi non contigui troppo piccoli","Spazio sprecato dentro l'ultimo blocco allocato","Mancanza di spazio su disco","Errori nella page table"],
  "Tanti buchi piccoli tra i processi.","Много маленьких «дыр» между процессами.",
  "La frammentazione esterna nasce quando la memoria libera esiste ma non è contigua (si risolve con compattazione o paginazione). La frammentazione interna è lo spreco dentro una partizione/pagina assegnata.",
  "Внешняя фрагментация — когда свободной памяти суммарно хватает, но она разбита на мелкие несмежные куски (лечится компактизацией или пагинацией). Внутренняя — потери внутри выделенного блока.",
  ["Достаточный суммарный свободный объём, разбитый на мелкие несмежные дыры","Потери внутри последнего выделенного блока","Нехватка места на диске","Ошибки в таблице страниц"]],
 [8,1,"Quale allocazione di file su disco soffre di frammentazione esterna ma offre l'accesso diretto più veloce?","Какое размещение файлов на диске страдает от внешней фрагментации, но даёт самый быстрый прямой доступ?",
  ["Allocazione contigua","Lista concatenata","FAT","i-node"],
  "Tutti i blocchi del file sono uno di fila all'altro.","Все блоки файла лежат подряд.",
  "Nell'allocazione contigua il blocco i-esimo è semplicemente base + i (accesso diretto O(1)), ma creare/ingrandire file lascia buchi tra loro (frammentazione esterna).",
  "При смежном размещении i-й блок вычисляется как base + i (прямой доступ O(1)), но создание и рост файлов порождают внешнюю фрагментацию.",
  ["Смежное размещение (contigua)","Связный список","FAT","i-node"]],
 [8,2,"Quale svantaggio principale ha l'allocazione a lista concatenata dei file su disco?","Какой главный недостаток у связного списка (lista concatenata) для хранения файлов?",
  ["L'accesso diretto è lento (bisogna scorrere i blocchi dal primo)","Non supporta file grandi","Soffre di grave frammentazione esterna","Richiede blocchi tutti contigui"],
  "Ogni blocco ha solo il puntatore al successivo.","Каждый блок хранит только указатель на следующий.",
  "Con lista concatenata niente frammentazione esterna e ottimo accesso sequenziale, ma per arrivare al blocco k serve leggere i k−1 precedenti. La tabella FAT risolve questo tenendo i puntatori in RAM.",
  "У связного списка нет внешней фрагментации и хороший последовательный доступ, но для прямого доступа к блоку k нужно пройти все k−1 предыдущих. FAT решает это, храня указатели в RAM.",
  ["Медленный прямой доступ (нужно идти по цепочке с начала)","Не поддерживает большие файлы","Сильная внешняя фрагментация","Требует смежных блоков"]],
 [8,2,"In cosa la FAT migliora l'allocazione a lista concatenata?","Чем FAT лучше обычного связного списка?",
  ["I puntatori ai blocchi sono in una tabella (spesso in RAM), rendendo rapido l'accesso diretto","Elimina del tutto i blocchi su disco","Non usa memoria centrale","Evita qualsiasi frammentazione interna"],
  "I collegamenti sono separati dai dati.","Ссылки отделены от данных и собраны в таблицу.",
  "Nella FAT tutti i puntatori sono raccolti in un'unica tabella (tenuta in cache/RAM): così si segue la catena senza fare letture su disco per ogni blocco intermedio.",
  "В FAT все указатели собраны в одной таблице (кэшируемой в RAM), поэтому цепочку можно пройти без лишних обращений к диску на каждом промежуточном блоке.",
  ["Указатели собраны в таблице (часто в RAM), что ускоряет прямой доступ","Полностью убирает блоки на диске","Не использует оперативную память","Избегает любой внутренней фрагментации"]],
 [8,2,"Quale tipo di frammentazione caratterizza l'allocazione basata su i-node?","Какая фрагментация характерна для размещения файлов через i-node?",
  ["Frammentazione interna (solo nell'ultimo blocco del file)","Frammentazione esterna grave","Nessuna frammentazione neppure nell'ultimo blocco","Solo frammentazione dei registri CPU"],
  "I blocchi possono stare ovunque sul disco, ma l'ultimo può essere mezzo vuoto.","Блоки могут лежать где угодно, но последний может быть заполнен не до конца.",
  "Con i-node non c'è frammentazione esterna (i blocchi sono sparsi ovunque), ma l'ultimo blocco del file può contenere spazio inutilizzato (frammentazione interna).",
  "У i-node нет внешней фрагментации (блоки разбросаны где угодно), но последний блок файла обычно заполнен не полностью (внутренняя фрагментация).",
  ["Внутренняя (только в последнем блоке файла)","Сильная внешняя","Никакой даже в последнем блоке","Только фрагментация регистров CPU"]],
 [8,1,"Come funziona la gestione dello spazio libero su disco tramite bitmap?","Как работает учёт свободного места на диске с помощью битовой карты (bitmap)?",
  ["Ogni blocco del disco è rappresentato da 1 bit (es. 0 libero, 1 occupato)","Ogni blocco ha un nome testuale","Ogni file salva una copia del disco","Usa una pila LIFO"],
  "1 bit per blocco.","1 бит на блок.",
  "La bitmap è un vettore di bit lungo quanto il numero di blocchi del disco: bit=0 indica blocco libero, bit=1 occupato. È semplice trovare blocchi contigui, ma occupa RAM proporzionale al numero di blocchi.",
  "Bitmap — это массив битов длиной по числу блоков диска: 0 — свободен, 1 — занят. Удобно искать смежные блоки, но занимает память пропорционально числу блоков.",
  ["Каждому блоку соответствует 1 бит (0 — свободен, 1 — занят)","У каждого блока текстовое имя","Каждый файл хранит копию диска","Использует стек LIFO"]],
 [8,2,"Quante tipologie di accesso a file sono efficienti con i-node?","Какой доступ к файлам эффективен при использовании i-node?",
  ["Sia accesso sequenziale sia accesso diretto (via puntatori diretti/indiretti)","Solo accesso sequenziale","Solo accesso in scrittura","Solo file di dimensione fissa"],
  "L'i-node indicizza i blocchi del singolo file.","i-node индексирует блоки конкретного файла.",
  "L'i-node consente accesso diretto veloce tramite puntatori diretti e indiretti, e buon accesso sequenziale senza dover tenere in RAM una tabella gigante per tutto il disco come la FAT.",
  "i-node обеспечивает быстрый прямой доступ через прямые и косвенные указатели и хороший последовательный доступ без необходимости держать в RAM таблицу на весь диск, как в FAT.",
  ["И последовательный, и прямой (через прямые и косвенные указатели)","Только последовательный","Только запись","Только файлы фиксированного размера"]]
];
soExamTheory.forEach(x=>q.push(x));

QUIZ.add({id:"so",q});
})();
