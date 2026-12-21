// Probabilità e Statistica — generated exercises; answers computed here, wrong options are typical mistakes.
(()=>{
const {r,int,pick,distinct,wrongs}=QUIZ.gen(1999),q=[];
const seen=new Set,add=(sec,lv,qi,qr,ok,wr,hi,hr,ei,er,oru)=>{if(seen.has(qi))return;seen.add(qi);q.push([sec,lv,qi,qr,[ok,...wr].map(String),hi,hr,ei,er,oru])}; // random draws can repeat
const times=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const f4=x=>String(+x.toFixed(4)),f2=x=>String(+x.toFixed(2));
const fw=(ok,c,fmt=f4)=>wrongs(fmt(ok),c.map(fmt).concat([fmt(ok*1.1+0.01),fmt(ok*0.9),fmt(Math.min(1,ok+0.05)),fmt(Math.max(0,ok-0.05)),fmt(ok/2)]));
const num=(ok,c,min=0)=>wrongs(ok,[...c,ok+1,ok-1,ok+2,ok-2,ok*2,ok+5].filter(x=>x>=min));
const fact=n=>n<=1?1:n*fact(n-1),C=(n,k)=>k<0||k>n?0:Math.round(fact(n)/(fact(k)*fact(n-k)));
const Cbig=(n,k)=>{let x=1;for(let i=0;i<k;i++)x=x*(n-i)/(i+1);return Math.round(x)};
// standard normal CDF (Abramowitz–Stegun, error < 1e-7)
const Phi=z=>{const t=1/(1+0.2316419*Math.abs(z)),d=0.3989423*Math.exp(-z*z/2),p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p};
const L=a=>a.join(", ");

// ---- descriptive statistics
times(20,()=>{const x=Array.from({length:int(4,7)},()=>int(0,12)),s=x.reduce((a,b)=>a+b,0),m=s/x.length,srt=x.slice().sort((a,b)=>a-b),med=srt.length%2?srt[(srt.length-1)/2]:(srt[srt.length/2-1]+srt[srt.length/2])/2;
 add(1,1,`Media di ${L(x)}?`,`Среднее ${L(x)}?`,f2(m),fw(m,[med,s,s/(x.length-1)],f2),`Somma / numero di dati.`,`Сумма / количество.`,
  `1) Media = somma / numero di dati.\n2) Somma = ${x.join(" + ")} = ${s}; ci sono n = ${x.length} valori.\n3) x̄ = ${s} / ${x.length} = ${f2(m)}.`,
  `1) Среднее = сумма всех чисел / их количество.\n2) Сумма = ${x.join(" + ")} = ${s}; всего чисел n = ${x.length}.\n3) x̄ = ${s} / ${x.length} = ${f2(m)}.`)});
times(20,t=>{const x=Array.from({length:int(5,8)},()=>int(0,20)),srt=x.slice().sort((a,b)=>a-b),n=x.length,med=n%2?srt[(n-1)/2]:(srt[n/2-1]+srt[n/2])/2,m=x.reduce((a,b)=>a+b,0)/n;
 add(1,1,`Mediana di ${L(x)}?`,`Медиана ${L(x)}?`,f2(med),fw(med,[x[Math.floor(n/2)],m,srt[Math.floor(n/2)-1],srt[Math.floor(n/2)+1]??med+1],f2),`Prima ordina!`,`Сначала упорядочи!`,
  `1) Prima si ordinano i dati dal più piccolo al più grande: ${L(srt)}.\n2) n = ${n} è ${n%2?`dispari → la mediana è l'elemento centrale (posizione ${(n+1)/2}): ${med}`:`pari → la mediana è la media dei due centrali: (${srt[n/2-1]} + ${srt[n/2]}) / 2 = ${f2(med)}`}.`,
  `1) Сначала обязательно выписываем числа по возрастанию: ${L(srt)}.\n2) n = ${n} — ${n%2?`нечётное, берём ровно среднее по счёту число (позиция ${(n+1)/2}): ${med}`:`чётное, берём среднее арифметическое двух центральных чисел: (${srt[n/2-1]} + ${srt[n/2]}) / 2 = ${f2(med)}`}.`)});
times(30,t=>{const n=int(3,5),x=Array.from({length:n},()=>int(1,10)),m=x.reduce((a,b)=>a+b,0)/n;if(m%1)return;const dev=x.map(v=>v-m),ss=dev.reduce((a,d)=>a+d*d,0),v=ss/(n-1),sdv=Math.sqrt(v),askSd=t%3===2;
 add(1,2,`Dati ${L(x)}. ${askSd?"Deviazione standard s":"Varianza campionaria s²"} (divisore n − 1)?`,`Данные ${L(x)}. ${askSd?"Стандартное отклонение s":"Выборочная дисперсия s²"} (делитель n − 1)?`,f2(askSd?sdv:v),
  fw(askSd?sdv:v,askSd?[v,Math.sqrt(ss/n),ss]:[ss/n,sdv,ss],f2),`x̄, scarti, quadrati, somma, dividi per n − 1.`,`x̄, отклонения, квадраты, сумма, делим на n − 1.`,
  `1) Media x̄ = (${x.join(" + ")}) / ${n} = ${m}.\n2) Scarti (xᵢ − x̄): ${dev.join(", ")}.\n3) Quadrati degli scarti: ${dev.map(d=>d*d).join(", ")}, somma = ${ss}.\n4) Varianza campionaria: si divide per n − 1 = ${n-1} (non n!) → s² = ${ss} / ${n-1} = ${f2(v)}${askSd?`.\n5) Deviazione standard = radice della varianza: s = √${f2(v)} = ${f2(sdv)}`:""}.`,
  `1) Сначала считаем среднее: x̄ = (${x.join(" + ")}) / ${n} = ${m}.\n2) Из каждого числа вычитаем среднее (отклонения): ${dev.join(", ")}.\n3) Возводим отклонения в квадрат и складываем: ${dev.map(d=>d*d).join(" + ")} = ${ss}.\n4) Выборочная дисперсия: делим на n − 1 = ${n-1} (а не на n!) → s² = ${ss} / ${n-1} = ${f2(v)}${askSd?`.\n5) Стандартное отклонение — корень из дисперсии: s = √${f2(v)} = ${f2(sdv)}`:""}.`)});
