// Ricerca Operativa — generated exercises with computed answers and step-by-step explanations.
(()=>{
const {r,int,pick,distinct,wrongs}=QUIZ.gen(6174),q=[];
const seen=new Set,add=(sec,lv,qi,qr,ok,wr,hi,hr,ei,er,oru)=>{if(seen.has(qi))return;seen.add(qi);q.push([sec,lv,qi,qr,[ok,...wr].map(String),hi,hr,ei,er,oru])}; // random draws can repeat
const times=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const num=(ok,c,min=-999)=>wrongs(ok,[...c,ok+1,ok-1,ok+2,ok-2,-ok,ok*2].filter(x=>x>=min));
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const f2=x=>String(+(+x).toFixed(2));
const P=p=>`(${f2(p[0])}, ${f2(p[1])})`;
const term=(c,v,first)=>{if(c===0)return"";const s=c<0?(first?"−":" − "):(first?"":" + "),a=Math.abs(c);return s+(a===1?"":a)+v};
const lin=(a,b)=>(term(a,"x₁",true)+term(b,"x₂",a===0))||"0";

// ---- 2-variable LP: constraints a·x ≤ r plus x ≥ 0
function lp(){const k=int(2,3),C=[];for(let i=0;i<k;i++)C.push([int(1,4),int(1,4),int(4,14)]);if(r()<.5)C.push([1,0,int(2,6)]);
 const lines=[...C,[-1,0,0],[0,-1,0]],feas=p=>C.every(([a,b,rr])=>a*p[0]+b*p[1]<=rr+1e-9)&&p[0]>=-1e-9&&p[1]>=-1e-9;
 const V=[];for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){const[a1,b1,r1]=lines[i],[a2,b2,r2]=lines[j],d=a1*b2-a2*b1;if(Math.abs(d)<1e-9)continue;
  const p=[(r1*b2-r2*b1)/d,(a1*r2-a2*r1)/d].map(v=>Math.abs(v)<1e-9?0:v);if(feas(p)&&!V.some(v=>Math.abs(v[0]-p[0])<1e-9&&Math.abs(v[1]-p[1])<1e-9))V.push(p)}
 return{C,V,feas,txt:C.map(([a,b,rr])=>`${lin(a,b)} ≤ ${rr}`).join(", ")+", x ≥ 0"}}
times(52,t=>{const L=lp(),c=[int(1,5),int(1,5)],val=p=>c[0]*p[0]+c[1]*p[1],vals=L.V.map(val),best=Math.max(...vals),bi=vals.indexOf(best);
 if(vals.filter(v=>Math.abs(v-best)<1e-9).length>1||L.V.length<3)return;const askPt=t%3===2,ok=askPt?P(L.V[bi]):f2(best);
 const tab=L.V.map((p,i)=>`${P(p)} → ${f2(vals[i])}`).join("; ");
 add(1,askPt?3:2,`max ${lin(c[0],c[1])} s.a. ${L.txt}. ${askPt?"In quale vertice si trova l'ottimo?":"Valore ottimo?"}`,`max ${lin(c[0],c[1])} при ${L.txt}. ${askPt?"В какой вершине оптимум?":"Оптимальное значение?"}`,ok,
  askPt?wrongs(ok,L.V.filter((_,i)=>i!==bi).map(P).concat(["(0, 0)",P([L.V[bi][1],L.V[bi][0]]),P([L.V[bi][0]+1,L.V[bi][1]]),P([L.V[bi][0],L.V[bi][1]+1]),P([L.V[bi][0]+1,L.V[bi][1]+1])])):wrongs(ok,vals.filter((_,i)=>i!==bi).map(f2).concat([f2(best+1),f2(best-1),f2(best*2)])),
  `L'ottimo è in un vertice: calcola l'obiettivo in ognuno.`,`Оптимум в вершине: посчитай цель в каждой.`,
  `1) Metodo grafico: si trasformano i vincoli in equazioni di rette e si trovano le intersezioni che rispettano tutti i vincoli (i vertici del poligono ammissibile).\n2) Si sostituisce ogni vertice nell'obiettivo ${lin(c[0],c[1])}: ${tab}.\n3) Il massimo è ${f2(best)} nel vertice ${P(L.V[bi])}.`,
  `1) Как решать на бумаге: заменяем знаки ≤ на =, находим точки пересечения пар прямых и оставляем только те, что не нарушают остальные ограничения (это вершины допустимой области).\n2) Подставляем каждую вершину в целевую функцию ${lin(c[0],c[1])}: ${tab}.\n3) Максимум равен ${f2(best)} в вершине ${P(L.V[bi])}.`)});
// ---- classify a point
const KIND={v:["Vertice","Вершина"],e:["Sul bordo ma non vertice","На границе, но не вершина"],i:["Interno (nessun vincolo attivo)","Внутренняя (активных нет)"],n:["Non ammissibile","Недопустима"]};
times(38,t=>{const L=lp();if(L.V.length<3)return;const kind=["v","e","i","n"][t%4];let p;
 if(kind==="v")p=pick(L.V);else if(kind==="e"){const a=pick(L.V),b=pick(L.V.filter(x=>x!==a));p=[(a[0]+b[0])/2,(a[1]+b[1])/2]}else if(kind==="i"){const s=L.V.reduce((a,b)=>[a[0]+b[0],a[1]+b[1]],[0,0]);p=[s[0]/L.V.length,s[1]/L.V.length]}else p=[Math.max(...L.V.map(v=>v[0]))+1,Math.max(...L.V.map(v=>v[1]))+1];
 const all=[...L.C.map(([a,b,rr])=>[a,b,rr,`${lin(a,b)} ≤ ${rr}`]),[-1,0,0,"x₁ ≥ 0"],[0,-1,0,"x₂ ≥ 0"]];
 const act=all.filter(([a,b,rr])=>Math.abs(a*p[0]+b*p[1]-rr)<1e-9),feas=L.feas(p);
 const real=!feas?"n":act.length>=2?"v":act.length===1?"e":"i";
 const ex=all.map(([a,b,rr,s])=>{const lhs=a*p[0]+b*p[1];return `${s}: ${f2(Math.abs(a)===1&&b===0||a===0&&Math.abs(b)===1?Math.abs(lhs):lhs)}${a<0||b<0&&a===0?"":` vs ${rr}`} → ${Math.abs(lhs-rr)<1e-9?"attivo":lhs<rr?"ok":"VIOLATO"}`});
 const exR=ex.map(s=>s.replace("attivo","активно").replace("VIOLATO","НАРУШЕНО"));
 add(2,2,`Regione ${L.txt}. Il punto ${P(p)} è…`,`Область ${L.txt}. Точка ${P(p)} —…`,KIND[real][0],Object.keys(KIND).filter(k=>k!==real).map(k=>KIND[k][0]),
  `Controlla ogni vincolo: violato, attivo o no.`,`Проверь каждое ограничение: нарушено, активно или нет.`,
  `${ex.join("\n")}\n${!feas?"Un vincolo è violato → non ammissibile.":`Ammissibile, vincoli attivi: ${act.length} → ${KIND[real][0].toLowerCase()}.`}`,
  `${exR.join("\n")}\n${!feas?"Ограничение нарушено → недопустима.":`Допустима, активных ограничений: ${act.length} → ${KIND[real][1].toLowerCase()}.`}`,
  [KIND[real][1],...Object.keys(KIND).filter(k=>k!==real).map(k=>KIND[k][1])])});
// ---- determinants
times(12,()=>{const a=int(-5,5),b=int(-5,5),c=int(-5,5),d=int(-5,5),ok=a*d-b*c;
 add(8,1,`Determinante di |${a} ${b}; ${c} ${d}|?`,`Определитель |${a} ${b}; ${c} ${d}|?`,ok,num(ok,[a*d+b*c,a*b-c*d,a*c-b*d,b*c-a*d].filter(x=>x!==ok)),`ad − bc.`,`ad − bc.`,
  `Formula 2×2: det = ad − bc (diagonale principale meno secondaria).\n${a}·${d} − (${b})·(${c}) = ${a*d} − (${b*c}) = ${ok}.`,
  `Формула для матрицы 2×2: det = a·d − b·c (главная диагональ минус побочная).\n${a}·${d} − (${b})·(${c}) = ${a*d} − (${b*c}) = ${ok}.`)});
times(16,()=>{const M=Array.from({length:3},()=>Array.from({length:3},()=>int(-3,3))),[[a,b,c],[d,e,f],[g,h,i]]=M,t1=e*i-f*h,t2=d*i-f*g,t3=d*h-e*g,ok=a*t1-b*t2+c*t3;
 add(8,2,`Determinante di |${M.map(rw=>rw.join(" ")).join("; ")}|?`,`Определитель |${M.map(rw=>rw.join(" ")).join("; ")}|?`,ok,num(ok,[a*t1+b*t2+c*t3,-ok,a*t1-b*t2-c*t3].filter(x=>x!==ok)),
  `Sviluppo sulla prima riga con segni + − +.`,`Разложение по первой строке со знаками + − +.`,
  `${a}·(${e}·${i} − ${f}·${h}) − ${b}·(${d}·${i} − ${f}·${g}) + ${c}·(${d}·${h} − ${e}·${g})\n= ${a}·${t1} − ${b}·${t2} + ${c}·${t3} = ${ok}.`,`${a}·(${e}·${i} − ${f}·${h}) − ${b}·(${d}·${i} − ${f}·${g}) + ${c}·(${d}·${h} − ${e}·${g})\n= ${a}·${t1} − ${b}·${t2} + ${c}·${t3} = ${ok}.`)});
times(8,()=>{const u=[int(-3,3),int(-3,3),int(-3,3)],v=[int(-4,4),int(-4,4),int(-4,4)],ok=u[0]*v[0]+u[1]*v[1]+u[2]*v[2];
 add(8,1,`Prodotto scalare (${u.join(", ")}) · (${v.join(", ")})?`,`Скалярное произведение (${u.join(", ")}) · (${v.join(", ")})?`,ok,num(ok,[u[0]*v[0],u[0]+v[0]+u[1]+v[1]+u[2]+v[2]].filter(x=>x!==ok)),
  `Moltiplica componente per componente e somma.`,`Перемножь по компонентам и сложи.`,
  `Si moltiplicano le componenti nella stessa posizione e si sommano i prodotti:\n${u.map((x,k)=>`(${x})·(${v[k]})`).join(" + ")} = ${u.map((x,k)=>x*v[k]).join(" + ")} = ${ok}.`,
  `Перемножаем координаты на одинаковых позициях и складываем результаты:\n${u.map((x,k)=>`(${x})·(${v[k]})`).join(" + ")} = ${u.map((x,k)=>x*v[k]).join(" + ")} = ${ok}.`)});

// ---- standard form
times(16,t=>{const a=int(1,4),b=pick([-3,-2,-1,1,2,3]),rr=int(-6,6),op=pick(["≤","≥"]);if(rr===0)return;
 let s=op==="≤"?"+ s":"− s",A=a,B=b,R=rr;let flip="";if(rr<0){A=-a;B=-b;R=-rr;s=op==="≤"?"− s":"+ s";flip=`, poi ×(−1) perché ${rr} < 0`}
 const ok=`${lin(A,B)} ${s} = ${R}`,opp=s==="+ s"?"− s":"+ s";
 add(3,t<8?1:2,`Forma standard (termine noto ≥ 0) del vincolo ${lin(a,b)} ${op} ${rr}:`,`Стандартная форма (правая часть ≥ 0) ограничения ${lin(a,b)} ${op} ${rr}:`,ok,
  wrongs(ok,[`${lin(A,B)} ${opp} = ${R}`,`${lin(a,b)} ${op==="≤"?"+ s":"− s"} = ${rr}`,`${lin(a,b)} = ${rr}`,`${lin(-A,-B)} ${s} = ${-R}`,`${lin(A,B)} = ${R}`]),
  op==="≤"?`≤ → si aggiunge una slack.`:`≥ → si sottrae una surplus.`,op==="≤"?`≤ → прибавляем slack.`:`≥ → вычитаем surplus.`,
  `${op==="≤"?"Slack: ":"Surplus: "}${lin(a,b)} ${op==="≤"?"+ s":"− s"} = ${rr}${flip}. Risultato: ${ok}, s ≥ 0.`,
  `${op==="≤"?"Slack: ":"Surplus: "}${lin(a,b)} ${op==="≤"?"+ s":"− s"} = ${rr}${rr<0?`, затем ×(−1), так как ${rr} < 0`:""}. Итог: ${ok}, s ≥ 0.`)});
times(10,()=>{const n=int(2,4),le=int(0,3),ge=int(0,3),eq=int(0,2),free=int(0,2);if(le+ge+eq===0)return;const ok=n+free+le+ge;
 add(3,2,`Problema con ${n} variabili (di cui ${free} libere), ${le} vincoli ≤, ${ge} vincoli ≥, ${eq} vincoli =. Quante variabili in forma standard?`,`Задача с ${n} переменными (из них ${free} свободных), ${le} ограничений ≤, ${ge} ограничений ≥, ${eq} ограничений =. Сколько переменных в стандартной форме?`,ok,
  num(ok,[n+le+ge+eq,n+le,n+free*2+le+ge,n],1),`Slack/surplus per ≤ e ≥; una in più per ogni libera.`,`Slack/surplus на ≤ и ≥; плюс одна на каждую свободную.`,
  `Originali ${n}; ogni libera diventa due (x⁺, x⁻): +${free}; una slack per ogni ≤: +${le}; una surplus per ogni ≥: +${ge}; le = non ne aggiungono. Totale ${ok}.`,
  `Исходных ${n}; каждая свободная становится двумя (x⁺, x⁻): +${free}; slack на каждое ≤: +${le}; surplus на каждое ≥: +${ge}; равенства не добавляют. Итого ${ok}.`)});

// ---- duality sign rules
const DR={min:{"vincolo ≥":"variabile duale ≥ 0","vincolo ≤":"variabile duale ≤ 0","vincolo =":"variabile duale libera","variabile ≥ 0":"vincolo duale ≤","variabile ≤ 0":"vincolo duale ≥","variabile libera":"vincolo duale ="},
 max:{"vincolo ≤":"variabile duale ≥ 0","vincolo ≥":"variabile duale ≤ 0","vincolo =":"variabile duale libera","variabile ≥ 0":"vincolo duale ≥","variabile ≤ 0":"vincolo duale ≤","variabile libera":"vincolo duale ="}};
const RU=s=>s.replace("variabile duale","двойственная переменная").replace("vincolo duale","двойственное ограничение").replace("libera","свободная").replace("vincolo","ограничение").replace("variabile","переменная");
["min","max"].forEach(o=>Object.keys(DR[o]).forEach(k=>{const ok=DR[o][k],isV=k.startsWith("vincolo"),pool=isV?["variabile duale ≥ 0","variabile duale ≤ 0","variabile duale libera"]:["vincolo duale ≤","vincolo duale ≥","vincolo duale ="];
 const wr=pool.filter(x=>x!==ok).concat(isV?["vincolo duale ="]:["variabile duale libera"]);
 add(6,2,`Primale di ${o.toUpperCase()}: a un ${k} corrisponde nel duale…`,`Исходная на ${o.toUpperCase()}: ${RU(k)} соответствует в двойственной…`,ok,wr,
  `Nel ${o} il vincolo «naturale» è ${o==="min"?"≥":"≤"}.`,`У ${o} «естественное» ограничение ${o==="min"?"≥":"≤"}.`,
  `Primale ${o} → duale ${o==="min"?"max":"min"}. Regola: vincolo naturale (${o==="min"?"≥":"≤"}) ↔ variabile ≥ 0; vincolo innaturale ↔ variabile ≤ 0; uguaglianza ↔ libera. Per le variabili del primale: ≥ 0 → vincolo naturale del duale (${o==="min"?"≤":"≥"}). Quindi ${k} → ${ok}.`,
  `Исходная ${o} → двойственная ${o==="min"?"max":"min"}. Правило: естественное ограничение (${o==="min"?"≥":"≤"}) ↔ переменная ≥ 0; неестественное ↔ ≤ 0; равенство ↔ свободная. Для переменных исходной: ≥ 0 → естественное ограничение двойственной (${o==="min"?"≤":"≥"}). Значит ${RU(k)} → ${RU(ok)}.`,
  [RU(ok),...wr.map(RU)])}));
times(10,()=>{const b=[int(1,15),int(1,15)],o=pick(["min","max"]),ok=`${o==="min"?"max":"min"} ${b[0]}y₁ + ${b[1]}y₂`;
 add(6,2,`Primale: ${o} c·x con due vincoli di termini noti ${b[0]} e ${b[1]}. Obiettivo del duale?`,`Исходная: ${o} c·x, два ограничения с правыми частями ${b[0]} и ${b[1]}. Цель двойственной?`,ok,
  [`${o} ${b[0]}y₁ + ${b[1]}y₂`,`${o==="min"?"max":"min"} ${b[1]}y₁ + ${b[0]}y₂`,`${o==="min"?"max":"min"} c₁y₁ + c₂y₂`],`b diventa l'obiettivo, min ↔ max.`,`b становится целью, min ↔ max.`,
  `Una variabile duale per vincolo; i termini noti diventano i coefficienti dell'obiettivo; ${o} → ${o==="min"?"max":"min"}: ${ok}.`,`Одна двойственная переменная на ограничение; правые части становятся коэффициентами цели; ${o} → ${o==="min"?"max":"min"}: ${ok}.`)});

// ---- basic solutions (2 equations, 4 variables)
times(30,t=>{let B,xB,A;for(;;){A=[[int(-2,3),int(-2,3),int(-2,3),int(-2,3)],[int(-2,3),int(-2,3),int(-2,3),int(-2,3)]];B=pick([[0,1],[0,2],[1,2],[1,3],[2,3],[0,3]]);
  const d=A[0][B[0]]*A[1][B[1]]-A[0][B[1]]*A[1][B[0]];if(d!==0)break}
 xB=[int(-2,4),int(-2,4)];if(t%3===0)xB[int(0,1)]=0;const b=[A[0][B[0]]*xB[0]+A[0][B[1]]*xB[1],A[1][B[0]]*xB[0]+A[1][B[1]]*xB[1]];
 const x=[0,0,0,0];x[B[0]]=xB[0];x[B[1]]=xB[1];const adm=xB.every(v=>v>=0),deg=xB.some(v=>v===0);
 const status=!adm?"non ammissibile":deg?"ammissibile e degenere":"ammissibile, non degenere",stR=!adm?"недопустимое":deg?"допустимое и вырожденное":"допустимое, невырожденное";
 const sys=A.map((rw,i)=>`${rw[B[0]]}x${B[0]+1} + ${rw[B[1]]}x${B[1]+1} = ${b[i]}`).join("; ");
 const head=`A = [${A[0].join(" ")}; ${A[1].join(" ")}], b = (${b.join(", ")}), base B = {${B[0]+1}, ${B[1]+1}}.`;
 if(t%2===0)add(3,3,`${head} Soluzione di base?`,`${head} Базисное решение?`,`(${x.join(", ")})`,
  wrongs(`(${x.join(", ")})`,[`(${[...x].reverse().join(", ")})`,`(${x.map(v=>-v).join(", ")})`,(()=>{const y=[0,0,0,0];y[B[0]]=xB[1];y[B[1]]=xB[0];return `(${y.join(", ")})`})(),`(${b[0]}, ${b[1]}, 0, 0)`,`(${x.map((v,k)=>k===B[0]?v+1:v).join(", ")})`]),
  `Fuori base = 0, risolvi il sistema 2×2.`,`Небазисные = 0, реши систему 2×2.`,
  `1) Le variabili fuori dalla base B = {${B[0]+1}, ${B[1]+1}} si pongono subito uguali a 0.\n2) Restano solo le colonne della base → sistema 2×2: ${sys}.\n3) Risolvendo: x${B[0]+1} = ${xB[0]}, x${B[1]+1} = ${xB[1]} → x = (${x.join(", ")}) (${status}).`,
  `1) Переменные, которые НЕ входят в базу B = {${B[0]+1}, ${B[1]+1}}, сразу приравниваем к 0.\n2) Берём из матрицы A только столбцы из B — получаем обычную систему 2×2: ${sys}.\n3) Решаем систему: x${B[0]+1} = ${xB[0]}, x${B[1]+1} = ${xB[1]} → x = (${x.join(", ")}) (${stR}).`);
 else add(3,3,`${head} La soluzione di base è…`,`${head} Базисное решение…`,status,["non ammissibile","ammissibile e degenere","ammissibile, non degenere","base non valida (det B = 0)"].filter(s=>s!==status),
  `Risolvi e guarda segni e zeri delle variabili di base.`,`Реши и посмотри на знаки и нули базисных.`,
  `1) Fuori base = 0; sistema 2×2 sulle colonne di B: ${sys} → x${B[0]+1} = ${xB[0]}, x${B[1]+1} = ${xB[1]}.\n2) ${!adm?"Almeno una variabile di base è < 0 → soluzione non ammissibile.":deg?"Tutte sono ≥ 0, ma almeno una variabile di base vale 0 → ammissibile e degenere.":"Tutte le variabili di base sono strettamente > 0 → ammissibile, non degenere."}`,
  `1) Небазисные = 0; решаем систему 2×2 по столбцам базы B: ${sys} → x${B[0]+1} = ${xB[0]}, x${B[1]+1} = ${xB[1]}.\n2) ${!adm?"Хотя бы одна базисная < 0 → решение недопустимое (нарушает x ≥ 0).":deg?"Все ≥ 0, но одна из базисных равна 0 → допустимое, но вырожденное.":"Все базисные строго > 0 → допустимое и невырожденное."}`,
  [stR,...["недопустимое","допустимое и вырожденное","допустимое, невырожденное","база негодна (det B = 0)"].filter(s=>s!==stR)])});

// ---- reduced costs & optimality
times(12,()=>{const y=[int(-3,3),int(-3,3),int(-3,3)],Aj=[int(-3,3),int(-3,3),int(-3,3)],c=int(-5,8),dot=y[0]*Aj[0]+y[1]*Aj[1]+y[2]*Aj[2],ok=c-dot;
 add(4,2,`y = (${y.join(", ")}), colonna A_j = (${Aj.join(", ")}), c_j = ${c}. Costo ridotto r_j?`,`y = (${y.join(", ")}), столбец A_j = (${Aj.join(", ")}), c_j = ${c}. Приведённая стоимость r_j?`,ok,num(ok,[c+dot,dot,dot-c].filter(x=>x!==ok)),
  `r_j = c_j − y·A_j.`,`r_j = c_j − y·A_j.`,
  `Formula: r_j = c_j − (y · A_j).\n1) Prodotto scalare y · A_j = ${y.map((v,k)=>`(${v})·(${Aj[k]})`).join(" + ")} = ${dot}.\n2) Sottraiamo da c_j: r_j = ${c} − (${dot}) = ${ok}.${ok<0?" Poiché r_j < 0 (nel min), far entrare x_j in base migliora l'obiettivo.":" Poiché r_j ≥ 0 (nel min), x_j non migliora l'obiettivo."}`,
  `Формула: r_j = c_j − (y · A_j).\n1) Скалярное произведение y · A_j = ${y.map((v,k)=>`(${v})·(${Aj[k]})`).join(" + ")} = ${dot}.\n2) Вычитаем из c_j: r_j = ${c} − (${dot}) = ${ok}.${ok<0?" Так как r_j < 0 (в задаче на min), ввод x_j в базу уменьшит цель.":" Так как r_j ≥ 0 (в задаче на min), ввод x_j не улучшит цель."}`)});
times(10,()=>{const idx=distinct(3,1,6),rr=idx.map(()=>int(-3,4)),neg=idx.filter((_,k)=>rr[k]<0),ok=neg.length?`Non ottima: entra x${neg[0]}`:"Ottima";
 add(4,2,`Problema di min, base ammissibile. Costi ridotti fuori base: ${idx.map((j,k)=>`r${j} = ${rr[k]}`).join(", ")}. Conclusione (regola di Bland)?`,`Задача на min, база допустима. Приведённые стоимости вне базы: ${idx.map((j,k)=>`r${j} = ${rr[k]}`).join(", ")}. Вывод (правило Бланда)?`,ok,
  wrongs(ok,["Ottima",...idx.map(j=>`Non ottima: entra x${j}`),"Problema illimitato"]),`Tutti ≥ 0 → ottima; altrimenti entra il più piccolo indice con r < 0.`,`Все ≥ 0 → оптимальна; иначе входит наименьший номер с r < 0.`,
  neg.length?`Ci sono costi ridotti negativi (${neg.map(j=>"x"+j).join(", ")}) → si può migliorare. Bland: entra quella con indice minimo, x${neg[0]}.`:`Tutti i costi ridotti sono ≥ 0 → nessun miglioramento possibile: base ottima.`,
  neg.length?`Есть отрицательные (${neg.map(j=>"x"+j).join(", ")}) → можно улучшить. Бланд: входит с наименьшим номером, x${neg[0]}.`:`Все приведённые стоимости ≥ 0 → улучшить нельзя: база оптимальна.`,
  [ok.replace("Non ottima: entra","Не оптимальна: входит").replace("Ottima","Оптимальна"),...wrongs(ok,["Ottima",...idx.map(j=>`Non ottima: entra x${j}`),"Problema illimitato"]).map(s=>s.replace("Non ottima: entra","Не оптимальна: входит").replace("Ottima","Оптимальна").replace("Problema illimitato","Задача неограниченна"))])});
// ---- ratio test
times(22,t=>{const B=distinct(3,1,7).sort((a,b)=>a-b),xB=B.map(()=>int(0,9)),u=B.map(()=>int(-2,3));if(t%5===0)for(let k=0;k<3;k++)u[k]=-Math.abs(u[k]);
 const cand=B.map((j,k)=>u[k]>0?{j,ratio:xB[k]/u[k]}:null).filter(Boolean);let ok;
 if(!cand.length)ok="Problema illimitato";else{const m=Math.min(...cand.map(c=>c.ratio));ok=`Esce x${cand.find(c=>Math.abs(c.ratio-m)<1e-9).j} (passo ${f2(m)})`}
 const opts=wrongs(ok,["Problema illimitato",...B.map((j,k)=>`Esce x${j} (passo ${f2(u[k]?Math.abs(xB[k]/u[k]):0)})`),`Esce x${B[0]} (passo 0)`]);
 add(4,3,`Test del rapporto: variabili di base ${B.map(j=>"x"+j).join(", ")} con valori x_B = (${xB.join(", ")}), direzione u = (${u.join(", ")}). Risultato?`,`Тест отношений: базисные ${B.map(j=>"x"+j).join(", ")}, значения x_B = (${xB.join(", ")}), направление u = (${u.join(", ")}). Результат?`,ok,opts,
  `Solo uᵢ > 0: minimo di xᵢ/uᵢ. Nessun uᵢ > 0 → illimitato.`,`Только uᵢ > 0: минимум xᵢ/uᵢ. Нет uᵢ > 0 → неограниченна.`,
  cand.length?`Rapporti per uᵢ > 0: ${cand.map(c=>`x${c.j}: ${f2(c.ratio)}`).join(", ")}. Il minimo decide chi si azzera per primo: ${ok}.`:`Tutti gli uᵢ ≤ 0: nessuna variabile di base diminuisce, il passo può crescere all'infinito → problema illimitato.`,
  cand.length?`Отношения для uᵢ > 0: ${cand.map(c=>`x${c.j}: ${f2(c.ratio)}`).join(", ")}. Минимум решает, кто обнулится первым: ${ok.replace("Esce","Выходит").replace("passo","шаг")}.`:`Все uᵢ ≤ 0: ни одна базисная не убывает, шаг может расти бесконечно → задача неограниченна.`,
  [ok,...opts].map(s=>s.replace("Esce","Выходит").replace("passo","шаг").replace("Problema illimitato","Задача неограниченна")))});
// ---- complementary slackness
times(8,()=>{const L=lp(),c=[int(1,5),int(1,5)],vals=L.V.map(p=>c[0]*p[0]+c[1]*p[1]),best=Math.max(...vals),p=L.V[vals.indexOf(best)];if(vals.filter(v=>Math.abs(v-best)<1e-9).length>1)return;
 const slackIdx=L.C.map(([a,b,rr],i)=>Math.abs(a*p[0]+b*p[1]-rr)>1e-9?i+1:0).filter(Boolean);if(!slackIdx.length)return;const k=pick(slackIdx);
 add(6,3,`max ${lin(c[0],c[1])} s.a. ${L.txt}; ottimo in ${P(p)}. Per gli scarti complementari, quanto vale la variabile duale y${k} del vincolo ${k}?`,`max ${lin(c[0],c[1])} при ${L.txt}; оптимум в ${P(p)}. По дополняющей нежёсткости чему равна двойственная переменная y${k} ограничения ${k}?`,"0",["1","Positiva","Non si può dire"],
  `Il vincolo ${k} è attivo all'ottimo?`,`Ограничение ${k} активно в оптимуме?`,
  `Vincolo ${k}: ${lin(L.C[k-1][0],L.C[k-1][1])} in ${P(p)} vale ${f2(L.C[k-1][0]*p[0]+L.C[k-1][1]*p[1])} < ${L.C[k-1][2]} → non attivo (ha gioco). Allentarlo non aiuta: prezzo ombra y${k} = 0.`,
  `Ограничение ${k}: ${lin(L.C[k-1][0],L.C[k-1][1])} в ${P(p)} равно ${f2(L.C[k-1][0]*p[0]+L.C[k-1][1]*p[1])} < ${L.C[k-1][2]} → не активно (есть запас). Ослабление не помогает: теневая цена y${k} = 0.`,
  ["0","1","Положительная","Нельзя сказать"])});

// ---- Targeted exam enhancements for §5 (Due fasi) & §7 (Altri argomenti)
const roExtra=[
 [5,2,"A cosa serve il metodo delle due fasi nel simplesso?","Зачем нужен двухфазный метод (metodo delle due fasi) в симплекс-методе?",
  ["A trovare una soluzione di base ammissibile iniziale quando l'origine non è ammissibile","A risolvere problemi non lineari","A eliminare tutte le variabili di slack","A calcolare il determinante di A"],
  "La fase 1 minimizza la somma delle variabili artificiali.","Фаза 1 минимизирует сумму искусственных переменных.",
  "Si aggiungono variabili artificiali ai vincoli (= o ≥) e in Fase 1 si minimizza la loro somma. Se il minimo è > 0 il problema originale è inammissibile; se è 0 si passa alla Fase 2 con la funzione obiettivo originale.",
  "К ограничениям (= или ≥) добавляют искусственные переменные и на фазе 1 минимизируют их сумму. Если минимум > 0 — исходная задача несовместна; если 0 — переходим к фазе 2 с исходной целевой функцией.",
  ["Найти начальное допустимое базисное решение, когда ноль недопустим","Решать нелинейные задачи","Убрать все slack-переменные","Вычислить определитель A"]],
 [5,3,"Nel metodo delle due fasi, se alla fine della Fase 1 la somma ottima delle variabili artificiali è strettamente positiva (> 0), cosa si conclude?","В двухфазном методе, если по итогам фазы 1 минимум суммы искусственных переменных строго > 0, какой вывод?",
  ["Il problema originale è inammissibile (regione ammissibile vuota)","La soluzione è ottima","Il problema è illimitato","Bisogna cambiare segno alla funzione obiettivo"],
  "Non si riesce ad azzerare le variabili artificiali.","Невозможно обнулить искусственные переменные.",
  "Se non è possibile annullare le variabili artificiali, non esiste alcun punto che soddisfi tutti i vincoli originali contemporaneamente → il problema è inammissibile.",
  "Если искусственные переменные нельзя сделать равными нулю, ни одна точка не удовлетворяет всем ограничениям сразу → задача несовместна.",
  ["Исходная задача несовместна (допустимая область пуста)","Решение оптимально","Задача неограниченна","Нужно сменить знак целевой функции"]],
 [7,2,"Nella programmazione lineare intera (PLI), il valore ottimo della PLI (massimizzazione) rispetto al suo rilassamento continuo è…","В целочисленном программировании (PLI) оптимальное значение (максимум) по сравнению с непрерывной релаксацией…",
  ["Minore o uguale (≤)","Sempre strettamente maggiore","Sempre identico","Impossibile da confrontare"],
  "I punti interi sono un sottoinsieme della regione continua.","Целые точки — подмножество непрерывной области.",
  "Rimuovere il vincolo di interezza allarga la regione ammissibile, quindi il massimo del rilassamento continuo è un limite superiore (upper bound) per la PLI: z*_PLI ≤ z*_LP.",
  "Отказ от целочисленности расширяет допустимую область, поэтому максимум релаксации — верхняя оценка для PLI: z*_PLI ≤ z*_LP.",
  ["Меньше или равно (≤)","Всегда строго больше","Всегда равно","Сравнить нельзя"]],
 [7,2,"Nel Branch & Bound per un problema di massimizzazione, quando si può potare (fathom) un nodo dell'albero?","В методе ветвей и границ (Branch & Bound) для задачи максимизации когда можно отсечь узел?",
  ["Se il suo upper bound (rilassamento) è ≤ alla migliore soluzione intera già trovata, o è inammissibile, o è già intero","Solo se tutte le variabili sono uguali a 1","Mai prima di visitare tutte le foglie","Quando il tempo supera 1 secondo"],
  "Non può migliorare il record attuale.","Узел не сможет улучшить текущий рекорд.",
  "Si chiude un nodo in tre casi: (1) sottoproblema inammissibile; (2) ottimo del rilassamento già intero (nuovo candidato); (3) bound ≤ incumbent (impossibile fare meglio).",
  "Узел закрывается в трёх случаях: (1) подзадача несовместна; (2) решение релаксации уже целочисленно; (3) оценка ≤ текущего рекорда.",
  ["Если верхняя оценка ≤ лучшего найденного целого решения, либо подзадача несовместна, либо решение уже целое","Только если все переменные равны 1","Никогда до обхода всех листьев","Через 1 секунду"]]
];
roExtra.forEach(x=>q.push(x));

QUIZ.add({id:"ro",q});
})();
