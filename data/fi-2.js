// Fondamenti di Informatica — generated exercises with computed answers and step-by-step explanations.
(()=>{
const {r,int,pick,distinct,wrongs}=QUIZ.gen(31337),q=[];
const seen=new Set,add=(sec,lv,qi,qr,ok,wr,hi,hr,ei,er,oru)=>{if(seen.has(qi))return;seen.add(qi);q.push([sec,lv,qi,qr,[ok,...wr].map(String),hi,hr,ei,er,oru])}; // random draws can repeat
const times=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const num=(ok,c,min=0)=>wrongs(ok,[...c,ok+1,ok-1,ok+2,ok-2,ok+3,ok+4].filter(x=>x>=min));
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rstr=(n,al="01")=>Array.from({length:n},()=>al[int(0,al.length-1)]).join("");
const J=(steps,k)=>steps.map(s=>s[k]).join("\n");

// ---- random DFA over {0,1}
const ST="ABCD";
function dfa(){const n=4,d={};for(const s of ST)d[s]={0:pick(ST),1:pick(ST)};const fin=new Set(sh([...ST]).slice(0,int(1,2)));return{d,fin,
 txt:[...ST].map(s=>`${s}${s==="A"?"(iniz.)":""}${fin.has(s)?"*":""}: 0→${d[s][0]}, 1→${d[s][1]}`).join("; "),
 txtR:[...ST].map(s=>`${s}${s==="A"?"(нач.)":""}${fin.has(s)?"*":""}: 0→${d[s][0]}, 1→${d[s][1]}`).join("; ")}}
// transition table for the question text (rendered as a table by the app)
const dfaTab=(M,ru)=>["|"+(ru?"Состояние|по 0|по 1":"Stato|con 0|con 1")+"|",...[...ST].map(x=>`|${x==="A"?"→ ":""}${x}${M.fin.has(x)?" *":""}|${M.d[x][0]}|${M.d[x][1]}|`)].join("\n");
const run=(M,w)=>{let s="A";const path=["A"];for(const c of w){s=M.d[s][c];path.push(s)}return{s,path}};
times(62,t=>{const M=dfa(),w=rstr(int(4,7)),{s,path}=run(M,w),acc=M.fin.has(s);
 add(4,t<15?2:3,`Automa DFA (→ = stato iniziale, * = stato finale). Riga = stato attuale, colonna = simbolo letto, cella = nuovo stato:
${dfaTab(M)}
Si legge la stringa ${w} da sinistra a destra partendo da A. In quale stato si arriva alla fine?`,`Автомат DFA (→ — начальное состояние, * — финальное). Строка — текущее состояние, столбец — прочитанный символ, клетка — новое состояние:
${dfaTab(M,1)}
Читаем строку ${w} слева направо, начиная с A. В каком состоянии окажемся в конце?`,s,
  [...ST].filter(x=>x!==s),`Segui un simbolo alla volta partendo da A.`,`Иди по одному символу, начиная с A.`,
  `Partiamo dallo stato iniziale A e, per ogni simbolo di «${w}», leggiamo nella tabella la nuova riga:\n${path.map((x,i)=>i===0?x:`→(${w[i-1]}) ${x}`).join(" ")}.\nStato finale: ${s}${acc?" (ha * → stringa accettata)":" (senza * → stringa rifiutata)"}.`,
  `Начинаем с начального состояния A и для каждой цифры «${w}» смотрим в таблице, куда перейти:\n${path.map((x,i)=>i===0?x:`→(${w[i-1]}) ${x}`).join(" ")}.\nИтоговое состояние: ${s}${acc?" (помечено * → строка принята)":" (без * → строка отвергнута)"}.`)});
times(20,()=>{const M=dfa(),cands=Array.from({length:30},()=>rstr(int(3,6))),yes=cands.filter(w=>M.fin.has(run(M,w).s)),no=[...new Set(cands.filter(w=>!M.fin.has(run(M,w).s)))];
 if(!yes.length||no.length<3)return;const ok=yes[0],wr=no.slice(0,3);
 add(4,3,`Automa DFA (→ = iniziale, * = finale; riga = stato, colonna = simbolo letto, cella = nuovo stato):
${dfaTab(M)}
Una stringa è accettata se, letta tutta partendo da A, finisce in uno stato *. Quale stringa viene accettata?`,`Автомат DFA (→ — начальное, * — финальное; строка — состояние, столбец — символ, клетка — новое состояние):
${dfaTab(M,1)}
Строка принимается, если, прочитав её всю от A, мы оказываемся в состоянии *. Какая строка принимается?`,ok,wr,
  `Simula ogni stringa; accettata = finisce in uno stato *.`,`Прогони каждую строку; принята = заканчивается в состоянии *.`,
  `${ok}: ${run(M,ok).path.join("→")} → finale ✓.\n${wr.map(w=>`${w}: ${run(M,w).path.join("→")} ✗`).join("\n")}`,
  `${ok}: ${run(M,ok).path.join("→")} → финальное ✓.\n${wr.map(w=>`${w}: ${run(M,w).path.join("→")} ✗`).join("\n")}`)});
// ---- parity DFA (PP/DP/PD/DD)
times(15,()=>{const w=rstr(int(4,8));let z=0,o=0;const path=["PP"];for(const c of w){c==="0"?z^=1:o^=1;path.push((z?"D":"P")+(o?"D":"P"))}const ok=path[path.length-1];
 add(4,2,`DFA «parità di 0 e di 1» (stati PP, DP, PD, DD; prima lettera = zeri, seconda = uni; iniziale e finale PP). Stato dopo ${w}?`,`DFA «чётность 0 и 1» (состояния PP, DP, PD, DD; первая буква — нули, вторая — единицы; начальное и финальное PP). Состояние после ${w}?`,ok,
  ["PP","DP","PD","DD"].filter(x=>x!==ok),`0 cambia la prima lettera, 1 la seconda.`,`0 меняет первую букву, 1 — вторую.`,
  `${path.map((x,i)=>i===0?x:`→(${w[i-1]}) ${x}`).join(" ")}.\nZeri: ${[...w].filter(c=>c==="0").length} (${z?"dispari":"pari"}), uni: ${[...w].filter(c=>c==="1").length} (${o?"dispari":"pari"}) → ${ok}${ok==="PP"?", accettata":", non accettata"}.`,
  `${path.map((x,i)=>i===0?x:`→(${w[i-1]}) ${x}`).join(" ")}.\nНулей: ${[...w].filter(c=>c==="0").length} (${z?"нечётно":"чётно"}), единиц: ${[...w].filter(c=>c==="1").length} (${o?"нечётно":"чётно"}) → ${ok}${ok==="PP"?", принята":", не принята"}.`)});
// ---- coin machine
times(10,()=>{const coins=Array.from({length:int(2,5)},()=>pick([10,20]));let s=0;const path=[0];for(const c of coins){s=Math.min(60,s+c);path.push(s)}const raw=coins.reduce((a,b)=>a+b,0);
 add(4,1,`Distributore di biglietti da 60 centesimi (stati 0, 10, …, 60; senza resto). Si inseriscono le monete ${coins.join(", ")}. In quale stato si trova?`,`Автомат билетов за 60 центов (состояния 0, 10, …, 60; без сдачи). Бросают монеты ${coins.join(", ")}. В каком он состоянии?`,s,
  num(s,[raw,s-10,s+10,s-20].filter(x=>x<=80),0),`Ogni moneta fa avanzare; oltre 60 si resta a 60.`,`Каждая монета продвигает; дальше 60 не идём.`,
  `${path.join(" → ")}.${raw>60?` La somma sarebbe ${raw}, ma lo stato massimo è 60 (il resto non viene dato).`:""}${s===60?" Stato finale: biglietto emesso.":""}`,
  `${path.join(" → ")}.${raw>60?` Сумма была бы ${raw}, но максимальное состояние 60 (сдачи нет).`:""}${s===60?" Финальное состояние: билет выдан.":""}`)});

// ---- grammars
const G=[
 {g:"S → aSb | ε",in:w=>/^(a*)(b*)$/.test(w)&&w.match(/a/g)?.length===w.match(/b/g)?.length||w==="",gen:()=>{const n=int(1,4);return "a".repeat(n)+"b".repeat(n)},desc:["aⁿbⁿ: tante a quante b, prima tutte le a","aⁿbⁿ: a и b поровну, сначала все a"]},
 {g:"S → aSbb | ε",in:w=>{const m=w.match(/^(a*)(b*)$/);return!!m&&m[2].length===2*m[1].length},gen:()=>{const n=int(1,3);return "a".repeat(n)+"b".repeat(2*n)},desc:["aⁿb²ⁿ: il doppio di b rispetto alle a","aⁿb²ⁿ: b вдвое больше, чем a"]},
 {g:"S → aS | b",in:w=>/^a*b$/.test(w),gen:()=>"a".repeat(int(0,5))+"b",desc:["a*b: qualsiasi numero di a e poi una sola b finale","a*b: любое число a и одна b в конце"]},
 {g:"S → 0S1 | 01",in:w=>{const m=w.match(/^(0+)(1+)$/);return!!m&&m[1].length===m[2].length},gen:()=>{const n=int(1,4);return "0".repeat(n)+"1".repeat(n)},desc:["0ⁿ1ⁿ con n ≥ 1 (la stringa vuota NON c'è)","0ⁿ1ⁿ при n ≥ 1 (пустой строки НЕТ)"]},
 {g:"S → aSa | bSb | a | b | ε",in:w=>/^[ab]*$/.test(w)&&w===[...w].reverse().join(""),gen:()=>{const h=rstr(int(1,3),"ab");return h+pick(["","a","b"])+[...h].reverse().join("")},desc:["palindromi su {a, b}: si legge uguale nei due sensi","палиндромы над {a, b}: читаются одинаково в обе стороны"]},
 {g:"S → aSc | B, B → bB | ε",in:w=>{const m=w.match(/^(a*)(b*)(c*)$/);return!!m&&m[1].length===m[3].length},gen:()=>{const n=int(0,3);return "a".repeat(n)+"b".repeat(int(0,3))+"c".repeat(n)},desc:["aⁿ bᵐ cⁿ: a e c in ugual numero, b quante vuoi in mezzo","aⁿ bᵐ cⁿ: a и c поровну, b сколько угодно посередине"]}];
times(52,t=>{const g=pick(G),ok=g.gen(),al=g.g.includes("0")?"01":g.g.includes("c")?"abc":"ab";const cand=[];
 for(let i=0;i<200&&cand.length<3;i++){const w=i%3===0?ok.slice(0,-1)+(ok.slice(-1)===al[0]?al[1]:al[0]):i%3===1?ok+pick([...al]):rstr(Math.max(1,ok.length+int(-1,1)),al);if(w&&!g.in(w)&&!cand.includes(w))cand.push(w)}
 if(cand.length<3||!g.in(ok))return;
 add(4,t<12?1:2,`Grammatica ${g.g}. Quale stringa genera?`,`Грамматика ${g.g}. Какую строку она порождает?`,ok||"ε",cand,
  `Che forma hanno le stringhe generate?`,`Какой вид у порождаемых строк?`,
  `La grammatica genera ${g.desc[0]}. «${ok||"ε"}» ha questa forma. Le altre no: ${cand.join(", ")}.`,`Грамматика порождает ${g.desc[1]}. «${ok||"ε"}» такого вида. Остальные нет: ${cand.join(", ")}.`)});

// ---- regular expressions
const R=[["(00)*",/^(00)*$/,["numero pari di 0 (anche nessuno), solo zeri","чётное число нулей (в том числе ни одного), только нули"]],["(01)*",/^(01)*$/,["ripetizioni del blocco 01","повторения блока 01"]],["0*1*",/^0*1*$/,["prima tutti gli 0, poi tutti gli 1","сначала все 0, потом все 1"]],["(0|1)*1",/^[01]*1$/,["qualsiasi stringa che finisce con 1","любая строка, заканчивающаяся на 1"]],["1(0|1)*0",/^1[01]*0$/,["inizia con 1 e finisce con 0","начинается с 1 и заканчивается на 0"]],["(0|1)*00(0|1)*",/^[01]*00[01]*$/,["contiene 00 da qualche parte","где-то содержит 00"]],["0(10)*",/^0(10)*$/,["0 seguito da blocchi 10: 0, 010, 01010…","0, затем блоки 10: 0, 010, 01010…"]],["(1|01)*",/^(1|01)*$/,["ogni 0 è seguito subito da un 1","за каждым 0 сразу идёт 1"]]];
times(42,t=>{const [rx,re,d]=pick(R);let ok;for(let i=0;i<200;i++){const w=rstr(int(1,6));if(re.test(w)){ok=w;break}}if(!ok)return;
 const no=[...new Set(Array.from({length:60},()=>rstr(int(1,6))).filter(w=>!re.test(w)))].slice(0,3);if(no.length<3)return;
 add(4,t<10?1:2,`Quale stringa appartiene al linguaggio dell'espressione regolare ${rx}?`,`Какая строка принадлежит языку регулярного выражения ${rx}?`,ok,no,
  `* = ripeti 0 o più volte; | = oppure.`,`* — повтор 0 или более раз; | — «или».`,
  `Regola: ${rx} descrive ${d[0]} (ricorda: * = 0 o più ripetizioni, | = oppure).\n«${ok}» rispetta la regola; invece ${no.join(", ")} no.`,
  `Как читать ${rx}: это ${d[1]} (напоминание: * = 0 или больше повторов, | = «или»).\n«${ok}» подходит под шаблон, а ${no.join(", ")} — нет.`)});

// ---- WHILE programs
const prog=(lines)=>lines.join("\n");
times(10,()=>{const X=int(2,6),Y=int(0,4);let Z=0;const st=[];for(let y=Y;y>0;y--){Z+=X;st.push([`Y=${y}: Z := ${Z-X} + ${X} = ${Z}, Y := ${y-1}`,`Y=${y}: Z := ${Z-X} + ${X} = ${Z}, Y := ${y-1}`])}
 add(5,2,`Programma WHILE con X = ${X}, Y = ${Y}:\nZ := 0;\nwhile Y > 0 do begin Z := Z + X; Y := Y − 1 end;\nOUTPUT(Z). Cosa stampa?`,`Программа WHILE при X = ${X}, Y = ${Y}:\nZ := 0;\nwhile Y > 0 do begin Z := Z + X; Y := Y − 1 end;\nOUTPUT(Z). Что выведет?`,Z,
  num(Z,[X+Y,Z+X,X,Y]),`Si somma X tante volte quanto vale Y.`,`X прибавляется Y раз.`,
  `${st.length?J(st,0):"Y = 0: il ciclo non parte."}\nOutput Z = ${Z} = ${X} · ${Y}.`,`${st.length?J(st,1):"Y = 0: цикл не выполняется."}\nВывод Z = ${Z} = ${X} · ${Y}.`)});
times(10,t=>{const A=int(3,20),B=int(2,5);let a=A,Q=0;const st=[];while(a>=B){st.push([`A=${a} ≥ ${B}: A := ${a-B}, Q := ${Q+1}`,`A=${a} ≥ ${B}: A := ${a-B}, Q := ${Q+1}`]);a-=B;Q++}
 const askQ=t%2===0,ok=askQ?Q:a;
 add(5,2,`Programma WHILE con A = ${A}, B = ${B}:\nQ := 0;\nwhile A ≥ B do begin A := A − B; Q := Q + 1 end;\nR := A. Quanto vale ${askQ?"Q":"R"}?`,`Программа WHILE при A = ${A}, B = ${B}:\nQ := 0;\nwhile A ≥ B do begin A := A − B; Q := Q + 1 end;\nR := A. Чему равно ${askQ?"Q":"R"}?`,ok,
  num(ok,[askQ?a:Q,askQ?Q+1:a+B,A]),`È la divisione con resto.`,`Это деление с остатком.`,
  `${J(st,0)}\nA=${a} < ${B}: stop. Q = ${Q} (quoziente), R = ${a} (resto): ${A} = ${B}·${Q} + ${a}.`,`${J(st,1)}\nA=${a} < ${B}: стоп. Q = ${Q} (частное), R = ${a} (остаток): ${A} = ${B}·${Q} + ${a}.`)});
times(10,()=>{const X=int(0,9),Y=int(0,9),ok=Math.max(0,X-Y);
 add(5,1,`WHILE con X = ${X}, Y = ${Y}: Z := X − Y (sottrazione dei naturali). Quanto vale Z?`,`WHILE при X = ${X}, Y = ${Y}: Z := X − Y (вычитание натуральных). Чему равно Z?`,ok,
  num(ok,[X-Y,Y-X,X+Y].filter(v=>v!==ok),-20),`Sottrazione troncata.`,`Усечённое вычитание.`,
  X>=Y?`${X} − ${Y} = ${ok}.`:`${X} − ${Y} sarebbe negativo; nei naturali la sottrazione è troncata (pd(0) = 0): Z = 0.`,X>=Y?`${X} − ${Y} = ${ok}.`:`${X} − ${Y} было бы отрицательным; у натуральных вычитание усечённое (pd(0) = 0): Z = 0.`)});
times(10,()=>{const X=int(1,6),Y=int(1,6);let Z=X,T=0;const st=[];while(T!==Y){Z++;T++;st.push([`T=${T-1} ≠ ${Y}: Z := ${Z}, T := ${T}`,`T=${T-1} ≠ ${Y}: Z := ${Z}, T := ${T}`])}
 add(5,2,`X = ${X}, Y = ${Y}:\nZ := X; T := 0;\nwhile T ≠ Y do begin Z := s(Z); T := s(T) end.\nQuanto vale Z?`,`X = ${X}, Y = ${Y}:\nZ := X; T := 0;\nwhile T ≠ Y do begin Z := s(Z); T := s(T) end.\nЧему равно Z?`,Z,
  num(Z,[X,Y,X*Y,Z+1]),`s(Z) = Z + 1, ripetuto Y volte.`,`s(Z) = Z + 1, повторяется Y раз.`,
  `${J(st,0)}\nT = ${Y}: stop. Z = ${Z} = ${X} + ${Y}. (È la macro della somma.)`,`${J(st,1)}\nT = ${Y}: стоп. Z = ${Z} = ${X} + ${Y}. (Это макрос сложения.)`)});
times(10,()=>{const X=int(2,9),Y=int(0,X);let x=X,c=0;const st=[];while(x!==Y){x--;c++;st.push([`X=${x+1} ≠ ${Y}: X := pd(X) = ${x}, C := ${c}`,`X=${x+1} ≠ ${Y}: X := pd(X) = ${x}, C := ${c}`])}
 add(5,3,`X = ${X}, Y = ${Y}:\nC := 0;\nwhile X ≠ Y do begin X := pd(X); C := s(C) end.\nQuanto vale C alla fine?`,`X = ${X}, Y = ${Y}:\nC := 0;\nwhile X ≠ Y do begin X := pd(X); C := s(C) end.\nЧему равно C в конце?`,c,
  num(c,[X,Y,X+Y]),`Quante volte bisogna togliere 1 a X per arrivare a Y?`,`Сколько раз нужно вычесть 1 из X, чтобы получить Y?`,
  `${st.length?J(st,0):"X = Y subito: il ciclo non parte."}\nC = ${c} = ${X} − ${Y}.${Y>X?"":" (Se fosse Y > X il ciclo non finirebbe: pd si ferma a 0.)"}`,`${st.length?J(st,1):"X = Y сразу: цикл не выполняется."}\nC = ${c} = ${X} − ${Y}. (Если бы Y > X, цикл не закончился бы: pd останавливается на 0.)`)});
times(6,()=>{const X=int(1,4),Y=X+int(1,4);
 add(5,3,`X = ${X}, Y = ${Y}:\nwhile X ≠ Y do X := pd(X).\nCosa succede?`,`X = ${X}, Y = ${Y}:\nwhile X ≠ Y do X := pd(X).\nЧто происходит?`,"Non termina",[`Termina con X = ${Y}`,"Termina con X = 0","Errore: X diventa negativo"],
  `pd fa solo scendere X.`,`pd только уменьшает X.`,
  `X parte da ${X} e scende: ${X}, ${X-1}, …, 0, 0, 0… Non raggiunge mai ${Y} (che è più grande), e pd(0) = 0 non va sotto zero. La condizione X ≠ Y resta vera per sempre: il programma non termina (funzione non definita).`,
  `X начинается с ${X} и уменьшается: ${X}, ${X-1}, …, 0, 0, 0… До ${Y} (оно больше) он никогда не дойдёт, а pd(0) = 0 ниже нуля не опускает. Условие X ≠ Y истинно всегда: программа не завершается (функция не определена).`,
  ["Не завершается",`Завершается с X = ${Y}`,"Завершается с X = 0","Ошибка: X становится отрицательным"])});

// ---- Turing machines
times(10,()=>{const w=rstr(int(2,5)),ok=/1/.test(w)?w+"0":w;
 add(2,2,`MdT del raddoppio: δ(q₀,0)=(q₀,0,+1), δ(q₀,1)=(q₁,1,+1), δ(q₁,0)=(q₁,0,+1), δ(q₁,1)=(q₁,1,+1), δ(q₁,⋆)=(q₂,0,+1). Nastro finale con input ${w}?`,`MdT удвоения: δ(q₀,0)=(q₀,0,+1), δ(q₀,1)=(q₁,1,+1), δ(q₁,0)=(q₁,0,+1), δ(q₁,1)=(q₁,1,+1), δ(q₁,⋆)=(q₂,0,+1). Лента в конце на входе ${w}?`,ok,
  wrongs(ok,[w+"1","0"+w,w,w+"0",w.slice(1)+"0",w+"00"]),`Raddoppiare in binario = aggiungere 0 a destra.`,`Удвоить в двоичном = дописать 0 справа.`,
  /1/.test(w)?`q₀ scorre gli 0; al primo 1 passa in q₁; q₁ va a destra fino alla cella vuota ⋆ e scrive 0. Risultato ${ok} (${parseInt(w,2)} · 2 = ${parseInt(ok,2)}).`:`Ci sono solo 0: si resta in q₀ fino a ⋆, dove non c'è regola → stop senza scrivere. Il nastro resta ${w} (zero raddoppiato = zero).`,
  /1/.test(w)?`q₀ проходит нули; на первой 1 переходит в q₁; q₁ идёт вправо до пустой клетки ⋆ и пишет 0. Результат ${ok} (${parseInt(w,2)} · 2 = ${parseInt(ok,2)}).`:`Только нули: остаёмся в q₀ до ⋆, где правила нет → стоп без записи. Лента остаётся ${w} (удвоенный ноль — ноль).`)});
times(8,()=>{const w=rstr(int(3,6)),ok=[...w].map(c=>c==="0"?"1":"0").join("");
 add(2,1,`MdT: δ(q₀,0)=(q₀,1,+1), δ(q₀,1)=(q₀,0,+1). Nastro finale con input ${w}?`,`MdT: δ(q₀,0)=(q₀,1,+1), δ(q₀,1)=(q₀,0,+1). Лента в конце на входе ${w}?`,ok,
  wrongs(ok,[w,[...w].reverse().join(""),ok+"0",[...ok].reverse().join(""),"1".repeat(w.length)]),`Cosa scrive su ogni simbolo?`,`Что пишет на каждом символе?`,
  `Su 0 scrive 1, su 1 scrive 0, e va sempre a destra restando in q₀. Alla cella vuota ⋆ non c'è regola → stop. Ogni bit è invertito: ${w} → ${ok}.`,`На 0 пишет 1, на 1 пишет 0, всё время вправо в q₀. На пустой ⋆ правила нет → стоп. Каждый бит инвертирован: ${w} → ${ok}.`)});

// ---- set classification
const RE="r.e. ma non ricorsivo",NRE="non r.e.",REC="ricorsivo";
const ru={[RE]:"r.e., но не рекурсивно",[NRE]:"не r.e.",[REC]:"рекурсивно","r.e. e ricorsivo per Rice":"r.e. и рекурсивно по Райсу"};
const SETS=[
 k=>[`{i | φᵢ(${k})↓}`,RE,[`Si ferma su ${k}: lancia Mᵢ su ${k} e aspetta → r.e. Rice (rispetta le funzioni, non banale) → non ricorsivo.`,`Останавливается на ${k}: запусти Mᵢ на ${k} и жди → r.e. Райс (уважает функции, нетривиально) → не рекурсивно.`]],
 k=>[`{i | φᵢ(${k})↑}`,NRE,[`Rice → non ricorsivo. Il complemento {i | φᵢ(${k})↓} è r.e.; se anche questo fosse r.e., per Post sarebbe ricorsivo → non r.e.`,`Райс → не рекурсивно. Дополнение {i | φᵢ(${k})↓} — r.e.; если бы и это было r.e., по Посту было бы рекурсивно → не r.e.`]],
 k=>[`{i | φᵢ(${k}) = ${k+1}}`,RE,[`Esegui Mᵢ su ${k}; se si ferma con ${k+1} rispondi sì → r.e. Rice → non ricorsivo.`,`Запусти Mᵢ на ${k}; остановилась с ${k+1} — «да» → r.e. Райс → не рекурсивно.`]],
 k=>[`{i | ${k} ∈ Im(φᵢ)}`,RE,[`Serve dovetailing: prova coppie (input, passi) finché Mᵢ restituisce ${k} → r.e. Rice → non ricorsivo.`,`Нужен dovetailing: перебираем пары (вход, шаги), пока Mᵢ не выдаст ${k} → r.e. Райс → не рекурсивно.`]],
 k=>[`{i | φᵢ(x)↓ per qualche x > ${k}}`,RE,[`«Esiste»: dovetailing sugli input > ${k} → r.e. Rice → non ricorsivo.`,`«Существует»: dovetailing по входам > ${k} → r.e. Райс → не рекурсивно.`]],
 k=>[`{i | φᵢ(${k})↓ e φᵢ(${k+1})↓}`,RE,[`Esegui Mᵢ su ${k}, poi su ${k+1}; se entrambe si fermano, sì → r.e. Rice → non ricorsivo.`,`Запусти Mᵢ на ${k}, потом на ${k+1}; если обе остановились — «да» → r.e. Райс → не рекурсивно.`]],
 k=>[`{i | φᵢ(${k})↑ e φᵢ(${k+1})↑}`,NRE,[`Rice → non ricorsivo. Il complemento «si ferma su ${k} o su ${k+1}» è r.e. (esegui alternando) → per Post questo non è r.e.`,`Райс → не рекурсивно. Дополнение «останавливается на ${k} или на ${k+1}» — r.e. (запускаем поочерёдно) → по Посту это не r.e.`]],
 k=>[`{i | i < ${k*10}}`,REC,[`È un insieme finito di numeri (non parla della funzione calcolata, quindi Rice non si applica): basta confrontare i con ${k*10} → ricorsivo.`,`Это конечное множество чисел (не про вычисляемую функцию — Райс неприменим): достаточно сравнить i с ${k*10} → рекурсивно.`]],
 k=>[`{i | i è multiplo di ${k+2}}`,REC,[`Proprietà del numero i, non della funzione: si calcola il resto della divisione → ricorsivo (Rice non si applica).`,`Свойство числа i, а не функции: считаем остаток от деления → рекурсивно (Райс неприменим).`]]];
const fixed=[[`{i | Dom(φᵢ) = ∅}`,NRE,[`Rice → non ricorsivo. Il complemento Dom ≠ ∅ è r.e. (dovetailing) → per Post questo non è r.e.`,`Райс → не рекурсивно. Дополнение Dom ≠ ∅ — r.e. (dovetailing) → по Посту это не r.e.`]],
 [`{i | Dom(φᵢ) ≠ ∅}`,RE,[`«Si ferma su almeno un input»: dovetailing → r.e. Rice → non ricorsivo.`,`«Останавливается хотя бы на одном входе»: dovetailing → r.e. Райс → не рекурсивно.`]],
 [`K = {x | φₓ(x)↓}`,RE,[`Esegui Mₓ su x e aspetta → r.e.; non ricorsivo (diagonalizzazione).`,`Запусти Mₓ на x и жди → r.e.; не рекурсивно (диагонализация).`]],
 [`K̄ = {x | φₓ(x)↑}`,NRE,[`K è r.e. non ricorsivo → per Post il complemento non è r.e.`,`K — r.e., не рекурсивно → по Посту дополнение не r.e.`]],
 [`{i | φᵢ è la funzione identità}`,NRE,[`Rice → non ricorsivo. Non è r.e.: bisognerebbe verificare infinitamente tanti input (anche il complemento non è r.e.).`,`Райс → не рекурсивно. Не r.e.: нужно проверить бесконечно много входов (дополнение тоже не r.e.).`]],
 [`{i | φᵢ è totale}`,NRE,[`«Per tutti gli input si ferma»: non si può confermare in tempo finito → non r.e. (Rice → non ricorsivo).`,`«Останавливается на всех входах»: за конечное время не подтвердить → не r.e. (Райс → не рекурсивно).`]]];
const items=[...fixed];[0,1,2,3,4,5,6,7,8].forEach(j=>[2,3,5,7].forEach(k=>items.push(SETS[j](k))));
sh(items).slice(0,40).forEach(([set,cls,ex],t)=>{
 add(3,cls===REC||t<10?2:3,`Classifica l'insieme ${set}:`,`Классифицируй множество ${set}:`,cls,[RE,NRE,REC,"r.e. e ricorsivo per Rice"].filter(x=>x!==cls).slice(0,3),
  `«Esiste…/si ferma» → r.e.; «non si ferma / per tutti» → non r.e.; proprietà del numero i → ricorsivo.`,`«Существует/останавливается» → r.e.; «не останавливается / для всех» → не r.e.; свойство самого числа i → рекурсивно.`,
  ex[0]+"\n(Ricorda: ricorsivo = algoritmo che risponde sempre sì/no; r.e. = risponde sì se vero, può non fermarsi se falso.)",
  ex[1]+"\n(Памятка: рекурсивно = алгоритм всегда останавливается с «да/нет»; r.e. = скажет «да», если верно, но может зависнуть на «нет»; теорема Райса = любое нетривиальное свойство функции не рекурсивно.)",[ru[cls],...[RE,NRE,REC,"r.e. e ricorsivo per Rice"].filter(x=>x!==cls).slice(0,3).map(x=>ru[x])])});

// ---- Chomsky class
const LANG=[["{aⁿbⁿ | n ≥ 0}","2",["Serve contare: grammatica S → aSb | ε, automa a pila; non regolare (pumping).","Нужно считать: грамматика S → aSb | ε, автомат со стеком; не регулярный (pumping)."]],
 ["{aⁿbⁿcⁿ | n ≥ 0}","1",["Tre conteggi uguali: una pila non basta. Dipendente dal contesto.","Три одинаковых счётчика: одного стека мало. Контекстно-зависимый."]],
 ["stringhe su {0,1} con numero pari di 0","3",["Basta ricordare pari/dispari: 2 stati → regolare.","Достаточно помнить чётность: 2 состояния → регулярный."]],
 ["(ab)*","3",["È un'espressione regolare → regolare.","Это регулярное выражение → регулярный."]],
 ["palindromi su {a, b}","2",["S → aSa | bSb | a | b | ε (libera dal contesto); un DFA non ricorda la prima metà → non regolare.","S → aSa | bSb | a | b | ε (КС); DFA не может помнить первую половину → не регулярный."]],
 ["parentesi bilanciate","2",["Bisogna contare le parentesi aperte: automa a pila.","Нужно считать открытые скобки: автомат со стеком."]],
 ["{aⁿbᵐ | n, m ≥ 0}","3",["Nessun vincolo tra n e m: è a*b* → regolare.","Нет связи между n и m: это a*b* → регулярный."]],
 ["stringhe che finiscono con 01","3",["Basta ricordare gli ultimi due simboli: DFA → regolare.","Достаточно помнить два последних символа: DFA → регулярный."]],
 ["{0ⁿ1ⁿ | n ≥ 1}","2",["Come aⁿbⁿ: S → 0S1 | 01, non regolare.","Как aⁿbⁿ: S → 0S1 | 01, не регулярный."]],
 ["{aⁿbᵐcⁿ | n, m ≥ 0}","2",["a e c vanno contate insieme: S → aSc | B, B → bB | ε → libero dal contesto, non regolare.","a и c надо считать вместе: S → aSc | B, B → bB | ε → КС, не регулярный."]]];
const TIP={"3":["Tipo 3 (regolare)","Тип 3 (регулярный)"],"2":["Tipo 2 (libero dal contesto, non regolare)","Тип 2 (КС, не регулярный)"],"1":["Tipo 1 (dipendente dal contesto, non libero)","Тип 1 (КЗ, не КС)"],"0":["Tipo 0 (generale)","Тип 0 (общий)"]};
LANG.forEach(([L,t,ex])=>{const others=["3","2","1","0"].filter(x=>x!==t);
 add(4,2,`Classe più stretta del linguaggio ${L}:`,`Самый узкий класс языка ${L}:`,TIP[t][0],others.map(x=>TIP[x][0]),`Cosa deve ricordare la macchina?`,`Что должна помнить машина?`,ex[0],ex[1],[TIP[t][1],...others.map(x=>TIP[x][1])])});

// ---- Targeted exam enhancements for §1 (Concetti di base) & §2 (Macchina di Turing)
const fiExtra=[
 [1,1,"Che cosa afferma la tesi di Church-Turing?","Что утверждает тезис Чёрча–Тьюринга?",
  ["Ogni funzione calcolabile intuitivamente da un algoritmo è calcolabile da una macchina di Turing","Ogni problema matematico è decidibile","I computer quantistici risolvono l'halting problem","Una macchina di Turing è più debole di un DFA"],
  "Collega il concetto intuitivo di algoritmo al modello formale.","Связывает интуитивное понятие алгоритма с формальной моделью.",
  "È una tesi (non un teorema dimostrabile): cattura formalmente la nozione di calcolabilità effettiva tramite la macchina di Turing.",
  "Это тезис (не доказуемая теорема): он отождествляет интуитивную вычислимость с вычислимостью на машине Тьюринга.",
  ["Любая интуитивно вычислимая функция вычислима машиной Тьюринга","Любая математическая задача разрешима","Квантовые компьютеры решают проблему остановки","Машина Тьюринга слабее DFA"]],
 [1,2,"Che differenza c'è tra un insieme ricorsivo (decidibile) e uno ricorsivamente enumerabile (semidecidibile)?","В чём разница между рекурсивным (разрешимым) и рекурсивно перечислимым (полуразрешимым) множеством?",
  ["Per il ricorsivo la MdT termina sempre (sì/no); per il r.e. termina dicendo sì se x ∈ A, ma può divergere se x ∉ A","Non c'è alcuna differenza","Il ricorsivo è sempre finito","Il r.e. è sempre più piccolo del ricorsivo"],
  "Cosa succede quando l'elemento NON appartiene all'insieme?","Что происходит, если элемент НЕ принадлежит множеству?",
  "A è ricorsivo se la macchina decide sempre (accetta e rifiuta). A è r.e. se accetta x ∈ A, ma su x ∉ A può non fermarsi.",
  "A рекурсивно, если машина всегда останавливается с «да/нет». A r.e., если на x ∈ A скажет «да», а на x ∉ A может работать бесконечно.",
  ["Для рекурсивного МТ всегда останавливается (да/нет); для r.e. говорит «да» при x ∈ A, но может зависнуть при x ∉ A","Разницы нет","Рекурсивное всегда конечно","r.e. всегда меньше рекурсивного"]],
 [1,2,"Se sia A sia il suo complemento Ā sono ricorsivamente enumerabili (r.e.), allora A è…","Если и множество A, и его дополнение Ā рекурсивно перечислимы (r.e.), то A…",
  ["Ricorsivo (decidibile)","Non calcolabile","Solo finito","Sempre regolare"],
  "Fai girare i due semidecisori in parallelo!","Запусти оба полуразрешателя параллельно!",
  "Teorema di Post: eseguendo in parallelo le due macchine per A e Ā, per ogni input x esattamente una si fermerà.",
  "Теорема Поста: запуская машины для A и Ā параллельно, для любого x ровно одна остановится — значит A разрешимо.",
  ["Рекурсивное (разрешимое)","Невычислимое","Только конечное","Всегда регулярное"]],
 [2,2,"Perché il problema della fermata (Halting Problem) K = {⟨M, w⟩ | M si ferma su w} NON è ricorsivo?","Почему проблема остановки (Halting Problem) не является рекурсивной?",
  ["Per un argomento di diagonalizzazione / auto-riferimento che porta a contraddizione","Perché il nastro è finito","Perché ci sono troppi simboli nell'alfabeto","Perché le MdT non accettano numeri"],
  "Supponi che esista un decisore H e costruisci D che fa l'opposto.","Предположи, что есть разрешатель H, и построй D, делающую наоборот.",
  "Se esistesse H(M, w), costruiremmo D(M) che entra in loop se H(M, M) dice «si ferma» e si ferma altrimenti. D(D) dà contraddizione.",
  "Если бы существовал H(M, w), можно было бы построить D(M), делающую наоборот на (M, M). Вызов D(D) даёт противоречие.",
  ["Из-за диагонализации / самоссылки, приводящей к противоречию","Потому что лента конечна","Слишком много символов в алфавите","МТ не принимают числа"]],
 [2,3,"Il complemento del problema della fermata K̄ = {⟨M, w⟩ | M NON si ferma su w} è…","Дополнение проблемы остановки K̄ = {⟨M, w⟩ | M НЕ останавливается на w} является…",
  ["Neanche ricorsivamente enumerabile (non r.e.)","Ricorsivo","r.e. ma non ricorsivo","Regolare"],
  "K è r.e. ma non ricorsivo: applica il teorema di Post.","K — r.e., но не рекурсивно: примени теорему Поста.",
  "Se K̄ fosse r.e., essendo già K r.e., per il teorema di Post K sarebbe ricorsivo — contraddizione!",
  "Если бы K̄ было r.e., то по теореме Поста K было бы рекурсивным — противоречие!",
  ["Даже не рекурсивно перечислимым (не r.e.)","Рекурсивным","r.e., но не рекурсивным","Регулярным"]],
 [2,2,"Che cosa afferma la riduzione many-one A ≤ₘ B se B è ricorsivo?","Что следует из сведéния A ≤ₘ B, если B рекурсивно?",
  ["Allora anche A è ricorsivo (si trasforma l'istanza x in f(x) e si usa il decisore di B)","Allora A è non r.e.","Non si può dire nulla su A","Allora B è regolare"],
  "«A non è più difficile di B».","«A не сложнее B».",
  "Se esiste una funzione totale calcolabile f con x ∈ A ⇔ f(x) ∈ B, decidere B permette di decidere A.",
  "Если существует вычислимая f с x ∈ A ⇔ f(x) ∈ B, разрешатель для B решает и A.",
  ["Тогда A тоже рекурсивно (переводим x в f(x) и спрашиваем B)","Тогда A не r.e.","Про A ничего нельзя сказать","Тогда B регулярно"]]
];
fiExtra.forEach(x=>q.push(x));

QUIZ.add({id:"fi",q});
})();