times(8,()=>{const vals=distinct(3,0,9),fr=vals.map(()=>int(1,4)),n=fr.reduce((a,b)=>a+b,0),s=vals.reduce((a,v,i)=>a+v*fr[i],0),m=s/n;
 add(1,2,`${vals.map((v,i)=>`${fr[i]} volte il valore ${v}`).join(", ")}. Media?`,`${vals.map((v,i)=>`значение ${v} — ${fr[i]} раз`).join(", ")}. Среднее?`,f2(m),fw(m,[vals.reduce((a,b)=>a+b,0)/3,s,s/3],f2),
  `Somma dei valori × frequenze, diviso il numero totale.`,`Сумма значение × частота, делить на общее число.`,
  `1) Il numero totale di osservazioni è la somma delle frequenze: ${fr.join(" + ")} = ${n}.\n2) Media pesata = (${vals.map((v,i)=>`${fr[i]}·${v}`).join(" + ")}) / ${n} = ${s} / ${n} = ${f2(m)}.`,
  `1) Всего наблюдений — сумма частот: ${fr.join(" + ")} = ${n}.\n2) Каждое значение умножаем на то, сколько раз оно встретилось, и делим на общее число: (${vals.map((v,i)=>`${fr[i]}·${v}`).join(" + ")}) / ${n} = ${s} / ${n} = ${f2(m)}.`)});

// ---- combinatorics
times(8,()=>{const n=int(2,6),k=int(2,4),ok=n**k;
 add(2,1,`Quante sequenze di lunghezza ${k} con simboli presi da ${n}, ripetizioni ammesse?`,`Сколько последовательностей длины ${k} из ${n} символов, повторы разрешены?`,ok,num(ok,[n*k,C(n+k-1,k),n**(k-1)],1),
  `n scelte per ogni posizione.`,`n вариантов на каждую позицию.`,
  `Le ripetizioni sono ammesse, quindi per ciascuna delle ${k} posizioni si può scegliere tra tutti i ${n} simboli.\nMoltiplichiamo le scelte: ${Array(k).fill(n).join(" · ")} = ${n}^${k} = ${ok}.`,
  `Повторы разрешены, значит на каждую из ${k} позиций можно поставить любой из ${n} символов.\nПеремножаем число вариантов: ${Array(k).fill(n).join(" · ")} = ${n}^${k} = ${ok}.`)});
times(8,()=>{const n=int(5,12),k=int(2,3);let ok=1;const f=[];for(let i=0;i<k;i++){ok*=n-i;f.push(n-i)}
 add(2,2,`Classifica dei primi ${k} posti tra ${n} concorrenti: quanti risultati?`,`Призовые ${k} места среди ${n} участников: сколько вариантов?`,ok,num(ok,[C(n,k),n**k,n*k],1),
  `L'ordine conta, niente ripetizioni.`,`Порядок важен, без повторов.`,
  `1° posto: ${n} candidati; 2° posto: restano ${n-1}${k>2?`; 3° posto: restano ${n-2}`:""}.\nMoltiplichiamo: ${f.join(" · ")} = ${ok}.\n(Non si usa C(${n},${k}) = ${C(n,k)}, perché 1° e 2° posto sono diversi: l'ordine conta.)`,
  `На 1-е место ${n} претендентов, на 2-е остаётся ${n-1}${k>2?`, на 3-е — ${n-2}`:""}.\nПеремножаем: ${f.join(" · ")} = ${ok}.\n(Это не C(${n},${k}) = ${C(n,k)}, потому что здесь порядок призовых мест важен.)`)});
[3,4,5,6,7].forEach(n=>add(2,1,`In quanti modi si mettono in fila ${n} persone?`,`Сколькими способами можно поставить в ряд ${n} человек?`,fact(n),num(fact(n),[n*n,n**n,fact(n-1)],1),`n!`,`n!`,
 `Permutazioni di ${n} elementi (ordine importante, nessuno si ripete): per il 1° posto ci sono ${n} scelte, poi ${n-1}…\n${n}! = ${Array.from({length:n},(_,i)=>n-i).join(" · ")} = ${fact(n)}.`,
 `Перестановки из ${n} элементов (порядок важен, все разные): на 1-е место ${n} вариантов, на 2-е — ${n-1} и т.д.\n${n}! = ${Array.from({length:n},(_,i)=>n-i).join(" · ")} = ${fact(n)}.`));
