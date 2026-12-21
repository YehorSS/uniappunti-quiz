// Architettura degli Elaboratori — generated exercises with computed answers and step-by-step explanations.
(()=>{
const {r,int,pick,distinct,wrongs}=QUIZ.gen(4242),q=[];
const seen=new Set,add=(sec,lv,qi,qr,ok,wr,hi,hr,ei,er,oru)=>{if(seen.has(qi))return;seen.add(qi);q.push([sec,lv,qi,qr,[ok,...wr].map(String),hi,hr,ei,er,oru])}; // random draws can repeat
const times=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const num=(ok,c,min=-Infinity)=>wrongs(ok,[...c,ok+1,ok-1,ok+2,ok-2,ok+3,ok+4,ok+5].filter(x=>x>=min));
// round to d decimals and print without trailing zeros
const fx=(x,d=2)=>String(+x.toFixed(d));
const fw=(ok,c)=>wrongs(fx(ok),c.map(v=>fx(v)).concat([fx(ok*1.25),fx(ok*0.8),fx(ok*2),fx(ok/2),fx(ok+1),fx(ok*1.5)]));
const J=(steps,k)=>steps.map(s=>s[k]).join("\n");
const SUP="⁰¹²³⁴⁵⁶⁷⁸⁹",pw2=e=>"2"+String(e).split("").map(c=>SUP[c]).join("");

// ---- Hamming
const kFor=N=>{let k=1;while(2**k-1<N+k)k++;return k};
function encode(d){const N=d.length,k=kFor(N),n=N+k,c=Array(n+1).fill(0),isP=i=>(i&(i-1))===0;let j=0;
 for(let i=1;i<=n;i++)if(!isP(i))c[i]=d[j++];
 const info={};for(let p=1;p<=n;p<<=1){const pos=[];let x=0;for(let i=1;i<=n;i++)if(i!==p&&(i&p)){pos.push(i);x^=c[i]}c[p]=x;info[p]={pos,bits:pos.map(i=>c[i]),x}}
 return{c,n,k,info}}
const bits=a=>a.join("");
const layout=(n)=>{const isP=i=>(i&(i-1))===0;let j=0;return Array.from({length:n},(_,i)=>isP(i+1)?"C"+(i+1):"d"+(++j)).join(" ")};
// k for N
[1,2,3,4,5,6,7,8,9,10,11,12,16,20,26,32].forEach((N,t)=>{const k=kFor(N);
 const tries=[];for(let kk=1;kk<=k;kk++)tries.push([`k=${kk}: 2^${kk}−1 = ${2**kk-1} ≥ ${N}+${kk} = ${N+kk}? ${2**kk-1>=N+kk?"sì ✓":"no"}`,`k=${kk}: 2^${kk}−1 = ${2**kk-1} ≥ ${N}+${kk} = ${N+kk}? ${2**kk-1>=N+kk?"да ✓":"нет"}`]);
 add(7,t<8?1:2,`Codice di Hamming per ${N} bit di dati: quanti bit di controllo servono?`,`Код Хэмминга для ${N} бит данных: сколько нужно контрольных бит?`,k,num(k,[k-1,k+1,Math.ceil(Math.log2(N))],1),
  `Il più piccolo k con 2ᵏ − 1 ≥ N + k.`,`Наименьшее k с 2ᵏ − 1 ≥ N + k.`,
  `Si prova k = 1, 2, 3… finché vale 2ᵏ − 1 ≥ N + k:\n${J(tries,0)}\nQuindi k = ${k}, parola totale ${N+k} bit.`,
  `Пробуем k = 1, 2, 3…, пока не выполнится 2ᵏ − 1 ≥ N + k:\n${J(tries,1)}\nЗначит k = ${k}, всего ${N+k} бит.`)});
// parity bit
times(10,t=>{const d=Array.from({length:int(6,9)},()=>int(0,1)),ones=d.filter(x=>x).length,ok=ones%2;
 add(7,1,`Bit di parità pari per la parola ${bits(d)}?`,`Бит чётности (до чётного) для слова ${bits(d)}?`,ok,[1-ok,"Non si può calcolare","Dipende dalla posizione"],
  `Conta gli 1.`,`Посчитай единицы.`,
  `Gli 1 sono ${ones} (${ones%2?"dispari":"pari"}). Il bit di parità deve rendere PARI il totale: ${ones%2?"aggiungo 1":"aggiungo 0"}. Parola trasmessa: ${bits(d)}${ok}.`,
  `Единиц ${ones} (${ones%2?"нечётно":"чётно"}). Бит чётности должен сделать общее число ЧЁТНЫМ: ${ones%2?"добавляем 1":"добавляем 0"}. Передаём: ${bits(d)}${ok}.`,
  [String(ok),String(1-ok),"Нельзя посчитать","Зависит от позиции"])});
// value of one control bit
times(20,t=>{const N=pick([4,7,8]),d=Array.from({length:N},()=>int(0,1)),{n,info}=encode(d),ps=[1,2,4,8].filter(p=>p<=n),p=pick(ps),I=info[p];
 add(7,2,`Hamming, parola di dati ${bits(d)} (d1 è il bit più a sinistra). Quanto vale C${p}?`,`Хэмминг, слово данных ${bits(d)} (d1 — самый левый бит). Чему равен C${p}?`,I.x,[1-I.x,"Non si può calcolare","Dipende dagli altri controlli"],
  `C${p} = XOR delle posizioni con il bit «${p}» acceso.`,`C${p} = XOR позиций, где включён бит «${p}».`,
  `Disposizione (posizioni 1…${n}): ${layout(n)}.\nC${p} controlla le posizioni ${I.pos.join(", ")} (quelle che contengono ${p} nella scomposizione in potenze di 2).\nBit in quelle posizioni: ${I.bits.join(" ⊕ ")} → numero di 1 = ${I.bits.filter(b=>b).length} → C${p} = ${I.x}.`,
  `Расстановка (позиции 1…${n}): ${layout(n)}.\nC${p} следит за позициями ${I.pos.join(", ")} (в их разложении на степени двойки есть ${p}).\nБиты на этих позициях: ${I.bits.join(" ⊕ ")} → единиц ${I.bits.filter(b=>b).length} → C${p} = ${I.x}.`,
  [String(I.x),String(1-I.x),"Нельзя посчитать","Зависит от других контрольных"])});
// full codeword
const flip=(a,i)=>a.map((x,j)=>j===i?1-x:x);
times(16,t=>{const N=t<8?4:7,d=Array.from({length:N},()=>int(0,1)),{c,n,info}=encode(d),cw=bits(c.slice(1));
 const ps=Object.keys(info).map(Number);
 const st=ps.map(p=>[`C${p}: posizioni ${info[p].pos.join(",")} → ${info[p].bits.join("⊕")} = ${info[p].x}`,`C${p}: позиции ${info[p].pos.join(",")} → ${info[p].bits.join("⊕")} = ${info[p].x}`]);
 const bad1=bits(flip(c.slice(1),0)),bad2=bits(flip(c.slice(1),1)),noC=bits(c.slice(1).map((x,i)=>ps.includes(i+1)?0:x)),dataFirst=bits(d)+ps.map(p=>info[p].x).join("");
 add(7,3,`Hamming: codifica la parola ${bits(d)} (d1 = bit più a sinistra). Parola di codice (posizione 1 a sinistra)?`,`Хэмминг: закодируй слово ${bits(d)} (d1 — самый левый бит). Кодовое слово (позиция 1 слева)?`,cw,
  wrongs(cw,[bad1,bad2,noC,dataFirst,bits(flip(c.slice(1),2))]),
  `Controlli nelle posizioni 1, 2, 4${n>=8?", 8":""}; dati nelle altre.`,`Контрольные на позициях 1, 2, 4${n>=8?", 8":""}; данные на остальных.`,
  `1) Disposizione: ${layout(n)}.\n2) Metto i dati nelle posizioni non potenze di 2.\n3) Calcolo i controlli:\n${J(st,0)}\n4) Parola di codice: ${cw}.`,
  `1) Расстановка: ${layout(n)}.\n2) Данные — на позиции, не являющиеся степенями двойки.\n3) Считаем контрольные:\n${J(st,1)}\n4) Кодовое слово: ${cw}.`)});
// syndrome → error position
times(20,t=>{const N=t<10?4:7,d=Array.from({length:N},()=>int(0,1)),{c,n}=encode(d),e=int(1,n),rc=c.slice();rc[e]=1-rc[e];
 const st=[];let syn=0;for(let p=1;p<=n;p<<=1){let x=0;const pos=[];for(let i=1;i<=n;i++)if(i!==p&&(i&p)){pos.push(i);x^=rc[i]}const bad=x!==rc[p];if(bad)syn+=p;
  st.push([`C${p}: ricalcolato ${pos.map(i=>rc[i]).join("⊕")} = ${x}, ricevuto ${rc[p]} → ${bad?"NON torna → 1":"torna → 0"}`,`C${p}: пересчитан ${pos.map(i=>rc[i]).join("⊕")} = ${x}, принят ${rc[p]} → ${bad?"НЕ сошлось → 1":"сошлось → 0"}`])}
 const ps=[];for(let p=1;p<=n;p<<=1)if(syn&p)ps.push(p);
 add(7,3,`Hamming (${N} bit di dati, controlli in 1, 2, 4${n>=8?", 8":""}). Ricevuto ${bits(rc.slice(1))} (posizione 1 a sinistra), con un errore singolo. In quale posizione è l'errore?`,`Хэмминг (${N} бит данных, контрольные на 1, 2, 4${n>=8?", 8":""}). Принято ${bits(rc.slice(1))} (позиция 1 слева), одна ошибка. В какой позиции ошибка?`,syn,
  num(syn,[n+1-syn,syn^1,syn^2,syn^4].filter(x=>x>=1&&x<=n),1),
  `Ricalcola ogni controllo; la sindrome in binario è la posizione.`,`Пересчитай каждый контроль; синдром в двоичном — это позиция.`,
  `Disposizione: ${layout(n)}.\n${J(st,0)}\nSindrome = ${ps.join(" + ")} = ${syn} → errore in posizione ${syn}: si inverte quel bit.`,
  `Расстановка: ${layout(n)}.\n${J(st,1)}\nСиндром = ${ps.join(" + ")} = ${syn} → ошибка в позиции ${syn}: этот бит инвертируем.`)});

// ---- Cache address split
const size=e=>e>=30?`${2**(e-30)} GB`:e>=20?`${2**(e-20)} MB`:e>=10?`${2**(e-10)} KB`:`${2**e} B`;
times(36,t=>{const a=pick([16,20,24,28,30,32]),b=pick([2,3,4,5,6]),c=Math.min(a-4,pick([10,12,13,14,15,16])),way=pick([1,1,2,4,8,"full"]);
 const lines=c-b,setBits=way==="full"?0:lines-Math.log2(way),tag=a-b-setBits;
 const field=pick(way==="full"?["tag","parola"]:["tag","linea","parola"]),ok=field==="tag"?tag:field==="parola"?b:setBits;
 const mode=way==="full"?["completamente associativa","полностью ассоциативный"]:way===1?["a indirizzamento diretto","с прямым отображением"]:[`associativa a ${way} vie`,`наборно-ассоциативный, ${way} линии в наборе`];
 const fname=field==="linea"&&way!==1?["set","set (набор)"]:field==="linea"?["linea","linea (линия)"]:field==="tag"?["tag","tag"]:["parola","parola (слово)"];
 const stI=[`Indirizzo: RAM ${size(a)} = 2^${a} byte → ${a} bit.`,`Parola: blocco ${2**b} B = 2^${b} → ${b} bit.`,
  way==="full"?`Completamente associativa: niente campo linea.`:way===1?`Linee: ${size(c)} / ${2**b} B = 2^${c}/2^${b} = 2^${lines} → linea ${lines} bit.`:`Linee 2^${lines}; insiemi = 2^${lines}/${way} = 2^${setBits} → set ${setBits} bit.`,
  `Tag = ${a} − ${b}${way==="full"?"":" − "+setBits} = ${tag} bit.`];
 const stR=[`Адрес: RAM ${size(a)} = 2^${a} байт → ${a} бит.`,`Parola: блок ${2**b} Б = 2^${b} → ${b} бит.`,
  way==="full"?`Полностью ассоциативный: поля линии нет.`:way===1?`Линий: ${size(c)} / ${2**b} Б = 2^${c}/2^${b} = 2^${lines} → linea ${lines} бит.`:`Линий 2^${lines}; наборов = 2^${lines}/${way} = 2^${setBits} → set ${setBits} бит.`,
  `Tag = ${a} − ${b}${way==="full"?"":" − "+setBits} = ${tag} бит.`];
 add(5,t<12?2:3,`RAM ${size(a)} indirizzata al byte, cache ${size(c)}, blocco ${2**b} byte, cache ${mode[0]}. Quanti bit ha il campo ${fname[0]}?`,`RAM ${size(a)} с побайтовой адресацией, кэш ${size(c)}, блок ${2**b} байт, кэш ${mode[1]}. Сколько бит в поле ${fname[1]}?`,ok,
  num(ok,[tag,b,setBits,lines,a-b,a-lines].filter(x=>x>0),1),
  `Ricetta: bit indirizzo → parola → linea/set → tag = il resto.`,`Рецепт: биты адреса → parola → linea/set → tag = остаток.`,
  `${stI.join("\n")}\nRisposta (${fname[0]}): ${ok}.`,`${stR.join("\n")}\nОтвет (${fname[1]}): ${ok}.`)});
times(10,t=>{const L=pick([8,16,32,64,128]),B=int(L,L*20),ok=B%L;
 add(5,t<5?1:2,`Cache diretta con ${L} linee. In quale linea va il blocco di memoria numero ${B}?`,`Кэш с прямым отображением, ${L} линий. В какую линию попадёт блок памяти номер ${B}?`,ok,
  num(ok,[Math.floor(B/L),(ok+1)%L,(ok+L-1)%L,L-ok].filter(x=>x>=0&&x<L),0),
  `Linea = blocco mod numero di linee.`,`Линия = блок mod число линий.`,
  `${B} / ${L} = ${Math.floor(B/L)} con resto ${ok}. Il resto (mod) è la linea: ${B} mod ${L} = ${ok}. (Il quoziente ${Math.floor(B/L)} finisce nel tag.)`,
  `${B} / ${L} = ${Math.floor(B/L)}, остаток ${ok}. Остаток (mod) — номер линии: ${B} mod ${L} = ${ok}. (Частное ${Math.floor(B/L)} идёт в tag.)`)});
times(6,()=>{const L=pick([16,32,64]),bs=pick([4,8,16]),addr=int(bs*L,bs*L*30),blk=Math.floor(addr/bs),ok=blk%L;
 add(5,3,`Cache diretta: ${L} linee, blocchi da ${bs} byte. L'indirizzo (in byte) ${addr} in quale linea finisce?`,`Кэш с прямым отображением: ${L} линий, блоки по ${bs} байт. В какую линию попадёт адрес (в байтах) ${addr}?`,ok,
  num(ok,[addr%L,blk,(ok+1)%L,Math.floor(blk/L)%L].filter(x=>x>=0&&x<L),0),
  `Prima trova il numero di blocco, poi mod linee.`,`Сначала номер блока, потом mod числа линий.`,
  `1) Numero di blocco = ⌊${addr} / ${bs}⌋ = ${blk}.\n2) Linea = ${blk} mod ${L} = ${ok}.`,`1) Номер блока = ⌊${addr} / ${bs}⌋ = ${blk}.\n2) Линия = ${blk} mod ${L} = ${ok}.`)});

// ---- Bus address lines
[16,20,24,30,32].forEach(n=>{add(2,1,`Un bus con ${n} linee di indirizzo può indirizzare quante celle?`,`Шина с ${n} линиями адреса может адресовать сколько ячеек?`,`${pw2(n)} = ${size(n).replace(" B","").replace("KB","K").replace("MB","M").replace("GB","G")}`,
 [`${n}²`,`${2*n}`,`${pw2(n-1)}`],`Ogni linea è un bit dell'indirizzo.`,`Каждая линия — бит адреса.`,
 `Con n bit si scrivono 2ⁿ numeri diversi (da 0 a 2ⁿ − 1), quindi 2^${n} indirizzi. 2^10 = 1K, 2^20 = 1M, 2^30 = 1G → 2^${n} = ${size(n).replace(" B","").replace("KB","K").replace("MB","M").replace("GB","G")}.`,
 `n битами можно записать 2ⁿ разных чисел (от 0 до 2ⁿ − 1), значит 2^${n} адресов. 2^10 = 1K, 2^20 = 1M, 2^30 = 1G → 2^${n} = ${size(n).replace(" B","").replace("KB","K").replace("MB","M").replace("GB","G")}.`)});
[[16,"64 KB"],[20,"1 MB"],[24,"16 MB"],[28,"256 MB"],[32,"4 GB"]].forEach(([n,s])=>add(2,2,`Quante linee di indirizzo servono per indirizzare ${s} di memoria (indirizzata al byte)?`,`Сколько линий адреса нужно, чтобы адресовать ${s} памяти (побайтово)?`,n,num(n,[n-10,n+1,n-1],1),
 `Scrivi la dimensione come potenza di 2.`,`Запиши размер как степень двойки.`,
 `${s} = ${s.split(" ")[0]} × ${s.includes("GB")?"2^30":s.includes("MB")?"2^20":"2^10"} = 2^${n} byte. Servono n bit con 2ⁿ ≥ 2^${n} → ${n} linee.`,
 `${s} = ${s.split(" ")[0]} × ${s.includes("GB")?"2^30":s.includes("MB")?"2^20":"2^10"} = 2^${n} байт. Нужно n бит с 2ⁿ ≥ 2^${n} → ${n} линий.`));

// ---- Performance
times(12,()=>{const I=pick([1,2,3,4,5,6,8]),e=pick([8,9]),CPI=pick([1,1.5,2,2.5,3,4]),f=pick([1,1.5,2,2.5,3,4]);
 const T=I*10**e*CPI/(f*1e9);
 add(3,2,`Programma di ${I}·10${e===8?"⁸":"⁹"} istruzioni, CPI = ${CPI}, clock ${f} GHz. Tempo di CPU in secondi?`,`Программа из ${I}·10${e===8?"⁸":"⁹"} инструкций, CPI = ${CPI}, частота ${f} GHz. Время CPU в секундах?`,fx(T,3),
  wrongs(fx(T,3),[fx(I*10**e*f/(CPI*1e9),3),fx(I*10**e/(CPI*f*1e9),3),fx(T*10,3),fx(T/10,3),fx(T*2,3),fx(T/2,3)]),
  `T = istruzioni × CPI / f.`,`T = инструкции × CPI / f.`,
  `T = (${I}·10${e===8?"⁸":"⁹"} × ${CPI}) / (${f}·10⁹) = ${fx(I*10**e*CPI/1e9,3)}·10⁹ / ${f}·10⁹ = ${fx(T,3)} s.\nCicli totali = istruzioni × CPI; ogni ciclo dura 1/f.`,
  `T = (${I}·10${e===8?"⁸":"⁹"} × ${CPI}) / (${f}·10⁹) = ${fx(I*10**e*CPI/1e9,3)}·10⁹ / ${f}·10⁹ = ${fx(T,3)} с.\nВсего тактов = инструкции × CPI; каждый такт длится 1/f.`)});
times(10,()=>{const f=pick([500,800,1000,1200,1600,2000,2400,3000]),CPI=pick([1,1.25,1.5,2,2.5,4]),ok=f/CPI;
 add(3,2,`Clock ${f} MHz, CPI medio ${CPI}. Quanti MIPS?`,`Частота ${f} MHz, средний CPI ${CPI}. Сколько MIPS?`,fx(ok),fw(ok,[f*CPI,f,CPI*1000/f]),
  `MIPS = f(MHz) / CPI.`,`MIPS = f(MHz) / CPI.`,
  `In un secondo ci sono ${f} milioni di cicli; ogni istruzione ne usa in media ${CPI}. Quindi istruzioni al secondo = ${f}/${CPI} = ${fx(ok)} milioni → ${fx(ok)} MIPS.`,
  `За секунду ${f} миллионов тактов; инструкция в среднем тратит ${CPI}. Инструкций в секунду = ${f}/${CPI} = ${fx(ok)} миллионов → ${fx(ok)} MIPS.`)});
times(12,t=>{const f=pick([0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9]),k=pick([2,3,4,5,10]),ok=1/((1-f)+f/k);
 add(3,t<6?2:3,`Amdahl: una parte che occupa il ${f*100}% del tempo viene accelerata di ${k} volte. Speedup totale?`,`Амдал: часть, занимающая ${f*100}% времени, ускорена в ${k} раз. Общее ускорение?`,fx(ok),
  fw(ok,[k,f*k,1/(1-f),1+f*(k-1),k*(1-f)+f]),
  `1 / ((1 − f) + f/k).`,`1 / ((1 − f) + f/k).`,
  `f = ${f}, k = ${k}.\nParte non accelerata: 1 − f = ${fx(1-f)}.\nParte accelerata: f/k = ${f}/${k} = ${fx(f/k,4)}.\nSpeedup = 1 / (${fx(1-f)} + ${fx(f/k,4)}) = 1 / ${fx(1-f+f/k,4)} ≈ ${fx(ok)}.\nNota: anche con k infinito non si supera 1/${fx(1-f)} = ${fx(1/(1-f))}.`,
  `f = ${f}, k = ${k}.\nНеускоренная часть: 1 − f = ${fx(1-f)}.\nУскоренная: f/k = ${f}/${k} = ${fx(f/k,4)}.\nSpeedup = 1 / (${fx(1-f)} + ${fx(f/k,4)}) = 1 / ${fx(1-f+f/k,4)} ≈ ${fx(ok)}.\nЗаметь: даже при бесконечном k больше 1/${fx(1-f)} = ${fx(1/(1-f))} не получить.`)});
[0.5,0.6,0.75,0.8,0.9,0.95].forEach(f=>{const ok=1/(1-f);add(3,3,`Amdahl: si accelera all'infinito una parte che occupa il ${f*100}% del tempo. Speedup massimo?`,`Амдал: часть, занимающую ${f*100}% времени, ускорили бесконечно. Максимальное ускорение?`,fx(ok),
 fw(ok,[1/f,f*10,100]),`Con k → ∞, f/k → 0.`,`При k → ∞, f/k → 0.`,
 `Speedup = 1 / ((1 − f) + f/k). Con k infinito f/k = 0 → Speedup = 1/(1 − f) = 1/${fx(1-f)} = ${fx(ok)}. Resta il tempo della parte non accelerata.`,
 `Speedup = 1 / ((1 − f) + f/k). При бесконечном k f/k = 0 → Speedup = 1/(1 − f) = 1/${fx(1-f)} = ${fx(ok)}. Остаётся время неускоренной части.`)});

// ---- Pipeline
times(10,()=>{const k=int(3,8),n=pick([10,20,50,100,200]),ok=k+n-1;
 add(12,2,`Pipeline a ${k} stadi (1 ciclo ciascuno), ${n} istruzioni senza conflitti. Quanti cicli servono?`,`Конвейер на ${k} этапов (по 1 такту), ${n} инструкций без конфликтов. Сколько тактов?`,ok,num(ok,[n*k,n+k,n,k*(n-1)],1),
  `La prima impiega ${k} cicli, poi una per ciclo.`,`Первая — ${k} тактов, потом по одной за такт.`,
  `La prima istruzione esce dopo ${k} cicli. Le altre ${n-1} escono una per ciclo. Totale ${k} + ${n-1} = ${ok} cicli (senza pipeline: ${n}·${k} = ${n*k}).`,
  `Первая инструкция выходит через ${k} тактов. Остальные ${n-1} — по одной за такт. Итого ${k} + ${n-1} = ${ok} (без конвейера: ${n}·${k} = ${n*k}).`)});
times(10,t=>{const k=int(3,8),n=pick([10,20,50,100,1000]),ok=n*k/(k+n-1);
 add(12,t<5?2:3,`Pipeline a ${k} stadi, ${n} istruzioni. Speedup rispetto all'esecuzione senza pipeline?`,`Конвейер на ${k} этапов, ${n} инструкций. Ускорение по сравнению с выполнением без конвейера?`,fx(ok),
  fw(ok,[k,n/k,(k+n-1)/k,n*k/(n+k)]),
  `Speedup = n·k / (k + n − 1).`,`Speedup = n·k / (k + n − 1).`,
  `Senza pipeline: n·k = ${n}·${k} = ${n*k} cicli.\nCon pipeline: k + n − 1 = ${k+n-1} cicli.\nSpeedup = ${n*k} / ${k+n-1} ≈ ${fx(ok)} (tende a k = ${k} per n grande).`,
  `Без конвейера: n·k = ${n}·${k} = ${n*k} тактов.\nС конвейером: k + n − 1 = ${k+n-1} тактов.\nSpeedup = ${n*k} / ${k+n-1} ≈ ${fx(ok)} (при большом n стремится к k = ${k}).`)});

// ---- Disk
[3600,4200,5400,7200,10000,12000,15000].forEach((rpm,t)=>{const rps=rpm/60,ok=1000/(2*rps);
 add(8,2,`Disco a ${rpm} giri/minuto. Latenza rotazionale media in ms?`,`Диск ${rpm} об/мин. Средняя задержка вращения в мс?`,fx(ok),fw(ok,[1000/rps,rpm/60,ok/2]),
  `Mezzo giro.`,`Пол-оборота.`,
  `${rpm} giri/min ÷ 60 = ${fx(rps)} giri/s.\nUn giro dura 1/${fx(rps)} s = ${fx(1000/rps)} ms.\nIn media si aspetta mezzo giro: ${fx(1000/rps)}/2 = ${fx(ok)} ms.`,
  `${rpm} об/мин ÷ 60 = ${fx(rps)} об/с.\nОдин оборот — 1/${fx(rps)} с = ${fx(1000/rps)} мс.\nВ среднем ждём пол-оборота: ${fx(1000/rps)}/2 = ${fx(ok)} мс.`)});
times(6,()=>{const rpm=pick([5400,7200,10000,15000]),seek=pick([3,4,5,6,8,9]),rps=rpm/60,lat=1000/(2*rps),ok=seek+lat;
 add(8,3,`Disco a ${rpm} rpm, seek medio ${seek} ms. Tempo medio prima di iniziare a leggere (seek + latenza) in ms?`,`Диск ${rpm} об/мин, средний seek ${seek} мс. Среднее время до начала чтения (seek + задержка) в мс?`,fx(ok),
  fw(ok,[seek+1000/rps,seek,lat,seek*2]),`Seek + mezzo giro.`,`Seek + пол-оборота.`,
  `Latenza media = mezzo giro = 1000 / (2 · ${rpm}/60) = ${fx(lat)} ms.\nTotale = ${seek} + ${fx(lat)} = ${fx(ok)} ms.`,`Средняя задержка = пол-оборота = 1000 / (2 · ${rpm}/60) = ${fx(lat)} мс.\nИтого = ${seek} + ${fx(lat)} = ${fx(ok)} мс.`)});

// ---- Addressing modes
const modes={diretto:["diretto","прямая"],indiretto:["indiretto","косвенная"],indicizzato:["indicizzato","индексная"],immediato:["immediato","непосредственная"]};
times(16,t=>{const A=int(100,999),M=int(1000,9999),R=int(100,50000),m=pick(Object.keys(modes));
 const ok=m==="diretto"?A:m==="indiretto"?M:m==="indicizzato"?A+R:A;
 const what=m==="immediato"?["l'operando","операнд"]:["l'indirizzo effettivo EA","эффективный адрес EA"];
 const ex={diretto:[`Diretto: il campo È l'indirizzo → EA = A = ${A}.`,`Прямая: поле И ЕСТЬ адрес → EA = A = ${A}.`],
  indiretto:[`Indiretto: nella cella A c'è l'indirizzo → EA = (A) = contenuto della cella ${A} = ${M}.`,`Косвенная: в ячейке A лежит адрес → EA = (A) = содержимое ячейки ${A} = ${M}.`],
  indicizzato:[`Indicizzato: EA = A + (indice) = ${A} + ${R} = ${A+R}.`,`Индексная: EA = A + (индекс) = ${A} + ${R} = ${A+R}.`],
  immediato:[`Immediato: l'operando è il campo stesso → ${A} (nessun accesso in memoria).`,`Непосредственная: операнд — само поле → ${A} (без обращения к памяти).`]}[m];
 add(10,t<6?1:2,`Campo indirizzo A = ${A}; la cella ${A} contiene ${M}; il registro indice contiene ${R}. Indirizzamento ${modes[m][0]}: quanto vale ${what[0]}?`,`Поле адреса A = ${A}; ячейка ${A} содержит ${M}; индексный регистр содержит ${R}. Адресация ${modes[m][1]}: чему равен ${what[1]}?`,ok,
  wrongs(ok,[A,M,A+R,R,M+R]),`(X) = contenuto di X.`,`(X) — содержимое X.`,
  `${ex[0]}\nRiassunto: diretto ${A}, indiretto ${M}, indicizzato ${A+R}.`,`${ex[1]}\nИтого: прямая ${A}, косвенная ${M}, индексная ${A+R}.`)});

// ---- RAID parity
times(8,()=>{const D=Array.from({length:3},()=>int(0,15)),P=D[0]^D[1]^D[2],lost=int(0,2),b4=x=>x.toString(2).padStart(4,"0");
 const others=D.filter((_,i)=>i!==lost),ok=b4(D[lost]);
 add(8,3,`RAID 5: blocchi D1 = ${lost===0?"???":b4(D[0])}, D2 = ${lost===1?"???":b4(D[1])}, D3 = ${lost===2?"???":b4(D[2])}, parità P = ${b4(P)}. Il disco di D${lost+1} si è rotto. Quanto valeva D${lost+1}?`,`RAID 5: блоки D1 = ${lost===0?"???":b4(D[0])}, D2 = ${lost===1?"???":b4(D[1])}, D3 = ${lost===2?"???":b4(D[2])}, чётность P = ${b4(P)}. Диск D${lost+1} сломался. Чему был равен D${lost+1}?`,ok,
  wrongs(ok,[b4(others[0]^others[1]),b4(~D[lost]&15),b4(P),b4(others[0]),b4(D[lost]^1),b4(D[lost]^8)]),
  `XOR di tutti gli altri blocchi (dati + parità).`,`XOR всех остальных блоков (данные + чётность).`,
  `P = D1 ⊕ D2 ⊕ D3, quindi il blocco perso = XOR di tutto il resto, bit per bit (1 se il numero di 1 è dispari):\n${b4(others[0])} ⊕ ${b4(others[1])} ⊕ ${b4(P)} = ${ok}.`,
  `P = D1 ⊕ D2 ⊕ D3, значит потерянный блок = XOR всего остального, побитно (1, если единиц нечётно):\n${b4(others[0])} ⊕ ${b4(others[1])} ⊕ ${b4(P)} = ${ok}.`)});

// ---- Targeted exam enhancements for thin sections (§1, §4, §6, §9, §11)
const archExtra=[
 [1,2,"Nel ciclo di fetch-decode-execute, quale registro contiene l'indirizzo della prossima istruzione da prelevare?","В цикле fetch-decode-execute какой регистр хранит адрес следующей инструкции?",
  ["PC (Program Counter)","IR (Instruction Register)","MAR (Memory Address Register)","SP (Stack Pointer)"],
  "È il «contatore di programma».","Это «счётчик команд».",
  "Il PC punta sempre alla prossima istruzione da eseguire. L'IR contiene l'istruzione appena prelevata; il MAR l'indirizzo di una cella di memoria durante un accesso.",
  "PC всегда указывает на следующую инструкцию. IR хранит уже загруженную команду, MAR — адрес текущего обращения к памяти."],
 [1,2,"Che cosa accade esattamente quando arriva un interrupt mentre la CPU esegue un programma?","Что происходит при прерывании (interrupt), пока CPU выполняет программу?",
  ["La CPU finisce l'istruzione corrente, salva PC e PSW, e salta all'ISR","La CPU spegne subito l'alimentazione","La CPU cancella la RAM","L'interrupt viene sempre ignorato fino al riavvio"],
  "Salva lo stato per poter riprendere da dove aveva lasciato.","Сохраняет состояние, чтобы потом вернуться в ту же точку.",
  "A fine ciclo dell'istruzione corrente la CPU salva PC e stato (PSW) sullo stack, poi carica il PC con l'indirizzo della routine di gestione (ISR). Al termine (IRET) ripristina lo stato e riprende.",
  "В конце текущей инструкции CPU сохраняет PC и PSW на стек и переходит к обработчику прерывания (ISR). После завершения (IRET) состояние восстанавливается и программа продолжается.",
  ["CPU завершает текущую команду, сохраняет PC и PSW и переходит к ISR","CPU немедленно выключает питание","CPU очищает RAM","Прерывание всегда игнорируется до перезагрузки"]],
 [4,1,"Qual è il principio di località temporale nella gerarchia di memoria?","В чём принцип временной локальности в иерархии памяти?",
  ["Un dato usato di recente sarà probabilmente riusato presto","Dati vicini in memoria vengono usati insieme","La RAM è più veloce dei registri","I file grandi stanno sempre in cache L1"],
  "«Temporale» riguarda il tempo: ripetere lo stesso accesso.","«Временная» связана со временем: повторное обращение к тому же адресу.",
  "La località temporale dice che un indirizzo acceduto ora (es. una variabile contatore di ciclo) verrà probabilmente riutilizzato a breve. La località spaziale riguarda indirizzi vicini (es. elementi di un array).",
  "Временная локальность: к недавно использованным данным (напр. счётчик цикла) скоро обратятся снова. Пространственная: к соседним адресам (напр. элементы массива).",
  ["Недавно использованные данные, вероятно, скоро понадобятся снова","Соседние данные используются вместе","RAM быстрее регистров","Большие файлы всегда лежат в кэше L1"]],
 [4,2,"Con hit ratio h = 0.9, cache L1 = 2 ns, RAM = 50 ns (accesso in sequenza), tempo medio di accesso?","При hit ratio h = 0.9, L1 = 2 нс, RAM = 50 нс (последовательный доступ), среднее время доступа?",
  ["7 ns","4.8 ns","50 ns","12 ns"],
  "Hit: 2 ns; miss: 2 + 50 ns.","Hit: 2 нс; miss: 2 + 50 нс.",
  "EMAT = t_cache + (1 − h) · t_RAM = 2 + 0.1 · 50 = 2 + 5 = 7 ns. (Equivalente a 0.9·2 + 0.1·52 = 7 ns.)",
  "EMAT = t_cache + (1 − h) · t_RAM = 2 + 0.1 · 50 = 2 + 5 = 7 нс. (Равно 0.9·2 + 0.1·52 = 7 нс.)"],
 [4,2,"Perché salendo verso la cima della gerarchia di memoria (SSD → RAM → Cache → Registri) la capacità diminuisce?","Почему при движении вверх по иерархии памяти (SSD → RAM → Cache → Регистры) объём уменьшается?",
  ["Perché la memoria più veloce costa molto di più per bit e occupa più area/energia","Perché la CPU non può indirizzare più di 1 KB","Perché la SRAM non può essere prodotta","Per legge internazionale"],
  "Trade-off velocità / costo per bit / capacità.","Компромисс скорость / цена за бит / объём.",
  "SRAM e registri richiedono più transistor per bit (es. 6 transistor per cella SRAM contro 1 transistor + 1 condensatore per DRAM): costano molto di più e scaldano di più.",
  "SRAM и регистры требуют больше транзисторов на бит (6 транзисторов в SRAM против 1 транзистора + 1 конденсатора в DRAM), поэтому они дороже и горячее.",
  ["Самая быстрая память намного дороже за бит и требует больше площади/энергии","CPU не может адресовать больше 1 КБ","SRAM невозможно произвести","Так требуют стандарты"]],
 [6,1,"Qual è la differenza principale tra SRAM e DRAM?","В чём главное отличие SRAM от DRAM?",
  ["SRAM è più veloce e non richiede refresh (usata in cache); DRAM è più densa ed economica e richiede refresh (RAM principale)","DRAM è non volatile come la ROM","SRAM usa condensatori che si scaricano","Non c'è alcuna differenza"],
  "Static vs Dynamic.","Статическая против динамической.",
  "La SRAM usa flip-flop (mantiene il dato finché c'è corrente, niente refresh, costosa → cache). La DRAM usa condensatori (si scaricano e vanno rinfrescati periodicamente, economica e compatta → RAM).",
  "SRAM построена на триггерах (быстрая, без refresh, дорогая → кэш). DRAM — на конденсаторах (требует refresh, дешёвая и плотная → основная память).",
  ["SRAM быстрее и не требует refresh (кэш); DRAM плотнее, дешевле и требует refresh (RAM)","DRAM энергонезависима, как ROM","SRAM использует разряжающиеся конденсаторы","Разницы нет"]],
 [6,2,"Quale tipo di memoria conserva i dati anche senza alimentazione ed è tipicamente usata per il firmware/BIOS?","Какой тип памяти сохраняет данные без питания и обычно хранит firmware/BIOS?",
  ["ROM / Flash (non volatile)","DRAM","SRAM","Cache L1"],
  "Non volatile = sopravvive allo spegnimento.","Энергонезависимая = данные остаются после выключения.",
  "La ROM (e la moderna EEPROM/Flash) è non volatile: mantiene il codice di avvio (BIOS/UEFI) anche a computer spento.",
  "ROM (и современные EEPROM/Flash) энергонезависима: хранит загрузчик (BIOS/UEFI) даже при выключенном питании.",
  ["ROM / Flash (энергонезависимая)","DRAM","SRAM","Кэш L1"]],
 [6,2,"Una RAM da 64M × 8 bit quanti chip da 16M × 4 bit richiede?","Сколько микросхем 16M × 4 бита нужно для памяти 64M × 8 бит?",
  ["8 chip","4 chip","2 chip","16 chip"],
  "Moltiplica i fattori di profondità e di larghezza.","Перемножь множители по глубине и ширине.",
  "Profondità: 64M / 16M = 4 banchi. Larghezza: 8 / 4 = 2 chip per banco. Totale: 4 × 2 = 8 chip.",
  "По глубине: 64M / 16M = 4 банка. По ширине: 8 / 4 = 2 чипа на банк. Итого: 4 × 2 = 8 чипов."],
 [9,2,"Nel DMA (Direct Memory Access), quale vantaggio si ottiene rispetto al programmed I/O?","Какое преимущество даёт DMA (прямой доступ к памяти) по сравнению с программным I/O?",
  ["Il controller DMA trasferisce interi blocchi tra periferica e RAM liberando la CPU","La RAM non serve più","Il disco diventa veloce quanto la cache","Elimina del tutto i bus"],
  "La CPU dà solo l'ordine iniziale e riceve un interrupt a fine trasferimento.","CPU только запускает обмен и получает прерывание по завершении.",
  "Con il DMA la CPU programma indirizzo, dimensione e direzione, poi continua altro lavoro mentre il controller DMA sposta i dati in RAM rubando qualche ciclo di bus (cycle stealing).",
  "При DMA CPU задаёт адрес, размер и направление, а затем занимается другими задачами, пока контроллер DMA переносит блок прямо в RAM.",
  ["Контроллер DMA переносит целые блоки между устройством и RAM, освобождая CPU","RAM больше не нужна","Диск становится быстрым как кэш","Полностью убирает шины"]],
 [9,1,"Che cosa contiene tipicamente il registro PSW (Program Status Word)?","Что обычно хранится в регистре PSW (слово состояния программы)?",
  ["Flag di condizione (Z, N, C, V), bit di abilitazione interrupt e modalità utente/supervisore","L'intero programma sorgente","La tabella delle pagine","Solo l'ultimo carattere stampato"],
  "È il registro di «stato e flag» della CPU.","Это регистр «флагов и статуса» CPU.",
  "La PSW raccoglie i flag aritmetici (Zero, Negative, Carry, Overflow), il livello/abilitazione degli interrupt e la modalità di privilegio (user/kernel).",
  "PSW содержит арифметические флаги (Z, N, C, V), разрешение/маску прерываний и режим привилегий (user/kernel).",
  ["Флаги условий (Z, N, C, V), разрешение прерываний и режим user/kernel","Весь исходный код программы","Таблицу страниц","Только последний напечатанный символ"]],
 [11,1,"Quale caratteristica distingue un'architettura RISC da una CISC?","Какая особенность отличает архитектуру RISC от CISC?",
  ["RISC ha istruzioni semplici, di lunghezza fissa, architettura load/store e molti registri","RISC ha istruzioni più lunghe e variabili","RISC accede alla RAM in ogni istruzione ALU","CISC non può avere una pipeline"],
  "Reduced Instruction Set Computer.","Компьютер с сокращённым набором команд.",
  "Le CPU RISC usano istruzioni semplici e uniformi (più facili da mettere in pipeline in 1 ciclo) e operazioni aritmetiche solo su registri (load/store). Le CISC hanno istruzioni complesse a lunghezza variabile.",
  "RISC использует простые команды фиксированной длины (удобны для конвейера) и архитектуру load/store (ALU работает только с регистрами). У CISC сложные команды переменной длины.",
  ["RISC: простые команды фиксированной длины, load/store и много регистров","RISC: более длинные команды переменной длины","RISC обращается к RAM в каждой команде ALU","CISC не поддерживает конвейер"]],
 [11,2,"Quale vantaggio ha un'unità di controllo cablata (hardwired) rispetto a una microprogrammata?","Какое преимущество у аппаратного (hardwired) устройства управления перед микропрограммным?",
  ["È più veloce (solo porte logiche), anche se meno flessibile da modificare","È più facile da aggiornare cambiando un file","Richiede sempre più cicli di clock","Funziona solo per CISC"],
  "Hardware puro vs microcodice in ROM.","Чистая логика против микрокода в ROM.",
  "L'unità cablata genera i segnali di controllo direttamente con circuiti combinatori/sequenziali: è molto rapida (tipica dei RISC). Quella microprogrammata legge microistruzioni da una ROM di controllo: è più flessibile e adatta a istruzioni complesse (CISC).",
  "Аппаратное УУ формирует сигналы напрямую логическими схемами — оно быстрее (типично для RISC). Микропрограммное читает микрокод из ROM — гибче и удобнее для сложных команд (CISC).",
  ["Быстрее (чистая логика), но сложнее изменять","Проще обновлять правкой файла","Всегда требует больше тактов","Работает только в CISC"]]
];
archExtra.forEach(x=>q.push(x));

QUIZ.add({id:"arch",q});
})();
