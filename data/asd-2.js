// Algoritmi e Strutture Dati — generated exercises: "run the algorithm by hand".
// Answers and step-by-step explanations are computed here, so they are always correct.
(()=>{
const {r,int,pick,distinct,wrongs}=QUIZ.gen(20261109),q=[];
const L=a=>"["+a.join(", ")+"]";
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const num=(ok,c,min=-Infinity)=>wrongs(ok,[...c,ok+1,ok-1,ok+2,ok-2,ok+3,ok+4,ok+5,ok+6,ok+7].filter(x=>x>=min));
const seen=new Set,add=(sec,lv,qi,qr,ok,wr,hi,hr,ei,er,oru)=>{if(seen.has(qi))return;seen.add(qi);q.push([sec,lv,qi,qr,[ok,...wr].map(String),hi,hr,ei,er,oru])}; // random draws can repeat
const times=(n,f)=>{for(let i=0;i<n;i++)f(i)};
// bilingual step lists: steps = [[it, ru], ...]
const J=(steps,k)=>steps.map(s=>s[k]).join("\n");

// ---- QuickSort Partition (pivot = last), 1-based
function partition(a){a=a.slice();const n=a.length,x=a[n-1];let i=-1;const st=[];
 for(let j=0;j<n-1;j++){if(a[j]<=x){i++;const v=a[j];[a[i],a[j]]=[a[j],a[i]];
   st.push([`j=${j+1}: ${v} ≤ ${x} → i=${i+1}, scambio A[${i+1}]↔A[${j+1}] → ${L(a)}`,`j=${j+1}: ${v} ≤ ${x} → i=${i+1}, обмен A[${i+1}]↔A[${j+1}] → ${L(a)}`])}
  else st.push([`j=${j+1}: ${a[j]} > ${x} → niente`,`j=${j+1}: ${a[j]} > ${x} → ничего`])}
 [a[i+1],a[n-1]]=[a[n-1],a[i+1]];
 st.push([`Fine: scambio A[${i+2}]↔A[${n}] (pivot al suo posto) → ${L(a)}`,`Конец: обмен A[${i+2}]↔A[${n}] (pivot на своё место) → ${L(a)}`]);
 return{a,q:i+2,x,st}}
times(18,()=>{const a=distinct(int(5,8),1,40),{q:k,x}=partition(a),n=a.length,c=k-1,small=a.slice(0,n-1).filter(v=>v<=x);
 add(3,2,`Partition(A, 1, ${n}) con A = ${L(a)}. Quale q restituisce?`,`Partition(A, 1, ${n}) при A = ${L(a)}. Какое q вернётся?`,k,num(k,[k+1,k-1,n,c,n-k+1]),
  `Pivot = ${x}. Conta gli elementi ≤ ${x}.`,`Pivot = ${x}. Посчитай элементы ≤ ${x}.`,
  `1) Il pivot è l'ultimo elemento: x = ${x}.\n2) Elementi (pivot escluso) ≤ ${x}: ${small.length?small.join(", "):"nessuno"} → sono ${c}.\n3) Dopo Partition questi ${c} stanno a sinistra, nelle posizioni 1…${c}, e il pivot subito dopo.\n4) q = p + ${c} = 1 + ${c} = ${k}.`,
  `1) Pivot — последний элемент: x = ${x}.\n2) Элементы (кроме pivot) ≤ ${x}: ${small.length?small.join(", "):"нет"} → их ${c}.\n3) После Partition эти ${c} стоят слева на позициях 1…${c}, а pivot сразу за ними.\n4) q = p + ${c} = 1 + ${c} = ${k}.`)});
times(12,()=>{const a=distinct(int(5,7),1,30),{a:b,q:k,x,st}=partition(a),n=a.length;
 const stable=[...a.slice(0,n-1).filter(v=>v<=x),x,...a.slice(0,n-1).filter(v=>v>x)];
 const s2=b.slice();if(k<n)[s2[k],s2[n-1]]=[s2[n-1],s2[k]];
 add(3,3,`Partition(A, 1, ${n}) con A = ${L(a)}. Come diventa A dopo Partition?`,`Partition(A, 1, ${n}) при A = ${L(a)}. Каким станет A после Partition?`,L(b),
  wrongs(L(b),[L(stable),L(a.slice().sort((u,v)=>u-v)),L(s2),L(a),L([x,...a.slice(0,n-1)]),L(sh(a)),L(sh(a)),L(sh(a))]),
  `Traccia i ed esegui ogni scambio A[i] ↔ A[j]; alla fine A[i+1] ↔ A[r].`,`Веди i и выполняй каждый обмен A[i] ↔ A[j]; в конце A[i+1] ↔ A[r].`,
  `Pivot x = ${x}, i parte da 0.\n${J(st,0)}\nRisultato ${L(b)}, q = ${k}. Nota: la parte destra NON resta nell'ordine originale.`,
  `Pivot x = ${x}, i = 0.\n${J(st,1)}\nРезультат ${L(b)}, q = ${k}. Заметь: правая часть НЕ сохраняет исходный порядок.`)});

// ---- CountingSort
function counting(a,k){const C=Array(k+1).fill(0);a.forEach(v=>C[v]++);const C2=C.slice();
 for(let i=1;i<=k;i++)C[i]+=C[i-1];const C3=C.slice(),fill={},st=[];
 for(let j=a.length;j>=1;j--){const v=a[j-1];fill[C[v]]=j;st.push([`j=${j}: A[${j}]=${v} → B[${C[v]}] ← ${v}, C[${v}] diventa ${C[v]-1}`,`j=${j}: A[${j}]=${v} → B[${C[v]}] ← ${v}, C[${v}] становится ${C[v]-1}`]);C[v]--}
 return{C2,C3,fill,st}}
const cumul=C2=>{let s=0;return C2.map((c,i)=>{s+=c;return i===0?`C[0] = ${c}`:`C[${i}] = ${s-c} + ${c} = ${s}`}).join("; ")};
times(8,()=>{const k=int(3,5),a=Array.from({length:int(5,8)},()=>int(0,k)),{C2,C3}=counting(a,k);
 const cnt=C2.map((c,i)=>`${i}→${c}`).join(", ");
 add(3,1,`CountingSort con A = ${L(a)}, k = ${k}. Valore di C dopo la riga 2 (conteggio)?`,`CountingSort при A = ${L(a)}, k = ${k}. Чему равен C после строки 2 (подсчёт)?`,L(C2),
  wrongs(L(C2),[L(C3),L(C2.map(v=>v+1)),L(C2.slice().reverse()),L(C3.map(v=>v-1)),L(C2.map((v,i)=>i===0?v+1:v))]),
  `C[i] = quante volte compare i.`,`C[i] = сколько раз встречается i.`,
  `La riga 2 scorre A e per ogni valore v fa C[v] + 1. Quindi C[i] = quante volte compare i in A.\nConta valore per valore (da 0 a ${k}): ${cnt}.\nC = ${L(C2)}. (Le somme cumulative arrivano solo alla riga 3.)`,
  `Строка 2 проходит по A и для каждого значения v делает C[v] + 1. Значит C[i] = сколько раз i встречается в A.\nСчитаем по значениям (от 0 до ${k}): ${cnt}.\nC = ${L(C2)}. (Накопленные суммы появятся только в строке 3.)`)});
times(8,()=>{const k=int(3,5),a=Array.from({length:int(5,8)},()=>int(0,k)),{C2,C3}=counting(a,k);
 add(3,3,`CountingSort con A = ${L(a)}, k = ${k}. Valore di C dopo la riga 3 (somme cumulative)?`,`CountingSort при A = ${L(a)}, k = ${k}. Чему равен C после строки 3 (накопленные суммы)?`,L(C3),
  wrongs(L(C3),[L(C2),L(C3.map(v=>v-1)),L([0,...C3.slice(0,k)]),L(C3.map(v=>v+1)),L(C3.slice().reverse())]),
  `Prima conta, poi C[i] ← C[i] + C[i−1]: quanti elementi ≤ i.`,`Сначала подсчёт, потом C[i] ← C[i] + C[i−1]: сколько элементов ≤ i.`,
  `1) Dopo la riga 2 (conteggi): C = ${L(C2)}.\n2) Riga 3: da sinistra, ogni casella = se stessa + quella prima:\n${cumul(C2)}.\n3) C = ${L(C3)}. Significato: C[i] = quanti elementi sono ≤ i = ultima posizione del valore i in B.`,
  `1) После строки 2 (количества): C = ${L(C2)}.\n2) Строка 3: слева направо, каждая клетка = она сама + предыдущая:\n${cumul(C2)}.\n3) C = ${L(C3)}. Смысл: C[i] = сколько элементов ≤ i = последняя позиция значения i в B.`)});
times(8,()=>{const k=int(2,4),a=Array.from({length:int(5,7)},()=>int(0,k)),n=a.length,{C3,fill,st}=counting(a,k),pos=int(1,n),j=fill[pos];
 add(3,3,`CountingSort con A = ${L(a)}, k = ${k}. Per quale j (righe 5–7, da length[A] a 1) viene scritto B[${pos}]?`,`CountingSort при A = ${L(a)}, k = ${k}. При каком j (строки 5–7, от length[A] к 1) записывается B[${pos}]?`,`j = ${j}`,
  wrongs(`j = ${j}`,sh(Array.from({length:n},(_,i)=>`j = ${i+1}`))),
  `C dopo la riga 3 = ${L(C3)}. Vai da destra: B[C[A[j]]] ← A[j], poi C[A[j]]−−.`,`C после строки 3 = ${L(C3)}. Иди справа: B[C[A[j]]] ← A[j], затем C[A[j]]−−.`,
  `C dopo la riga 3 = ${L(C3)}. Ora da j = ${n} verso 1:\n${J(st,0)}\nB[${pos}] viene scritto per j = ${j}.`,
  `C после строки 3 = ${L(C3)}. Теперь от j = ${n} к 1:\n${J(st,1)}\nB[${pos}] записывается при j = ${j}.`)});

// ---- Heap
function heapify(A,i,n,st){for(;;){const l=2*i,rr=2*i+1;let m=i;if(l<=n&&A[l]>A[m])m=l;if(rr<=n&&A[rr]>A[m])m=rr;
 if(m===i){st&&st.push([`  ${A[i]} (indice ${i}) è ≥ dei figli → stop`,`  ${A[i]} (индекс ${i}) ≥ детей → стоп`]);return}
 st&&st.push([`  ${A[i]} (indice ${i}) < figlio maggiore ${A[m]} (indice ${m}) → scambio`,`  ${A[i]} (индекс ${i}) < бо́льший ребёнок ${A[m]} (индекс ${m}) → обмен`]);
 [A[i],A[m]]=[A[m],A[i]];i=m}}
const build=(a,st)=>{const A=[0,...a];for(let i=a.length>>1;i>=1;i--){st&&st.push([`Max-Heapify(${i}):`,`Max-Heapify(${i}):`]);heapify(A,i,a.length,st);st&&st.push([`  → ${L(A.slice(1))}`,`  → ${L(A.slice(1))}`])}return A.slice(1)};
const idx=a=>a.map((v,i)=>`${i+1}:${v}`).join("  ");
times(8,()=>{const a=distinct(int(6,10),1,60),n=a.length,i=int(1,n>>1),A=[0,...a],v=A[i],ok=A[2*i];
 add(6,1,`Array A = ${L(a)} (indici da 1, prima di Build-Max-Heap). Figlio sinistro del nodo con valore ${v}?`,`Массив A = ${L(a)} (индексы с 1, до Build-Max-Heap). Левый ребёнок узла со значением ${v}?`,ok,
  wrongs(ok,[A[2*i+1],A[i>>1],A[i+1],A[2*i-1],...sh(a)].filter(x=>x!==undefined&&x!==0)),
  `${v} è all'indice ${i}: figlio sinistro = 2·${i}.`,`${v} стоит на индексе ${i}: левый ребёнок = 2·${i}.`,
  `Scrivi gli indici: ${idx(a)}.\n${v} sta all'indice ${i}. Figlio sinistro = 2·${i} = ${2*i} → A[${2*i}] = ${ok}.${A[2*i+1]!==undefined?` (Il destro sarebbe A[${2*i+1}] = ${A[2*i+1]}.)`:""}`,
  `Выпиши индексы: ${idx(a)}.\n${v} на индексе ${i}. Левый ребёнок = 2·${i} = ${2*i} → A[${2*i}] = ${ok}.${A[2*i+1]!==undefined?` (Правый был бы A[${2*i+1}] = ${A[2*i+1]}.)`:""}`)});
times(8,()=>{const a=distinct(int(6,10),1,60),n=a.length,i=int(2,n),A=[0,...a],v=A[i],p=i>>1,ok=A[p];
 add(6,1,`Array A = ${L(a)} (indici da 1). Padre del nodo con valore ${v}?`,`Массив A = ${L(a)} (индексы с 1). Родитель узла со значением ${v}?`,ok,
  wrongs(ok,[A[i-1],A[2*i],A[p+1],A[1],A[i+1],...sh(a)].filter(x=>x!==undefined&&x!==0&&x!==v)),
  `${v} è all'indice ${i}: padre = ⌊${i}/2⌋.`,`${v} на индексе ${i}: родитель = ⌊${i}/2⌋.`,
  `Scrivi gli indici: ${idx(a)}.\n${v} sta all'indice ${i}. Padre = ⌊${i}/2⌋ = ${p} (si butta la parte decimale) → A[${p}] = ${ok}.`,
  `Выпиши индексы: ${idx(a)}.\n${v} на индексе ${i}. Родитель = ⌊${i}/2⌋ = ${p} (дробную часть отбрасываем) → A[${p}] = ${ok}.`)});
times(10,()=>{const a=distinct(int(6,9),1,50),st=[],b=build(a,st),v=pick(a),ok=b.indexOf(v)+1;
 add(6,3,`Build-Max-Heap su A = ${L(a)}. In quale indice si trova ${v} dopo?`,`Build-Max-Heap на A = ${L(a)}. На каком индексе окажется ${v}?`,ok,
  num(ok,[a.indexOf(v)+1,ok+1,ok-1,a.length-ok+1].filter(x=>x>=1&&x<=a.length)),
  `Max-Heapify da i = ${a.length>>1} fino a 1, scambiando col figlio maggiore.`,`Max-Heapify от i = ${a.length>>1} до 1, меняя с бо́льшим ребёнком.`,
  `n = ${a.length} → si parte da i = ⌊${a.length}/2⌋ = ${a.length>>1} e si scende fino a 1.\n${J(st,0)}\nRisultato ${L(b)} → ${v} all'indice ${ok}.`,
  `n = ${a.length} → начинаем с i = ⌊${a.length}/2⌋ = ${a.length>>1} и идём до 1.\n${J(st,1)}\nРезультат ${L(b)} → ${v} на индексе ${ok}.`)});
times(6,()=>{const a=distinct(6,1,40),st=[],b=build(a,st),one=[0,...a];heapify(one,1,6);
 add(6,3,`Build-Max-Heap su A = ${L(a)}. Risultato?`,`Build-Max-Heap на A = ${L(a)}. Результат?`,L(b),
  wrongs(L(b),[L(a.slice().sort((x,y)=>y-x)),L(one.slice(1)),L(a),L([Math.max(...a),...a.filter(x=>x!==Math.max(...a))]),L(sh(b)),L(sh(b)),L(sh(b))]),
  `i = 3, 2, 1: Max-Heapify su ognuno.`,`i = 3, 2, 1: Max-Heapify на каждом.`,
  `${J(st,0)}\nRisultato ${L(b)}. Non è ordinato: vale solo padre ≥ figli.`,`${J(st,1)}\nРезультат ${L(b)}. Он не отсортирован: верно только родитель ≥ дети.`)});
times(10,()=>{const h=build(distinct(int(5,7),1,40));let v;do v=int(1,60);while(h.includes(v));
 const A=[0,...h,v];let i=A.length-1;const one=A.slice();if(one[i]>one[i>>1])[one[i],one[i>>1]]=[one[i>>1],one[i]];
 const st=[[`Metto ${v} in fondo, indice ${i}: ${L(A.slice(1))}`,`Кладём ${v} в конец, индекс ${i}: ${L(A.slice(1))}`]];
 while(i>1&&A[i]>A[i>>1]){st.push([`${v} > padre ${A[i>>1]} (indice ${i>>1}) → scambio`,`${v} > родитель ${A[i>>1]} (индекс ${i>>1}) → обмен`]);[A[i],A[i>>1]]=[A[i>>1],A[i]];i>>=1}
 st.push(i===1?[`${v} è arrivato alla radice → stop`,`${v} дошёл до корня → стоп`]:[`${v} ≤ padre ${A[i>>1]} → stop`,`${v} ≤ родитель ${A[i>>1]} → стоп`]);
 add(6,2,`Max-Heap-Insert del valore ${v} nell'heap ${L(h)}. Risultato?`,`Max-Heap-Insert значения ${v} в кучу ${L(h)}. Результат?`,L(A.slice(1)),
  wrongs(L(A.slice(1)),[L([...h,v]),L(one.slice(1)),L([v,...h]),L([...h,v].sort((x,y)=>y-x)),L(sh(A.slice(1))),L(sh(A.slice(1))),L(sh(A.slice(1)))]),
  `In fondo all'array, poi risale finché è maggiore del padre.`,`В конец массива, затем всплывает, пока больше родителя.`,
  `${J(st,0)}\nRisultato: ${L(A.slice(1))}.`,`${J(st,1)}\nРезультат: ${L(A.slice(1))}.`)});
times(6,()=>{const a=distinct(int(6,8),1,50),n=a.length,A=[0,...build(a)],s=int(2,n-1);let ok,max,after;const st=[[`Dopo Build-Max-Heap: ${L(A.slice(1))}`,`После Build-Max-Heap: ${L(A.slice(1))}`]];
 for(let i=n;i>=2;i--){[A[1],A[i]]=[A[i],A[1]];
  if(i-1>=s)st.push([`heap-size ${i}→${i-1}: scambio A[1]↔A[${i}] → radice = ${A[1]}${i-1===s?" ← qui":""}`,`heap-size ${i}→${i-1}: обмен A[1]↔A[${i}] → корень = ${A[1]}${i-1===s?" ← здесь":""}`]);
  if(i-1===s){ok=A[1];max=A[i];heapify(A,1,i-1);after=A[1]}else{heapify(A,1,i-1);if(i-1>s)st.push([`  Max-Heapify → ${L(A.slice(1,i))} | ${L(A.slice(i))}`,`  Max-Heapify → ${L(A.slice(1,i))} | ${L(A.slice(i))}`])}}
 add(6,3,`HeapSort su A = ${L(a)}. Quando heap-size diventa ${s}, quale valore è in A[1] (prima di Max-Heapify)?`,`HeapSort на A = ${L(a)}. Когда heap-size становится ${s}, какое значение в A[1] (до Max-Heapify)?`,ok,
  wrongs(ok,[max,after,...sh(a)].filter(x=>x!==undefined)),
  `È l'elemento appena spostato da A[${s+1}].`,`Это элемент, только что перенесённый из A[${s+1}].`,
  `${J(st,0)}\nQuando heap-size diventa ${s}, in radice c'è ${ok} (arrivato da A[${s+1}]); il massimo ${max} è andato in fondo.`,
  `${J(st,1)}\nКогда heap-size становится ${s}, в корне ${ok} (пришёл из A[${s+1}]); максимум ${max} ушёл в конец.`)});

// ---- Stack / Queue
times(20,t=>{const stack=t%2===0,ops=[],S=[],Q=[],st=[];let vals=distinct(8,1,20),vi=0;
 const show=()=>stack?L(S):L(Q);
 const doOp=o=>{if(o==="pop"){const out=stack?S.pop():Q.shift();stack?Q.shift():S.pop();st.push([`${stack?"Pop":"Dequeue"}() → esce ${out}; ora ${show()}`,`${stack?"Pop":"Dequeue"}() → выходит ${out}; теперь ${show()}`])}
  else{S.push(o);Q.push(o);st.push([`${stack?"Push":"Enqueue"}(${o}) → ${show()}`,`${stack?"Push":"Enqueue"}(${o}) → ${show()}`])}ops.push(o)};
 for(let s=0;s<int(5,8);s++){if(S.length&&r()<.4)doOp("pop");else doOp(vals[vi++])}
 if(!S.length)doOp(vals[vi++]);
 const it=ops.map(o=>o==="pop"?(stack?"Pop()":"Dequeue()"):(stack?`Push(${o})`:`Enqueue(${o})`)).join(", ");
 const ok=stack?S[S.length-1]:Q[0],other=stack?Q[0]:S[S.length-1];
 add(2,t<10?1:2,`${stack?"Pila":"Coda"} vuota, operazioni: ${it}. Cosa restituisce ${stack?"Top()":"First()"}?`,`${stack?"Пустой стек":"Пустая очередь"}, операции: ${it}. Что вернёт ${stack?"Top()":"First()"}?`,ok,
  wrongs(ok,[other,...sh(vals.slice(0,vi)),...vals.slice(vi)]),
  stack?"LIFO: in cima c'è l'ultimo rimasto.":"FIFO: davanti c'è il più vecchio rimasto.",stack?"LIFO: сверху последний оставшийся.":"FIFO: впереди самый старый из оставшихся.",
  `Scriviamo il contenuto dopo ogni operazione (${stack?"dal fondo alla cima":"dal primo all'ultimo"}):\n${J(st,0)}\n${stack?"Top() legge la cima (l'ultimo elemento)":"First() legge il primo"}: ${ok}.`,
  `Выписываем содержимое после каждой операции (${stack?"снизу вверх":"от первого к последнему"}):\n${J(st,1)}\n${stack?"Top() смотрит на верхний (последний)":"First() смотрит на первого"}: ${ok}.`)});

// ---- BST
function bst(vals){const root={v:vals[0]};for(const v of vals.slice(1)){let n=root;for(;;){const d=v<n.v?"l":"r";if(!n[d]){n[d]={v,p:n};break}n=n[d]}}return root}
const find=(t,v)=>{let n=t,c=0;const path=[];while(n){c++;path.push(n.v);if(n.v===v)return{n,c,path};n=v<n.v?n.l:n.r}return{n:null,c,path}};
const height=n=>n?1+Math.max(height(n.l),height(n.r)):-1;
const longest=n=>!n?[]:[n.v,...(height(n.l)>=height(n.r)?longest(n.l):longest(n.r))];
const steps=(path,v)=>path.map(x=>x===v?[`${x}: trovato`,`${x}: найдено`]:v<x?[`${v} < ${x} → sinistra`,`${v} < ${x} → влево`]:[`${v} > ${x} → destra`,`${v} > ${x} → вправо`]);
times(10,t0=>{const vals=distinct(int(7,10),1,60),t=bst(vals),v=pick(vals.slice(1)),{n,path}=find(t,v),ok=n.p.v;
 const sp=steps(path.slice(0,-1),v);
 add(4,t0<5?1:2,`Si inseriscono in un BST, in ordine: ${vals.join(", ")}. Chi è il padre di ${v}?`,`В BST вставляют по порядку: ${vals.join(", ")}. Кто родитель ${v}?`,ok,
  wrongs(ok,sh(vals.filter(x=>x!==v))),
  `Scendi dalla radice ${vals[0]}: minore → sinistra, maggiore → destra.`,`Спускайся от корня ${vals[0]}: меньше → влево, больше → вправо.`,
  `Quando ${v} viene inserito scende così:\n${J(sp,0)}\nIl posto è vuoto sotto ${ok} → ${v} diventa figlio ${v<ok?"sinistro":"destro"} di ${ok}.`,
  `При вставке ${v} спускается так:\n${J(sp,1)}\nПод ${ok} пусто → ${v} становится ${v<ok?"левым":"правым"} ребёнком ${ok}.`)});
times(10,t2=>{const vals=distinct(int(7,10),1,60),t=bst(vals);let v;if(t2%2)v=pick(vals);else do v=int(1,60);while(vals.includes(v));
 const {c:ok,path}=find(t,v),sp=steps(path,v),found=vals.includes(v);
 add(4,2,`BST ottenuto inserendo ${vals.join(", ")}. Quanti confronti (nodi visitati) per cercare ${v}?`,`BST после вставки ${vals.join(", ")}. Сколько сравнений (посещённых узлов) при поиске ${v}?`,ok,
  num(ok,[ok+1,ok-1,height(t)+1],1),
  `Conta i nodi sul cammino dalla radice${found?"":" fino al nil"}.`,`Считай узлы на пути от корня${found?"":" до nil"}.`,
  `Cammino della ricerca:\n${J(sp,0)}${found?"":"\n→ posto vuoto (nil): "+v+" non c'è"}\nNodi visitati: ${path.join(", ")} → ${ok} confronti.`,
  `Путь поиска:\n${J(sp,1)}${found?"":"\n→ пустое место (nil): "+v+" нет"}\nПосещённые узлы: ${path.join(", ")} → ${ok} сравнений.`)});
times(6,()=>{const vals=distinct(int(6,9),1,50),t=bst(vals),ok=height(t),lp=longest(t);
 add(4,3,`Altezza (in archi) del BST ottenuto inserendo ${vals.join(", ")}?`,`Высота (в рёбрах) BST после вставки ${vals.join(", ")}?`,ok,
  num(ok,[ok+1,ok-1,vals.length-1,Math.floor(Math.log2(vals.length))],0),
  `Disegna l'albero e conta gli archi del cammino più lungo.`,`Нарисуй дерево и посчитай рёбра самого длинного пути.`,
  `Disegna l'albero inserendo un valore alla volta. Il cammino più lungo dalla radice a una foglia è ${lp.join(" → ")}: ${lp.length} nodi = ${ok} archi. L'altezza conta gli archi, non i nodi.`,
  `Рисуем дерево, вставляя по одному значению. Самый длинный путь от корня к листу: ${lp.join(" → ")}: ${lp.length} узлов = ${ok} рёбер. Высота считает рёбра, а не узлы.`)});

// ---- Graphs
function graph(n,m){const E=new Set,adj=Array.from({length:n+1},()=>[]);
 const addE=(a,b)=>{if(a===b)return;const k=a<b?a+"-"+b:b+"-"+a;if(E.has(k))return;E.add(k);adj[a].push(b);adj[b].push(a)};
 for(let v=2;v<=n;v++)addE(v,int(1,v-1));while(E.size<m)addE(int(1,n),int(1,n));
 adj.forEach(l=>l.sort((x,y)=>x-y));return{E:[...E].sort((x,y)=>{const[a,b]=x.split("-").map(Number),[c,d]=y.split("-").map(Number);return a-c||b-d}).map(e=>e.replace("-","–")),adj}}
function bfs(adj,s){const d={[s]:0},order=[s],Q=[s],st=[];while(Q.length){const u=Q.shift(),nw=[];for(const v of adj[u])if(!(v in d)){d[v]=d[u]+1;order.push(v);Q.push(v);nw.push(v)}
 st.push([`estraggo ${u}: nuovi grigi ${nw.length?nw.map(v=>v+" (d="+d[v]+")").join(", "):"nessuno"}; coda = [${Q.join(", ")}]`,`достаём ${u}: новые серые ${nw.length?nw.map(v=>v+" (d="+d[v]+")").join(", "):"нет"}; очередь = [${Q.join(", ")}]`])}
 return{d,order,st}}
function dfs(adj,s){const d={},f={},st=[];let time=0,dep=0;const pad=()=>"  ".repeat(dep);
 const visit=u=>{d[u]=++time;st.push([`${pad()}entro in ${u} (d=${time})`,`${pad()}вошли в ${u} (d=${time})`]);dep++;for(const v of adj[u])if(!(v in d))visit(v);dep--;f[u]=++time;st.push([`${pad()}esco da ${u} (f=${time})`,`${pad()}вышли из ${u} (f=${time})`])};
 visit(s);return{d,f,st}}
const adjTxt=(adj,n)=>Array.from({length:n},(_,i)=>`${i+1}: ${adj[i+1].join(",")}`).join(" | ");
times(8,()=>{const n=int(6,7),g=graph(n,n+int(1,3)),{d,st}=bfs(g.adj,1),v=int(2,n),ok=d[v];
 add(7,2,`Grafo non orientato con archi ${g.E.join(", ")}. BFS da 1: d[${v}] = ?`,`Неориентированный граф с рёбрами ${g.E.join(", ")}. BFS из 1: d[${v}] = ?`,ok,
  num(ok,[ok+1,ok-1,ok+2],0),
  `d = numero minimo di archi da 1.`,`d = минимальное число рёбер от 1.`,
  `Vicini: ${adjTxt(g.adj,n)}.\nInizio: 1 grigio, d=0, coda = [1].\n${J(st,0)}\nd[${v}] = ${ok}.`,
  `Соседи: ${adjTxt(g.adj,n)}.\nСтарт: 1 серая, d=0, очередь = [1].\n${J(st,1)}\nd[${v}] = ${ok}.`)});
times(6,()=>{const n=6,g=graph(n,n+int(1,3)),{order,st}=bfs(g.adj,1),ok=order.join(", "),df=dfs(g.adj,1);
 const dorder=Object.keys(df.d).sort((a,b)=>df.d[a]-df.d[b]).join(", ");
 add(7,3,`Grafo non orientato con archi ${g.E.join(", ")}. BFS da 1 (vicini in ordine crescente): ordine in cui i vertici diventano GRAY?`,`Неориентированный граф с рёбрами ${g.E.join(", ")}. BFS из 1 (соседи по возрастанию): порядок, в котором вершины становятся GRAY?`,ok,
  wrongs(ok,[dorder,[1,...sh(order.slice(1))].join(", "),[1,...sh(order.slice(1))].join(", "),[1,2,3,4,5,6].join(", "),[1,...sh(order.slice(1))].join(", ")]),
  `Usa una coda: estrai, metti in coda i vicini bianchi in ordine crescente.`,`Используй очередь: извлекай, ставь в очередь белых соседей по возрастанию.`,
  `Vicini: ${adjTxt(g.adj,n)}.\nInizio: 1 grigio, coda = [1].\n${J(st,0)}\nOrdine in cui diventano grigi: ${ok}. (Attenzione: la DFS darebbe ${dorder}.)`,
  `Соседи: ${adjTxt(g.adj,n)}.\nСтарт: 1 серая, очередь = [1].\n${J(st,1)}\nПорядок, в котором становятся серыми: ${ok}. (Внимание: DFS дал бы ${dorder}.)`)});
times(8,t=>{const n=int(5,6),g=graph(n,n+int(0,2)),{d,f,st}=dfs(g.adj,1),v=int(1,n),useF=t%2===0,ok=useF?f[v]:d[v];
 add(7,3,`Grafo non orientato con archi ${g.E.join(", ")}. DFS da 1 (vicini in ordine crescente, time parte da 0): ${useF?"f":"d"}[${v}] = ?`,`Неориентированный граф с рёбрами ${g.E.join(", ")}. DFS из 1 (соседи по возрастанию, time с 0): ${useF?"f":"d"}[${v}] = ?`,ok,
  num(ok,[useF?d[v]:f[v],ok+1,ok-1,ok+2],1),
  `time+1 all'ingresso (d) e all'uscita (f).`,`time+1 при входе (d) и выходе (f).`,
  `Vicini: ${adjTxt(g.adj,n)}.\nOgni volta che entri o esci da un vertice, time aumenta di 1. Entri nel primo vicino BIANCO in ordine crescente.\n${J(st,0)}\n${useF?"f":"d"}[${v}] = ${ok}.`,
  `Соседи: ${adjTxt(g.adj,n)}.\nКаждый вход в вершину и выход из неё увеличивает time на 1. Входим в первого БЕЛОГО соседа по возрастанию.\n${J(st,1)}\n${useF?"f":"d"}[${v}] = ${ok}.`)});
const Ln="ABCDEF";
function wgraph(n){const g=graph(n,n+int(1,3));const W={};g.E.forEach(e=>W[e]=int(1,9));
 const w=(a,b)=>W[(a<b?a+"–"+b:b+"–"+a)];return{...g,W,w,txt:g.E.map(e=>{const[a,b]=e.split("–").map(Number);return `${Ln[a-1]}–${Ln[b-1]} ${W[e]}`}).join(", ")}}
times(8,()=>{const n=5,g=wgraph(n),d=Array(n+1).fill(Infinity),done=new Set,st=[];d[1]=0;
 while(done.size<n){let u=-1;for(let v=1;v<=n;v++)if(!done.has(v)&&(u<0||d[v]<d[u]))u=v;done.add(u);const ch=[];
  for(const v of g.adj[u]){if(done.has(v))continue;const nd=d[u]+g.w(u,v);if(d[v]>nd){ch.push([`${Ln[v-1]}: ${d[u]}+${g.w(u,v)} = ${nd} < ${d[v]===Infinity?"∞":d[v]} → ${nd}`,`${Ln[v-1]}: ${d[u]}+${g.w(u,v)} = ${nd} < ${d[v]===Infinity?"∞":d[v]} → ${nd}`]);d[v]=nd}
   else ch.push([`${Ln[v-1]}: ${d[u]}+${g.w(u,v)} = ${nd} ≥ ${d[v]} → resta`,`${Ln[v-1]}: ${d[u]}+${g.w(u,v)} = ${nd} ≥ ${d[v]} → без изменений`])}
  st.push([`Estraggo ${Ln[u-1]} (d=${d[u]}): ${ch.length?ch.map(c=>c[0]).join("; "):"nessun vicino da aggiornare"}`,`Извлекаем ${Ln[u-1]} (d=${d[u]}): ${ch.length?ch.map(c=>c[1]).join("; "):"соседей для обновления нет"}`])}
 const v=int(2,n),ok=d[v],direct=g.adj[1].includes(v)?g.w(1,v):ok+3;
 add(7,3,`Grafo non orientato pesato: ${g.txt}. Dijkstra da A: d[${Ln[v-1]}] = ?`,`Неориентированный взвешенный граф: ${g.txt}. Dijkstra из A: d[${Ln[v-1]}] = ?`,ok,
  num(ok,[direct,ok+1,ok-1,ok+2],1),
  `Estrai sempre il vertice con d minimo e rilassa i vicini.`,`Всегда извлекай вершину с минимальным d и релаксируй соседей.`,
  `Inizio: d[A] = 0, gli altri ∞.\n${J(st,0)}\nd[${Ln[v-1]}] = ${ok}.${direct!==ok&&g.adj[1].includes(v)?` (L'arco diretto A–${Ln[v-1]} costa ${direct}: non è la strada migliore.)`:""}`,
  `Старт: d[A] = 0, остальные ∞.\n${J(st,1)}\nd[${Ln[v-1]}] = ${ok}.${direct!==ok&&g.adj[1].includes(v)?` (Прямое ребро A–${Ln[v-1]} стоит ${direct}: это не лучший путь.)`:""}`)});
times(7,()=>{const n=int(5,6),g=wgraph(n),P=Array.from({length:n+1},(_,i)=>i),fs=x=>P[x]===x?x:(P[x]=fs(P[x]));
 let tot=0;const st=[],taken=[];
 g.E.slice().sort((a,b)=>g.W[a]-g.W[b]).forEach(e=>{const[a,b]=e.split("–").map(Number),nm=Ln[a-1]+"–"+Ln[b-1]+" ("+g.W[e]+")";
  if(taken.length===n-1)return;
  if(fs(a)!==fs(b)){P[fs(a)]=fs(b);tot+=g.W[e];taken.push(g.W[e]);st.push([`${nm}: estremi in pezzi diversi → preso`,`${nm}: концы в разных кусках → берём`])}
  else st.push([`${nm}: già collegati → scartato (ciclo)`,`${nm}: уже соединены → отбрасываем (цикл)`])});
 const all=Object.values(g.W).reduce((a,b)=>a+b,0);
 add(7,3,`Grafo non orientato pesato: ${g.txt}. Peso totale del MST?`,`Неориентированный взвешенный граф: ${g.txt}. Общий вес MST?`,tot,
  num(tot,[all,tot+1,tot-1,tot+2],1),
  `Kruskal: archi in ordine di peso, scarta quelli che chiudono un ciclo.`,`Kruskal: рёбра по весу, отбрасывай замыкающие цикл.`,
  `Kruskal: archi dal più leggero, ci fermiamo a ${n-1} archi (V−1).\n${J(st,0)}\nPeso: ${taken.join(" + ")} = ${tot}.`,
  `Kruskal: рёбра от лёгких, останавливаемся на ${n-1} рёбрах (V−1).\n${J(st,1)}\nВес: ${taken.join(" + ")} = ${tot}.`)});

// ---- Master theorem: all combinations with integer p = log_b a
const sup=e=>e===0?"1":e===1?"n":"n"+"⁰¹²³⁴"[e];
const th=(p,k)=>p>k?`Θ(${sup(p)})`:p===k?(p===0?"Θ(log n)":`Θ(${sup(p)} log n)`):`Θ(${sup(k)})`;
[[1,2,0],[2,2,1],[4,2,2],[8,2,3],[3,3,1],[9,3,2],[1,3,0]].forEach(([a,b,p])=>[0,1,2,3].forEach(k=>{
 const ok=th(p,k),T=`T(n) = ${a===1?"":a}T(n/${b}) + ${sup(k)}`;
 add(1,p===k?3:2,`Soluzione di ${T}?`,`Решение ${T}?`,ok,wrongs(ok,[th(p,p),th(k,k),`Θ(${sup(Math.max(p,k))} log n)`,`Θ(${sup(p+1)})`,`Θ(${sup(k+1)})`,"Θ(n log n)","Θ(n²)","Θ(n)","Θ(log n)","Θ(n³)","Θ(n² log n)"]),
  `p = log_${b} ${a} = ${p}; confronta ${sup(k)} con ${sup(p)}.`,`p = log_${b} ${a} = ${p}; сравни ${sup(k)} с ${sup(p)}.`,
  `Forma a·T(n/b) + f(n) con a = ${a}, b = ${b}, f(n) = ${sup(k)}.\n1) p = log_${b} ${a} = ${p} (perché ${b}^${p} = ${a}), quindi nᵖ = ${sup(p)}.\n2) Confronto f(n) = ${sup(k)} con ${sup(p)}: ${p>k?"vince nᵖ":p===k?"sono uguali":"vince f(n)"}.\n3) ${p>k?`Caso «nᵖ più grande» → Θ(nᵖ) = ${ok}.`:p===k?`Caso «uguali» → si moltiplica per log n → ${ok}.`:`Caso «f più grande» → Θ(f(n)) = ${ok}.`}`,
  `Вид a·T(n/b) + f(n): a = ${a}, b = ${b}, f(n) = ${sup(k)}.\n1) p = log_${b} ${a} = ${p} (так как ${b}^${p} = ${a}), значит nᵖ = ${sup(p)}.\n2) Сравниваем f(n) = ${sup(k)} и ${sup(p)}: ${p>k?"больше nᵖ":p===k?"они равны":"больше f(n)"}.\n3) ${p>k?`Случай «nᵖ больше» → Θ(nᵖ) = ${ok}.`:p===k?`Случай «равны» → умножаем на log n → ${ok}.`:`Случай «f больше» → Θ(f(n)) = ${ok}.`}`)}));

// ---- Real exam additions (UNICAM ASD prova 29-01-2026 & fac-simile 15-01-2026)
// 1) QuickSort: total Partition calls + pivot of first recursive call
function qsTrace(arr){
 const A=arr.slice();let calls=0,firstLeftPivot=null;
 const part=(p,r)=>{const x=A[r];let i=p-1;for(let j=p;j<r;j++)if(A[j]<=x){i++;[A[i],A[j]]=[A[j],A[i]]}[A[i+1],A[r]]=[A[r],A[i+1]];return i+1};
 const qs=(p,r,isTop)=>{
  if(p<r){
   calls++;const q=part(p,r);
   if(isTop)firstLeftPivot=(p<q-1)?A[q-1]:0;
   qs(p,q-1,false);qs(q+1,r,false);
  }
 };
 qs(0,A.length-1,true);
 return{calls,firstLeftPivot:firstLeftPivot??0};
}
times(10,(t)=>{
 const a=distinct(int(6,8),5,55),{calls,firstLeftPivot}=qsTrace(a);
 if(t%2===0){
  add(3,3,`QuickSort(A, 1, ${a.length}) con pivot = A[r] su A = ${L(a)}. Quante chiamate TOTALI alla procedura Partition vengono eseguite?`,
   `QuickSort(A, 1, ${a.length}) с pivot = A[r] для A = ${L(a)}. Сколько ВСЕГО вызовов процедуры Partition произойдёт?`,
   calls,num(calls,[calls-1,calls+1,a.length,a.length-1,calls+2],1),
   `Partition viene chiamata solo quando p < r (sottoarray con almeno 2 elementi).`,
   `Partition вызывается только когда p < r (подмассив минимум из 2 элементов).`,
   `Simulando QuickSort ricorsivamente (entrando in Partition solo se p < r), il numero totale di chiamate a Partition per ordinare ${L(a)} è ${calls}.`,
   `При рекурсивной трассировке QuickSort (вызывая Partition только при p < r) всего потребуется ${calls} вызовов Partition для сортировки ${L(a)}.`);
 }else{
  add(3,3,`QuickSort(A, 1, ${a.length}) con pivot = A[r] su A = ${L(a)}. Quale pivot usa la PRIMA chiamata ricorsiva QuickSort(A, p, q−1)? (0 se non usa pivot)`,
   `QuickSort(A, 1, ${a.length}) с pivot = A[r] для A = ${L(a)}. Какой pivot использует ПЕРВЫЙ рекурсивный вызов QuickSort(A, p, q−1)? (0, если нет)`,
   firstLeftPivot,num(firstLeftPivot,[0,...sh(a).slice(0,3)],0),
   `Esegui la prima Partition e guarda l'elemento in posizione q−1 (se p < q−1).`,
   `Выполни первый Partition и посмотри элемент на позиции q−1 (если p < q−1).`,
   firstLeftPivot===0?`Dopo la prima Partition la parte sinistra ha meno di 2 elementi (p ≥ q−1), quindi non viene chiamata Partition: risposta 0.`:`Dopo la prima Partition, il sottoarray sinistro A[1…q−1] ha almeno 2 elementi e il suo ultimo elemento (il pivot della prima chiamata ricorsiva) è ${firstLeftPivot}.`,
   firstLeftPivot===0?`После первого Partition в левой части меньше 2 элементов (p ≥ q−1), поэтому Partition не вызывается: ответ 0.`:`После первого Partition левый подмассив A[1…q−1] содержит не менее 2 элементов, и его последний элемент (pivot первого рекурсивного вызова) равен ${firstLeftPivot}.`);
 }
});

// 2) Adjacency matrix: degree of a node + number of connected components (prova 29-01-2026)
times(10,(t)=>{
 const n=6,M=Array.from({length:n},()=>Array(n).fill(0));
 const addE=(u,v)=>{M[u][v]=M[v][u]=1};
 // Create 1, 2 or 3 components
 const comps=pick([1,2,2,3]);
 if(comps===1){for(let i=1;i<n;i++)addE(i,int(0,i-1));addE(int(0,2),int(3,5));}
 else if(comps===2){const sp=int(2,4);for(let i=1;i<sp;i++)addE(i,int(0,i-1));for(let i=sp+1;i<n;i++)addE(i,int(sp,i-1));}
 else{addE(0,1);addE(2,3);addE(4,5);}
 const matTxt=M.map((row,i)=>`${i+1}: [${row.join(" ")}]`).join("\n");
 if(t%2===0){
  const v=int(0,n-1),deg=M[v].reduce((s,x)=>s+x,0);
  add(7,1,`Grafo non orientato con matrice di adiacenza:\n${matTxt}\nQual è il grado del nodo ${v+1}?`,
   `Неориентированный граф с матрицей смежности:\n${matTxt}\nКакова степень вершины ${v+1}?`,
   deg,num(deg,[deg+1,Math.max(0,deg-1),deg+2],0),
   `Conta gli 1 nella riga ${v+1}.`,`Посчитай единицы в строке ${v+1}.`,
   `Il grado in un grafo non orientato è il numero di archi incidenti = somma degli 1 sulla riga ${v+1} (${M[v].join("+")}) = ${deg}.`,
   `Степень вершины в неориентированном графе равна числу единиц в строке ${v+1} (${M[v].join("+")}) = ${deg}.`);
 }else{
  add(7,2,`Grafo non orientato con matrice di adiacenza:\n${matTxt}\nQuante componenti connesse ha il grafo?`,
   `Неориентированный граф с матрицей смежности:\n${matTxt}\nСколько связных компонент у графа?`,
   comps,num(comps,[1,2,3,4],1),
   `Parti da ogni nodo non ancora visitato e segui gli 1 per trovare i gruppi.`,
   `Обойди вершины по единицам матрицы, чтобы посчитать отдельные «острова».`,
   `Seguendo le adiacenze nella matrice si trovano esattamente ${comps} sottografi connessi separati.`,
   `Проходя по рёбрам в матрице смежности, получаем ровно ${comps} отдельных связных компонент.`);
 }
});

// 3) HeapSort root value right after heap-size[A] ← k (before Max-Heapify) (fac-simile 15-01-2026)
times(6,()=>{
 const a=distinct(int(7,9),5,50),A=[0,...build(a)];
 const targetSize=a.length-2; // after 2 swaps
 const B=A.slice();let sz=a.length;
 for(let i=a.length;i>=targetSize+1;i--){
  [B[1],B[i]]=[B[i],B[1]];sz--;
  if(i>targetSize+1)heapify(B,1,sz);
 }
 const ok=B[1];
 add(6,3,`HeapSort su MaxHeap già costruito ${L(A.slice(1))} (indici da 1). Qual è il valore in radice A[1] nel momento in cui heap-size diventa ${sz} (PRIMA di chiamare Max-Heapify)?`,
  `HeapSort на уже построенной MaxHeap ${L(A.slice(1))} (индексы с 1). Каково значение в корне A[1], когда heap-size становится ${sz} (ДО вызова Max-Heapify)?`,
  ok,wrongs(ok,[A[1],A[a.length],A[sz],A[sz+1],...sh(A.slice(1))].filter(x=>x!==undefined&&x!==0)),
  `Esegui scambio A[1] ↔ A[i], decrementa heap-size e fermati prima di Max-Heapify.`,
  `Сделай обмен A[1] ↔ A[i], уменьши heap-size и остановись до Max-Heapify.`,
  `Dopo ogni scambio A[1] ↔ A[i] (i = ${a.length}, …, ${sz+1}) il nuovo valore che arriva in A[1] prima dell'ultimo Max-Heapify è ${ok}.`,
  `После обменов A[1] ↔ A[i] (i = ${a.length}, …, ${sz+1}) значение в корне A[1] до вызова Max-Heapify равно ${ok}.`);
});

// 4) DFS k-th node to turn GRAY (fac-simile 15-01-2026)
times(8,()=>{
 const n=6,g=graph(n,n+int(1,2)),{d}=dfs(g.adj,1);
 const order=Object.keys(d).map(Number).sort((a,b)=>d[a]-d[b]);
 const k=int(2,n-1),ok=order[k-1];
 add(7,2,`Grafo non orientato con archi ${g.E.join(", ")}. DFS da 1 (vicini in ordine crescente). Qual è il ${k}° nodo a diventare GRAY?`,
  `Неориентированный граф с рёбрами ${g.E.join(", ")}. DFS из 1 (соседи по возрастанию). Какая вершина станет GRAY ${k}-й по счёту?`,
  ok,wrongs(ok,sh(order)),
  `Elenca l'ordine di ingresso (tempo d) nelle chiamate DFS-Visit.`,
  `Выпиши порядок входа (время d) в вызовах DFS-Visit.`,
  `Ordine GRAY (ingresso nella ricorsione): ${order.join(" → ")}. Il ${k}° nodo è ${ok}.`,
  `Порядок GRAY (вход в рекурсию): ${order.join(" → ")}. ${k}-я вершина — ${ok}.`);
});

// 5) Prim's MST: last extracted node from Q (prova 29-01-2026)
times(6,()=>{
 const n=5,g=wgraph(n),key=Array(n+1).fill(Infinity),inQ=new Set(Array.from({length:n},(_,i)=>i+1));
 key[1]=0;const order=[];
 while(inQ.size){
  let u=-1;for(const v of inQ)if(u<0||key[v]<key[u])u=v;
  inQ.delete(u);order.push(u);
  for(const v of g.adj[u])if(inQ.has(v)&&g.w(u,v)<key[v])key[v]=g.w(u,v);
 }
 const ok=Ln[order[order.length-1]-1];
 add(7,3,`Grafo non orientato pesato: ${g.txt}. MST-Prim con partenza da A. Qual è l'ULTIMO nodo estratto dalla coda Q?`,
  `Неориентированный взвешенный граф: ${g.txt}. MST-Prim со стартом из A. Какая вершина извлекается из очереди Q ПОСЛЕДНЕЙ?`,
  ok,wrongs(ok,sh(order.slice(0,-1).map(i=>Ln[i-1]))),
  `Prim aggiunge sempre l'arco più leggero verso un vertice ancora in Q.`,
  `Prim всегда добавляет самое лёгкое ребро к вершине, которая ещё в Q.`,
  `Ordine di estrazione in Prim da A: ${order.map(i=>Ln[i-1]).join(" → ")}. L'ultimo nodo estratto è ${ok}.`,
  `Порядок извлечения в Prim из A: ${order.map(i=>Ln[i-1]).join(" → ")}. Последней извлекается вершина ${ok}.`);
});

// 6) Exam-aligned theory for §8 (Costi delle operazioni) & §9 (Pseudocodice)
const asdExtra=[
 [8,2,"Complessità di Build-Max-Heap su un array di n elementi?","Сложность Build-Max-Heap на массиве из n элементов?",
  ["Θ(n)","Θ(n log n)","Θ(log n)","Θ(n²)"],
  "La maggior parte dei nodi sta in basso vicino alle foglie.",
  "Большинство узлов находится внизу, близко к листьям.",
  "Anche se chiama Max-Heapify n/2 volte, l'altezza dei nodi bassi è piccola: la somma geometrica converge a Θ(n).",
  "Хотя Max-Heapify вызывается n/2 раз, высота нижних узлов мала: геометрическая сумма сходится к Θ(n)."],
 [8,2,"Complessità di ricerca di un valore arbitrario in un MaxHeap di n elementi?","Сложность поиска произвольного элемента в MaxHeap из n элементов?",
  ["Θ(n)","Θ(log n)","Θ(1)","Θ(n log n)"],
  "Tra fratello sinistro e destro non c'è ordine!",
  "Между левым и правым ребёнком нет порядка!",
  "Un heap garantisce solo che il padre sia ≥ dei figli: non permette la ricerca binaria. Nel caso peggiore si visitano tutti gli n nodi.",
  "Куча гарантирует лишь, что родитель ≥ детей: двоичный поиск невозможен. В худшем случае проверяются все n узлов."],
 [8,3,"Complessità dell'algoritmo di Kruskal con Union-Find (rank + compressione di cammino)?","Сложность алгоритма Крускала с Union-Find?",
  ["O(E log E) = O(E log V)","O(V²)","O(V + E)","O(E · V)"],
  "Il passo dominante è ordinare tutti gli archi.",
  "Главный шаг — сортировка всех рёбер.",
  "Ordinare E archi costa O(E log E). Poiché E ≤ V², log E = O(log V), quindi O(E log V).",
  "Сортировка E рёбер стоит O(E log E). Так как E ≤ V², log E = O(log V), итого O(E log V)."],
 [9,2,"Nel pseudocodice di Dijkstra, perché il confronto è `if d[v] > d[u] + w(u,v)` (strettamente maggiore)?","В псевдокоде Dijkstra почему проверка строгого неравенства `if d[v] > d[u] + w(u,v)`?",
  ["Per aggiornare d[v] e π[v] solo se si trova un cammino strettamente più corto","Per evitare cicli nei grafi non orientati","Perché i pesi possono essere negativi","È equivalente a d[v] < d[u]"],
  "Confronto di rilassamento.","Операция релаксации.",
  "Aggiornare solo quando il nuovo cammino è strettamente migliore evita lavori inutili e mantiene valido il predecessore π[v].",
  "Обновлять d[v] и π[v] только при строго более коротком пути исключает лишние обновления и сохраняет корректное дерево кратчайших путей.",
  ["Чтобы обновлять d[v] и π[v] только при строго более коротком пути","Чтобы избежать циклов","Потому что веса бывают отрицательными","Это равносильно d[v] < d[u]"]],
 [9,3,"Nel pseudocodice di Kruskal, cosa controlla `Find-Set(u) ≠ Find-Set(v)`?","В псевдокоде Kruskal что проверяет `Find-Set(u) ≠ Find-Set(v)`?",
  ["Che u e v non siano già nella stessa componente (quindi l'arco non crea ciclo)","Che il peso dell'arco sia positivo","Che u sia adiacente a v","Che v sia la radice dell'albero"],
  "Stesso insieme = ciclo!","Одно множество = цикл!",
  "Se u e v appartengono già allo stesso insieme disgiunto, collegarli creerebbe un ciclo; altrimenti si aggiunge l'arco al MST e si fa Union(u, v).",
  "Если u и v уже в одном множестве, добавление ребра замкнёт цикл; иначе ребро берём в MST и делаем Union(u, v).",
  ["Что u и v в разных компонентах (ребро не создаёт цикл)","Что вес ребра положительный","Что u смежна с v","Что v — корень дерева"]],
 [9,2,"Qual è la differenza chiave tra l'aggiornamento in Prim e in Dijkstra?","В чём главное отличие обновления в Prim и в Dijkstra?",
  ["Prim confronta w(u,v) con key[v]; Dijkstra confronta d[u] + w(u,v) con d[v]","Prim usa una coda FIFO; Dijkstra usa uno stack","Dijkstra funziona con pesi negativi; Prim no","Non c'è alcuna differenza"],
  "Singolo arco vs intero cammino.","Одно ребро против всего пути.",
  "Prim costruisce un MST (basta il peso del singolo arco più leggero w(u,v) verso l'albero). Dijkstra calcola distanze minime da s (serve il cammino totale d[u] + w(u,v)).",
  "Prim строит MST (важен вес одного ребра w(u,v) к дереву). Dijkstra ищет кратчайшие пути от s (важна вся сумма d[u] + w(u,v)).",
  ["Prim сравнивает w(u,v) с key[v]; Dijkstra сравнивает d[u] + w(u,v) с d[v]","Prim использует очередь FIFO; Dijkstra — стек","Dijkstra работает с отрицательными весами; Prim нет","Разницы нет"]]
];
asdExtra.forEach(x=>q.push(x));

QUIZ.add({id:"asd",q});
})();