times(14,t=>{const n=int(6,40),k=int(2,4),ok=Cbig(n,k);let pr=1;const f=[];for(let i=0;i<k;i++){pr*=n-i;f.push(n-i)}
 add(2,2,`Quanti gruppi (senza ordine) di ${k} elementi si possono scegliere tra ${n}? C(${n}, ${k}) = ?`,`Сколько групп (без порядка) по ${k} из ${n}? C(${n}, ${k}) = ?`,ok,num(ok,[pr,Cbig(n,k-1),n*k],1),
  `k fattori da n in giù, diviso k!.`,`k множителей от n вниз, делить на k!.`,
  `L'ordine NON conta → combinazioni C(n, k) = n! / (k!(n−k)!).\nComodo da calcolare: ${k} fattori a scendere da ${n}, diviso ${k}!:\nC(${n}, ${k}) = (${f.join(" · ")}) / ${k}! = ${pr} / ${fact(k)} = ${ok}.`,
  `Порядок НЕ важен → сочетания C(n, k) = n! / (k!(n−k)!).\nУдобный способ: берём ${k} множителей от ${n} вниз и делим на ${k}!:\nC(${n}, ${k}) = (${f.join(" · ")}) / ${k}! = ${pr} / ${fact(k)} = ${ok}.`)});

// ---- classical probability
times(10,()=>{const s=int(3,11),fav=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(a+b===s)fav.push(`(${a},${b})`);const ok=fav.length/36;
 add(3,2,`Si lanciano due dadi. Probabilità che la somma sia ${s}?`,`Бросают два кубика. Вероятность, что сумма равна ${s}?`,`${fav.length}/36`,wrongs(`${fav.length}/36`,[`1/${11}`,`${fav.length}/12`,`${fav.length+1}/36`,`${Math.max(1,fav.length-1)}/36`,`${fav.length}/6`]),
  `36 esiti equiprobabili.`,`36 равновозможных исходов.`,`Esiti possibili 6·6 = 36. Favorevoli: ${fav.join(" ")} → ${fav.length}. P = ${fav.length}/36 ≈ ${f4(ok)}.`,`Всего исходов 6·6 = 36. Благоприятные: ${fav.join(" ")} → ${fav.length}. P = ${fav.length}/36 ≈ ${f4(ok)}.`)});
times(8,()=>{const n=int(2,5),ok=1-(5/6)**n;
 add(3,2,`Si lancia un dado ${n} volte. Probabilità di almeno un 6?`,`Кубик бросают ${n} раз. Вероятность хотя бы одной шестёрки?`,f4(ok),fw(ok,[(5/6)**n,n/6,1/6]),
  `1 − P(nessun 6).`,`1 − P(ни одной 6).`,`P(nessun 6) = (5/6)^${n} = ${f4((5/6)**n)}. P(almeno uno) = 1 − ${f4((5/6)**n)} = ${f4(ok)}. (Trappola: ${f4((5/6)**n)} è il complementare.)`,
  `P(ни одной 6) = (5/6)^${n} = ${f4((5/6)**n)}. P(хотя бы одна) = 1 − ${f4((5/6)**n)} = ${f4(ok)}. (Ловушка: ${f4((5/6)**n)} — противоположное событие.)`)});
times(8,()=>{const N=40,K=12,n=int(2,4),none=Cbig(N-K,n)/Cbig(N,n),ok=1-none;
 add(3,3,`Mazzo di 40 carte (12 figure). Si estraggono ${n} carte. Probabilità di almeno una figura?`,`Колода 40 карт (12 фигур). Вынимают ${n} карт(ы). Вероятность хотя бы одной фигуры?`,f4(ok),fw(ok,[none,K/N,n*K/N]),
  `1 − P(nessuna figura).`,`1 − P(ни одной фигуры).`,`P(nessuna figura) = C(28,${n})/C(40,${n}) = ${Cbig(28,n)}/${Cbig(40,n)} = ${f4(none)}.\nP(almeno una) = 1 − ${f4(none)} = ${f4(ok)}.`,`P(ни одной фигуры) = C(28,${n})/C(40,${n}) = ${Cbig(28,n)}/${Cbig(40,n)} = ${f4(none)}.\nP(хотя бы одна) = 1 − ${f4(none)} = ${f4(ok)}.`)});
times(8,()=>{const n=int(3,6),k=int(0,n),ok=C(n,k)/2**n;
 add(3,2,`Si lanciano ${n} monete. Probabilità di esattamente ${k} teste?`,`Бросают ${n} монет. Вероятность ровно ${k} орлов?`,f4(ok),fw(ok,[1/2**n,k/n,C(n,k)/n]),
  `C(n,k) / 2ⁿ.`,`C(n,k) / 2ⁿ.`,
  `1) Ogni moneta ha 2 esiti → in tutto 2^${n} = ${2**n} sequenze equiprobabili.\n2) Quante hanno esattamente ${k} teste? Scegliamo quali ${k} lanci su ${n} danno testa: C(${n}, ${k}) = ${C(n,k)}.\n3) P = favorevoli / possibili = ${C(n,k)} / ${2**n} = ${f4(ok)}.`,
  `1) У каждой монеты 2 исхода → всего 2^${n} = ${2**n} равновозможных последовательностей.\n2) Сколькими способами выбрать, какие именно ${k} бросков из ${n} дадут орла? C(${n}, ${k}) = ${C(n,k)}.\n3) P = благоприятные / все = ${C(n,k)} / ${2**n} = ${f4(ok)}.`)});
times(10,()=>{const a=pick([2,3,4,5,6]),b=pick([2,3,4,5,8]),pa=1/a,pb=1/b,ok=1-(1-pa)*(1-pb);
 add(3,2,`Due tiratori indipendenti colpiscono con probabilità 1/${a} e 1/${b}. Probabilità che almeno uno colpisca?`,`Два независимых стрелка попадают с вероятностями 1/${a} и 1/${b}. Вероятность, что попадёт хотя бы один?`,f4(ok),fw(ok,[pa+pb,pa*pb,(1-pa)*(1-pb)]),
  `1 − P(mancano entrambi).`,`1 − P(оба промахнулись).`,`P(entrambi mancano) = (1 − 1/${a})(1 − 1/${b}) = ${f4((1-pa)*(1-pb))} (indipendenti → si moltiplica).\nP(almeno uno) = 1 − ${f4((1-pa)*(1-pb))} = ${f4(ok)}. (La somma ${f4(pa+pb)} conta due volte il caso «entrambi».)`,
  `P(оба мимо) = (1 − 1/${a})(1 − 1/${b}) = ${f4((1-pa)*(1-pb))} (независимы → перемножаем).\nP(хотя бы один) = 1 − ${f4((1-pa)*(1-pb))} = ${f4(ok)}. (Сумма ${f4(pa+pb)} дважды учитывает «оба».)`)});

// ---- total probability & Bayes
const splits=[[50,30,20],[60,30,10],[40,35,25],[45,35,20],[70,20,10],[50,25,25]];
times(23,t=>{const sp=pick(splits).map(x=>x/100),d=[pick([1,2,3]),pick([2,3,4]),pick([3,4,5,6])].map(x=>x/100),prod=sp.map((s,i)=>s*d[i]),tot=prod.reduce((a,b)=>a+b,0),k=int(0,2),N=["A","B","C"],bay=prod[k]/tot;
 const table=N.map((n,i)=>`${n}: ${sp[i]}·${d[i]} = ${f4(prod[i])}`).join("; ");
 if(t<8)add(3,2,`Tre macchine producono ${sp.map((s,i)=>`${N[i]} ${s*100}%`).join(", ")} dei pezzi; difettosi rispettivamente ${d.map(x=>x*100+"%").join(", ")}. Probabilità che un pezzo a caso sia difettoso?`,`Три станка делают ${sp.map((s,i)=>`${N[i]} ${s*100}%`).join(", ")} деталей; брак соответственно ${d.map(x=>x*100+"%").join(", ")}. Вероятность, что случайная деталь бракованная?`,f4(tot),
  fw(tot,[d.reduce((a,b)=>a+b,0)/3,d.reduce((a,b)=>a+b,0),prod[0]]),`Probabilità totali: Σ quota × difetto.`,`Полная вероятность: Σ доля × брак.`,
  `Teorema delle probabilità totali: per ogni macchina moltiplichiamo la sua quota di produzione per la sua percentuale di difetti, poi sommiamo.\n${table}.\nP(difettoso) = ${f4(tot)}.`,
  `Формула полной вероятности: для каждого станка умножаем его долю выпуска на вероятность брака у него, затем складываем.\n${table}.\nP(брак) = ${f4(tot)}.`);
 else add(3,3,`Tre macchine producono ${sp.map((s,i)=>`${N[i]} ${s*100}%`).join(", ")} dei pezzi; difettosi rispettivamente ${d.map(x=>x*100+"%").join(", ")}. Un pezzo è difettoso: probabilità che venga da ${N[k]}?`,`Три станка делают ${sp.map((s,i)=>`${N[i]} ${s*100}%`).join(", ")} деталей; брак ${d.map(x=>x*100+"%").join(", ")}. Деталь бракованная: вероятность, что она со станка ${N[k]}?`,f4(bay),
  fw(bay,[sp[k],d[k],prod[k],d[k]/d.reduce((a,b)=>a+b,0)]),`Bayes = riga di ${N[k]} / somma delle righe.`,`Байес = строка ${N[k]} / сумма строк.`,
  `Tabella quota × difetto: ${table}.\nP(difettoso) = ${f4(tot)}.\nP(${N[k]} | difettoso) = ${f4(prod[k])} / ${f4(tot)} = ${f4(bay)}. (Trappola: ${sp[k]} è la quota prima di sapere del difetto.)`,
  `Таблица доля × брак: ${table}.\nP(брак) = ${f4(tot)}.\nP(${N[k]} | брак) = ${f4(prod[k])} / ${f4(tot)} = ${f4(bay)}. (Ловушка: ${sp[k]} — доля до того, как узнали о браке.)`)});

// ---- binomial
times(16,t=>{const n=int(4,10),p=pick([0.1,0.2,0.25,0.3,0.4,0.5]),k=int(0,Math.min(n,4)),ok=C(n,k)*p**k*(1-p)**(n-k);
 add(4,t<6?2:3,`X ~ B(${n}, ${p}). P(X = ${k})?`,`X ~ B(${n}, ${p}). P(X = ${k})?`,f4(ok),fw(ok,[p**k*(1-p)**(n-k),C(n,k)*p**k,1-ok]),
  `C(n,k)·pᵏ·(1−p)ⁿ⁻ᵏ.`,`C(n,k)·pᵏ·(1−p)ⁿ⁻ᵏ.`,
  `Formula binomiale: P(X = k) = C(n, k) · p^k · (1 − p)^(n−k).\n• C(${n}, ${k}) = ${C(n,k)} (modi di scegliere quali ${k} prove hanno successo);\n• p^${k} = ${p}^${k} = ${f4(p**k)} (probabilità dei ${k} successi);\n• (1 − p)^${n-k} = ${f2(1-p)}^${n-k} = ${f4((1-p)**(n-k))} (probabilità dei ${n-k} insuccessi).\nMoltiplicando: P = ${C(n,k)} · ${f4(p**k)} · ${f4((1-p)**(n-k))} = ${f4(ok)}.`,
  `Формула биномиального распределения: P(X = k) = C(n, k) · p^k · (1 − p)^(n−k).\n• C(${n}, ${k}) = ${C(n,k)} — сколько способов выбрать, какие ${k} из ${n} попыток успешны;\n• p^${k} = ${p}^${k} = ${f4(p**k)} — вероятность ${k} успехов;\n• (1 − p)^${n-k} = ${f2(1-p)}^${n-k} = ${f4((1-p)**(n-k))} — вероятность остальных ${n-k} неудач.\nПеремножаем: P = ${C(n,k)} · ${f4(p**k)} · ${f4((1-p)**(n-k))} = ${f4(ok)}.`)});
times(8,t=>{const n=pick([10,20,25,50,100,200]),p=pick([0.1,0.2,0.3,0.5,0.06]),askVar=t%2,ok=askVar?n*p*(1-p):n*p;
 add(4,1,`X ~ B(${n}, ${p}). ${askVar?"Var(X)":"E[X]"}?`,`X ~ B(${n}, ${p}). ${askVar?"Var(X)":"E[X]"}?`,f2(ok),fw(ok,askVar?[n*p,Math.sqrt(n*p*(1-p)),n*(1-p)]:[n*p*(1-p),p,n*(1-p)],f2),
  askVar?`n·p·(1 − p).`:`n·p.`,askVar?`n·p·(1 − p).`:`n·p.`,
  askVar?`Per una binomiale B(n, p) la varianza è Var(X) = n · p · (1 − p) = ${n} · ${p} · ${f2(1-p)} = ${f2(ok)}.`:`Per una binomiale B(n, p) il valore atteso (media) è E[X] = n · p = ${n} · ${p} = ${f2(ok)}.`,
  askVar?`Для биномиального распределения B(n, p) дисперсия: Var(X) = n · p · (1 − p) = ${n} · ${p} · ${f2(1-p)} = ${f2(ok)}.`:`Для биномиального распределения B(n, p) матожидание (среднее число успехов): E[X] = n · p = ${n} · ${p} = ${f2(ok)}.`)});
// ---- Poisson
times(10,()=>{const lam=pick([1,2,3,4,5,6]),k=int(0,4),ok=Math.exp(-lam)*lam**k/fact(k);
 add(4,2,`X ~ Poisson(λ = ${lam}). P(X = ${k})?`,`X ~ Пуассон(λ = ${lam}). P(X = ${k})?`,f4(ok),fw(ok,[lam**k/fact(k)/10,Math.exp(-lam),1-ok]),
  `e^(−λ)·λᵏ/k!.`,`e^(−λ)·λᵏ/k!.`,
  `Formula di Poisson: P(X = k) = e^(−λ) · λ^k / k! (qui λ = ${lam}, k = ${k}, k! = ${fact(k)}).\n• e^(−${lam}) = ${f4(Math.exp(-lam))}\n• ${lam}^${k} / ${k}! = ${lam**k} / ${fact(k)} = ${f4(lam**k/fact(k))}\n• P(X = ${k}) = ${f4(Math.exp(-lam))} · ${f4(lam**k/fact(k))} = ${f4(ok)}.`,
  `Формула Пуассона: P(X = k) = e^(−λ) · λ^k / k! (здесь λ = ${lam}, k = ${k}, k! = ${fact(k)}).\n• e^(−${lam}) = ${f4(Math.exp(-lam))}\n• ${lam}^${k} / ${k}! = ${lam**k} / ${fact(k)} = ${f4(lam**k/fact(k))}\n• P(X = ${k}) = ${f4(Math.exp(-lam))} · ${f4(lam**k/fact(k))} = ${f4(ok)}.`)});
times(6,()=>{const n=pick([100,200,500,1000]),p=pick([0.01,0.02,0.005,0.03]),lam=n*p;
 add(4,2,`X ~ B(${n}, ${p}). Parametro λ della migliore approssimazione di Poisson?`,`X ~ B(${n}, ${p}). Параметр λ лучшего приближения Пуассоном?`,f2(lam),fw(lam,[n*p*(1-p)+0.5,p,n],f2),
  `λ = n·p.`,`λ = n·p.`,
  `Quando n è grande e p è piccolo, la binomiale B(n, p) si approssima con una Poisson che ha la stessa media: λ = n · p = ${n} · ${p} = ${f2(lam)}.`,
  `Когда испытаний n много, а вероятность успеха p мала, биномиальное B(n, p) заменяют распределением Пуассона с тем же средним: λ = n · p = ${n} · ${p} = ${f2(lam)}.`)});
// ---- normal
times(15,t=>{const mu=pick([50,60,100,170,500]),sg=pick([5,10,15,20]),z=pick([-2,-1.5,-1,-0.5,0.5,1,1.5,2,2.5]),x=mu+z*sg,above=t%2,ok=above?1-Phi(z):Phi(z);
 add(4,t<7?2:3,`X ~ N(${mu}, ${sg}²). P(X ${above?">":"≤"} ${x})?`,`X ~ N(${mu}, ${sg}²). P(X ${above?">":"≤"} ${x})?`,f4(ok),fw(ok,[1-ok,Phi(-Math.abs(z))/2,z/10+0.5]),
  `Standardizza: z = (x − μ)/σ.`,`Стандартизируй: z = (x − μ)/σ.`,
  `1) Standardizziamo per usare la tavola della normale standard N(0, 1): z = (x − μ) / σ = (${x} − ${mu}) / ${sg} = ${z}.\n2) Dalla tavola: Φ(${z}) = P(Z ≤ ${z}) = ${f4(Phi(z))}.\n3) ${above?`Cerchiamo «>», mentre la tavola dà «≤» → P(X > ${x}) = 1 − Φ(${z}) = 1 − ${f4(Phi(z))} = ${f4(ok)}.`:`Cerchiamo «≤», quindi leggiamo direttamente Φ(${z}) = ${f4(ok)}.`}`,
  `1) Переводим X в стандартную нормальную величину Z ~ N(0, 1), чтобы смотреть в таблицу: z = (x − μ) / σ = (${x} − ${mu}) / ${sg} = ${z}.\n2) По таблице Φ(${z}) = P(Z ≤ ${z}) = ${f4(Phi(z))}.\n3) ${above?`Нам нужно «>», а таблица даёт «≤», поэтому вычитаем из 1: P(X > ${x}) = 1 − Φ(${z}) = 1 − ${f4(Phi(z))} = ${f4(ok)}.`:`Нам нужно «≤», поэтому ответ сразу из таблицы: Φ(${z}) = ${f4(ok)}.`}`)});
// ---- Chebyshev
times(8,()=>{const mu=pick([36,50,100,20]),sg=pick([1,2,5]),k=pick([2,3,4]),x=mu+k*sg,ok=`1/${k*k}`;
 add(4,2,`X ha media ${mu} e deviazione standard ${sg} (distribuzione ignota). Stima di P(|X − ${mu}| ≥ ${k*sg})?`,`У X среднее ${mu} и отклонение ${sg} (распределение неизвестно). Оценка P(|X − ${mu}| ≥ ${k*sg})?`,`≤ ${ok}`,[`≤ 1/${k}`,`= ${ok}`,`≥ ${ok}`],
  `Čebyšëv: ≤ 1/k².`,`Чебышёв: ≤ 1/k².`,`${k*sg} = ${k}·σ → k = ${k}. P(|X − μ| ≥ kσ) ≤ 1/k² = 1/${k*k}. È solo un limite superiore, non un valore esatto.`,`${k*sg} = ${k}·σ → k = ${k}. P(|X − μ| ≥ kσ) ≤ 1/k² = 1/${k*k}. Это лишь оценка сверху, а не точное значение.`)});
// ---- linear transformation
times(8,t=>{const E=int(1,10),V=int(1,9),a=pick([2,3,-2,5]),b=int(-5,5),askV=t%2,ok=askV?a*a*V:a*E+b;
 add(4,2,`E[X] = ${E}, Var(X) = ${V}. ${askV?`Var(${a}X ${b<0?"−":"+"} ${Math.abs(b)})`:`E[${a}X ${b<0?"−":"+"} ${Math.abs(b)}]`}?`,`E[X] = ${E}, Var(X) = ${V}. ${askV?`Var(${a}X ${b<0?"−":"+"} ${Math.abs(b)})`:`E[${a}X ${b<0?"−":"+"} ${Math.abs(b)}]`}?`,ok,
  num(ok,askV?[a*V,a*V+b,a*a*V+b]:[a*E,E+b,a*a*E+b],-99),askV?`b non conta, a va al quadrato.`:`aE[X] + b.`,askV?`b не влияет, a в квадрате.`:`aE[X] + b.`,
  askV?`Una costante aggiunta (+ b) sposta solo la distribuzione senza cambiarne la dispersione, mentre moltiplicare per a moltiplica la varianza per a²:\nVar(aX + b) = a² · Var(X) = (${a})² · ${V} = ${a*a} · ${V} = ${ok}.`:`Il valore atteso è lineare: E[aX + b] = a · E[X] + b = ${a} · ${E} ${b<0?"−":"+"} ${Math.abs(b)} = ${ok}.`,
  askV?`Прибавление константы (+ b) просто сдвигает все значения и НЕ меняет разброс, а умножение на a умножает дисперсию на a²:\nVar(aX + b) = a² · Var(X) = (${a})² · ${V} = ${a*a} · ${V} = ${ok}.`:`Матожидание линейно — константы просто выносятся: E[aX + b] = a · E[X] + b = ${a} · ${E} ${b<0?"−":"+"} ${Math.abs(b)} = ${ok}.`)});

// ---- confidence intervals (z)
const Z={90:1.645,95:1.96,99:2.576};
times(10,t=>{const xb=pick([50,72.5,100,250,1200]),sg=pick([4,6,10,15,30]),n=pick([25,36,49,64,100]),lv=pick([90,95,99]),z=Z[lv],h=z*sg/Math.sqrt(n),up=t%2,ok=up?xb+h:xb-h;
 add(5,3,`σ = ${sg} nota, n = ${n}, x̄ = ${xb}. ${up?"Estremo superiore":"Estremo inferiore"} dell'intervallo al ${lv}% per μ?`,`σ = ${sg} известна, n = ${n}, x̄ = ${xb}. ${up?"Верхняя":"Нижняя"} граница интервала ${lv}% для μ?`,f2(ok),
  fw(ok,[up?xb-h:xb+h,up?xb+z*sg:xb-z*sg,up?xb+1.96*sg/Math.sqrt(n)+(lv===95?0.5:0):xb-1.96*sg/Math.sqrt(n)-(lv===95?0.5:0)],f2),
  `x̄ ± z·σ/√n, z(${lv}%) = ${z}.`,`x̄ ± z·σ/√n, z(${lv}%) = ${z}.`,
  `Errore standard σ/√n = ${sg}/${Math.sqrt(n)} = ${f4(sg/Math.sqrt(n))}. Semiampiezza z·σ/√n = ${z}·${f4(sg/Math.sqrt(n))} = ${f4(h)}.\n${up?"Superiore":"Inferiore"}: ${xb} ${up?"+":"−"} ${f4(h)} = ${f2(ok)}.`,
  `Стандартная ошибка σ/√n = ${sg}/${Math.sqrt(n)} = ${f4(sg/Math.sqrt(n))}. Полуширина z·σ/√n = ${z}·${f4(sg/Math.sqrt(n))} = ${f4(h)}.\n${up?"Верхняя":"Нижняя"}: ${xb} ${up?"+":"−"} ${f4(h)} = ${f2(ok)}.`)});
times(8,t=>{const n=pick([100,120,150,200,400]),x=int(Math.round(n*0.08),Math.round(n*0.4)),ph=x/n,lv=pick([90,95,99]),z=Z[lv],se=Math.sqrt(ph*(1-ph)/n),up=t%2,ok=up?ph+z*se:ph-z*se;
 add(5,3,`Su ${n} casi, ${x} hanno la caratteristica. ${up?"Estremo superiore":"Estremo inferiore"} dell'intervallo al ${lv}% per la proporzione?`,`Из ${n} случаев ${x} обладают признаком. ${up?"Верхняя":"Нижняя"} граница интервала ${lv}% для доли?`,f4(ok),
  fw(ok,[up?ph-z*se:ph+z*se,ph,up?ph+z*se*Math.sqrt(n)/10:ph-z*se/2]),`p̂ ± z·√(p̂(1 − p̂)/n).`,`p̂ ± z·√(p̂(1 − p̂)/n).`,
  `p̂ = ${x}/${n} = ${f4(ph)}. Errore = √(${f4(ph)}·${f4(1-ph)}/${n}) = ${f4(se)}. Semiampiezza = ${z}·${f4(se)} = ${f4(z*se)}.\n${up?"Superiore":"Inferiore"} = ${f4(ph)} ${up?"+":"−"} ${f4(z*se)} = ${f4(ok)}.`,
  `p̂ = ${x}/${n} = ${f4(ph)}. Ошибка = √(${f4(ph)}·${f4(1-ph)}/${n}) = ${f4(se)}. Полуширина = ${z}·${f4(se)} = ${f4(z*se)}.\n${up?"Верхняя":"Нижняя"} = ${f4(ph)} ${up?"+":"−"} ${f4(z*se)} = ${f4(ok)}.`)});
// ---- test on a proportion
times(10,()=>{const n=pick([100,150,200,250,400]),p0=pick([0.3,0.4,0.45,0.5,0.6]),x=Math.round(n*(p0+pick([-0.12,-0.08,-0.05,-0.03,0.03,0.05,0.08]))),ph=x/n,se=Math.sqrt(p0*(1-p0)/n),z=(ph-p0)/se,less=ph<p0,pv=less?Phi(z):1-Phi(z),al=pick([0.01,0.05]),rej=pv<al;
 const dec=(v,r)=>[`p-value ≈ ${f4(v)} → ${r?"rifiuto H₀":"non rifiuto H₀"}`,`p-value ≈ ${f4(v)} → ${r?"отвергаем H₀":"не отвергаем H₀"}`];
 // correct first, then typical mistakes (wrong decision, wrong tail, two tails); duplicates dropped
 const all=[dec(pv,rej),dec(pv,!rej),dec(1-pv,1-pv<al),dec(1-pv,!(1-pv<al)),dec(Math.min(1,2*pv),!(2*pv<al)),dec(0.5,false)],u=[];
 for(const o of all)if(!u.some(x=>x[0]===o[0]))u.push(o);const opts=u.slice(0,4);
 add(6,3,`Si afferma p = ${p0}. Su ${n} casi se ne osservano ${x}. Test unilaterale (H₁: p ${less?"<":">"} ${p0}) al livello ${al}. Risultato?`,`Утверждается p = ${p0}. Из ${n} случаев наблюдали ${x}. Односторонний тест (H₁: p ${less?"<":">"} ${p0}) на уровне ${al}. Результат?`,opts[0][0],
  opts.slice(1).map(o=>o[0]),`z = (p̂ − p₀)/√(p₀(1 − p₀)/n), con p₀.`,`z = (p̂ − p₀)/√(p₀(1 − p₀)/n), с p₀.`,
  `p̂ = ${x}/${n} = ${f4(ph)}. Errore (con p₀) = √(${p0}·${f2(1-p0)}/${n}) = ${f4(se)}.
z = (${f4(ph)} − ${p0})/${f4(se)} = ${f2(z)}. p-value = P(Z ${less?"<":">"} ${f2(z)}) = ${f4(pv)}.
${f4(pv)} ${rej?"<":"≥"} ${al} → ${rej?"rifiuto H₀":"non rifiuto H₀"}.`,
  `p̂ = ${x}/${n} = ${f4(ph)}. Ошибка (с p₀) = √(${p0}·${f2(1-p0)}/${n}) = ${f4(se)}.
z = (${f4(ph)} − ${p0})/${f4(se)} = ${f2(z)}. p-value = P(Z ${less?"<":">"} ${f2(z)}) = ${f4(pv)}.
${f4(pv)} ${rej?"<":"≥"} ${al} → ${rej?"отвергаем H₀":"не отвергаем H₀"}.`,
  opts.map(o=>o[1]))});
// ---- mean z-test
times(8,()=>{const mu0=pick([50,100,200]),sg=pick([8,10,12,15]),n=pick([25,36,64,100]),xb=+(mu0+pick([-1,1])*pick([1.5,2,3,4,5])).toFixed(1),z=(xb-mu0)/(sg/Math.sqrt(n));
 add(6,2,`H₀: μ = ${mu0}, σ = ${sg} nota, n = ${n}, x̄ = ${xb}. Valore della statistica z?`,`H₀: μ = ${mu0}, σ = ${sg} известна, n = ${n}, x̄ = ${xb}. Значение статистики z?`,f2(z),fw(z,[(xb-mu0)/sg,(xb-mu0)*Math.sqrt(n)/sg/2,(xb-mu0)/(sg/n)],f2),
  `z = (x̄ − μ₀)/(σ/√n).`,`z = (x̄ − μ₀)/(σ/√n).`,
  `1) Calcoliamo l'errore standard della media: σ / √n = ${sg} / √${n} = ${sg} / ${Math.sqrt(n)} = ${f4(sg/Math.sqrt(n))}.\n2) La statistica z misura di quanti errori standard la media campionaria x̄ si discosta da μ₀:\nz = (${xb} − ${mu0}) / ${f4(sg/Math.sqrt(n))} = ${f2(z)}.`,
  `1) Считаем стандартную ошибку среднего: σ / √n = ${sg} / √${n} = ${sg} / ${Math.sqrt(n)} = ${f4(sg/Math.sqrt(n))}.\n2) Статистика z показывает, на сколько таких ошибок выборочное среднее x̄ отклонилось от гипотезы μ₀:\nz = (${xb} − ${mu0}) / ${f4(sg/Math.sqrt(n))} = ${f2(z)}.`)});

// ---- Targeted exam enhancements for §5, §6, §7 (R)
const psExtra=[
 [7,1,"In R, quale funzione restituisce la varianza campionaria corretta (divisa per n−1) di un vettore x?","В R какая функция возвращает исправленную выборочную дисперсию (деление на n−1) вектора x?",
  ["var(x)","sd(x)","mean(x)","median(x)"],
  "sd() è la deviazione standard (radice della varianza).","sd() — стандартное отклонение (корень из дисперсии).",
  "In R `var(x)` calcola s² = Σ(xᵢ − x̄)² / (n − 1); `sd(x)` calcola la radice quadrata s.",
  "В R `var(x)` считает s² = Σ(xᵢ − x̄)² / (n − 1), а `sd(x)` — корень s."],
 [7,1,"In R, cosa calcola `pnorm(q, mean = μ, sd = σ)`?","В R что вычисляет `pnorm(q, mean = μ, sd = σ)`?",
  ["La probabilità cumulata P(X ≤ q)","Il quantile (valore inverso)","Un numero casuale normale","La densità f(q)"],
  "Il prefisso p- sta per probability (CDF).","Префикс p- означает вероятность (функция распределения CDF).",
  "La convenzione di R è: `d*` = densità, `p*` = funzione di ripartizione P(X ≤ q), `q*` = quantile inverso, `r*` = campioni casuali.",
  "В R единое соглашение: `d*` — плотность, `p*` — CDF P(X ≤ q), `q*` — квантиль, `r*` — случайная выборка.",
  ["Кумулятивную вероятность P(X ≤ q)","Квантиль (обратную функцию)","Случайное нормальное число","Плотность f(q)"]],
 [7,2,"In R, quale comando esegue una regressione lineare di y rispetto a x?","В R какая команда строит линейную регрессию y по x?",
  ["lm(y ~ x)","cor(y, x)","t.test(y, x)","summary(x)"],
  "lm = linear model.","lm = линейная модель.",
  "`lm(y ~ x)` stima y = a + b·x. Con `summary(lm(y ~ x))` si vedono coefficienti, p-value e R².",
  "`lm(y ~ x)` оценивает модель y = a + b·x. Команда `summary(lm(y ~ x))` выводит коэффициенты, p-value и R²."],
 [6,2,"In un test d'ipotesi, l'errore di primo tipo (α) consiste nel…","В проверке гипотез ошибка первого рода (α) состоит в том, что…",
  ["Rifiutare H₀ quando H₀ è vera (falso positivo)","Non rifiutare H₀ quando H₀ è falsa","Calcolare male la media","Usare n troppo grande"],
  "α = falso allarme.","α = ложная тревога.",
  "Errore di tipo I (probabilità α): rifiutare H₀ vera. Errore di tipo II (probabilità β): non rifiutare H₀ falsa. La potenza del test è 1 − β.",
  "Ошибка I рода (α): отвергнуть верную H₀. Ошибка II рода (β): не отвергнуть ложную H₀. Мощность теста = 1 − β.",
  ["Отвергнуть H₀, когда она верна (ложноположительный результат)","Не отвергнуть H₀, когда она ложна","Ошибиться при расчёте среднего","Взять слишком большое n"]],
 [6,2,"Come varia la larghezza di un intervallo di confidenza se si passa dal 95% al 99% (a parità di n)?","Как изменится ширина доверительного интервала при переходе от 95% к 99% (при том же n)?",
  ["Aumenta (z passa da 1.96 a 2.58)","Diminuisce","Resta identica","Diventa zero"],
  "Per essere più sicuri serve una rete più larga.","Чтобы быть увереннее, нужна более широкая «сеть».",
  "Il margine di errore è z_(α/2) · σ/√n. Aumentando il livello di confidenza, z aumenta e l'intervallo si allarga. Per restringerlo serve aumentare n.",
  "Погрешность = z_(α/2) · σ/√n. При росте доверительной вероятности z растёт, интервал расширяется. Чтобы сузить его, нужно увеличить n.",
  ["Увеличится (z вырастет с 1.96 до 2.58)","Уменьшится","Не изменится","Станет равна нулю"]]
];
psExtra.forEach(x=>q.push(x));

QUIZ.add({id:"ps",q});
})();
