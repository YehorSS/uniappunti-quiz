// Visual explanations shown inside the notes viewer (index.html: openNotes → md).
// They live here and not in Appunti.md, because Appunti.md also builds the Word files.
// at[subject][section] = [[anchor, widget, arg]]. Anchors are counted inside the section:
//   "h3" = end of the 3rd "###" subsection ("h0" = before the first one), "p2" = after the 2nd ``` block,
//   "t1" = after the 1st table. Appunti.md and Appunti.it.md must give the same counts — node check.js verifies it.
QUIZ.viz=(()=>{
const w={},at={
 asd:{3:[["t2","quick"]],4:[["h2","bst"]],5:[["h4","avl"]],6:[["h2","heapi"],["h4","heaps"]],7:[["h4","graph","bfs"],["h5","graph","dfs"],["h6","graph","mst"],["h7","graph","dij"]]},
 arch:{3:[["h3","amdahl"]],5:[["h3","cache"]],7:[["h4","ham"]],12:[["h2","pipe"]]},
 bd:{3:[["h5","group"],["h6","join"]],4:[["h3","card"]]},
 fi:{2:[["h3","tm"]],3:[["h7","dove"]],4:[["h3","dfa"]]},
 mp:{8:[["h4","stream"]]},
 ps:{3:[["h3","bayes"]],4:[["h2","dist"],["h5","clt"]],5:[["h1","ci"]],6:[["h2","ztest"]]},
 reti:{2:[["p1","encap"]],4:[["h5","sw"]],5:[["h7","ip"]],7:[["h2","tcp"]]},
 ro:{1:[["h2","lp","f"]],2:[["h2","lp","v"]],4:[["h6","lp","s"]]},
 so:{2:[["p2","states"]],3:[["h3","sched"]],4:[["p1","race"]],5:[["h5","bank"]],6:[["h3","paging"],["t2","repl"]],7:[["h1","disk"]]}};

// ---- helpers (all output is an html/svg string)
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T=ru=>(it,r)=>ru?r:it;
const r2=x=>Math.round(x*100)/100,r4=x=>Math.round(x*1e4)/1e4;
const svg=(W,H,s)=>`<svg viewBox="0 0 ${W} ${H}" style="max-width:${W}px" role="img">${s}</svg>`;
const node=(x,y,t,c="",r=17,a="")=>`<g class="nd ${c}" ${a}><circle cx="${x}" cy="${y}" r="${r}"/><text x="${x}" y="${y}" text-anchor="middle">${esc(t)}</text></g>`;
const ln=(x1,y1,x2,y2,c="ed")=>`<line class="${c}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
const tx=(x,y,t,c="",a="")=>`<text class="${c}" x="${x}" y="${y}" ${a.includes("anchor")?a:a+' text-anchor="middle"'}>${esc(t)}</text>`;
const rect=(x,y,W,H,c="",r=4)=>`<rect class="${c}" x="${x}" y="${y}" width="${Math.max(0,W)}" height="${H}" rx="${r}"/>`;
const ARROW=`<defs><marker id="vzA" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" class="ah"/></marker></defs>`;
const cells=(a,cls=[],idx,attr)=>`<div class="cells">${a.map((v,i)=>`<span class="cell ${cls[i]||""}" ${attr?attr(i):""}>${esc(v)}${idx?`<small>${idx(i)}</small>`:""}</span>`).join("")}</div>`;
const tbl=(head,rows,cls=[])=>`<div class="tw"><table class="dt"><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr>${rows.map((r,i)=>`<tr class="${cls[i]||""}">${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
const legend=items=>`<div class="vz-lg">${items.map(([c,t])=>`<span><i class="${c}"></i>${t}</span>`).join("")}</div>`;
const nums=(s,ru,max=12)=>{const a=String(s).trim().split(/[\s,;]+/).filter(Boolean).map(Number);
 if(!a.length||a.some(x=>!Number.isFinite(x)))throw Error(ru?"Введи числа через пробел":"Inserisci dei numeri separati da spazi");
 if(a.length>max)throw Error(ru?`Не больше ${max} чисел`:`Al massimo ${max} numeri`);return a};

// step-by-step player: frames = [{h: html, c: caption}]
function steps(el,F,ru){let i=0,tm=null;const _=T(ru);
 el.innerHTML=`<div class="vz-b"></div><div class="vz-cap"></div><div class="vz-ctl"><button data-s="-1" aria-label="${_("Indietro","Назад")}">‹</button><button data-s="p" class="vz-play">▶</button><input type="range" min="0" max="${F.length-1}" value="0" aria-label="${_("Passo","Шаг")}"><span class="muted"></span><button data-s="1" aria-label="${_("Avanti","Вперёд")}">›</button></div>`;
 const b=el.querySelector(".vz-b"),c=el.querySelector(".vz-cap"),r=el.querySelector("input"),n=el.querySelector(".vz-ctl span"),pl=el.querySelector(".vz-play");
 const stop=()=>{clearInterval(tm);tm=null;pl.textContent="▶"};
 const go=k=>{i=Math.max(0,Math.min(F.length-1,k));r.value=i;n.textContent=`${i+1}/${F.length}`;b.innerHTML=F[i].h;c.innerHTML=F[i].c||"";if(i===F.length-1)stop()};
 el.querySelector(".vz-ctl").onclick=e=>{const s=e.target.closest("button")?.dataset.s;if(!s)return;
  if(s!=="p"){stop();go(i+ +s)}else if(tm)stop();else{if(i===F.length-1)go(0);tm=setInterval(()=>{if(!el.isConnected)return stop();go(i+1)},1200);pl.textContent="⏸"}};
 r.oninput=()=>{stop();go(+r.value)};go(0)}
// controls + output; build(values) returns html, or frames for the step player. Returns run() to redraw.
function ui(el,ctl,build,ru){el.innerHTML=`<div class="vz-row">${ctl}</div><div class="vz-o"></div>`;const o=el.lastChild;
 const run=()=>{const v={};el.querySelectorAll("[data-k]").forEach(x=>v[x.dataset.k]=x.value);let r;
  try{r=build(v)}catch(e){r=`<p class="muted">⚠ ${esc(e.message)}</p>`}
  if(Array.isArray(r))steps(o,r,ru);else o.innerHTML=r};
 el.querySelector(".vz-row").addEventListener("input",run);run();return run}
// binary tree {v,l,r,c(lass),b(adge),i(ndex)} -> svg; x by inorder position, y by depth
function tree(root){if(!root)return"";const P=[];let n=0,D=0;
 (function walk(t,d){if(!t)return;walk(t.l,d+1);t.x=n++;t.d=d;D=Math.max(D,d);P.push(t);walk(t.r,d+1)})(root,0);
 const X=i=>24+i*42,Y=d=>24+d*56;let e="",s="";
 for(const t of P){for(const k of[t.l,t.r])if(k)e+=ln(X(t.x),Y(t.d),X(k.x),Y(k.d));
  s+=node(X(t.x),Y(t.d),t.v,t.c||"",17,t.i?`data-i="${t.i}"`:"");if(t.b!=null)s+=tx(X(t.x)+21,Y(t.d)-13,t.b,"sm")}
 return svg(X(n-1)+30,Y(D)+28,e+s)}

// ================= Algoritmi e Strutture Dati
w.quick=(el,ru)=>{const _=T(ru);ui(el,`<label>A = <input data-k="a" value="5 2 8 1 4" size="22"></label>`,v=>{
 const A=nums(v.a,ru,10),F=[],fin=new Set;
 const lg=legend([["wa",_("pivot","опорный")],["ok",_("≤ pivot (posizioni p…i)","≤ опорного (позиции p…i)")],["hi","j"],["fin",_("al posto giusto","на своём месте")],["gr",_("fuori dalla parte attuale","вне текущего участка")]]);
 const snap=(p,r,i,j,c,piv)=>F.push({h:cells(A,A.map((_x,k)=>{k++;return fin.has(k)?"fin":k<p||k>r?"gr":piv&&k===r?"wa":k<=i?"ok":k===j?"hi":""}),k=>k+1)+lg,c});
 (function qs(p,r){if(p>r)return;if(p===r){fin.add(p);return}
  const x=A[r-1];let i=p-1;
  snap(p,r,i,0,_(`QuickSort(A, ${p}, ${r}): pivot x = A[${r}] = <b>${x}</b>, i = ${i}.`,`QuickSort(A, ${p}, ${r}): опорный x = A[${r}] = <b>${x}</b>, i = ${i}.`),1);
  for(let j=p;j<r;j++){const a=A[j-1];
   if(a<=x){i++;[A[i-1],A[j-1]]=[A[j-1],A[i-1]];snap(p,r,i,j,_(`j = ${j}: A[j] = ${a} ≤ ${x} → i = ${i}, scambia A[${i}] ↔ A[${j}].`,`j = ${j}: A[j] = ${a} ≤ ${x} → i = ${i}, меняем A[${i}] ↔ A[${j}].`),1)}
   else snap(p,r,i,j,_(`j = ${j}: A[j] = ${a} > ${x} → non si fa niente.`,`j = ${j}: A[j] = ${a} > ${x} → ничего не делаем.`),1)}
  [A[i],A[r-1]]=[A[r-1],A[i]];const q=i+1;fin.add(q);
  snap(p,r,i,0,_(`Fine del ciclo: scambia A[${q}] ↔ A[${r}] → <b>q = ${q}</b>. Il pivot ${x} è al suo posto definitivo; ora si ordinano le due parti.`,`Конец цикла: меняем A[${q}] ↔ A[${r}] → <b>q = ${q}</b>. Опорный ${x} встал на своё место; дальше сортируем две части.`),0);
  qs(p,q-1);qs(q+1,r)})(1,A.length);
 snap(1,A.length,0,0,_("Ordinato.","Отсортировано."),0);return F},ru)};

w.bst=(el,ru)=>{const _=T(ru);ui(el,`<label>${_("Inserisci","Вставить")} <input data-k="a" value="8 3 10 1 6" size="18"></label><label>${_("Cerca","Найти")} <input data-k="s" value="6" size="3"></label><label>${_("Elimina","Удалить")} <input data-k="d" value="" size="3"></label>`,v=>{
 const ins=(t,x)=>{if(!t)return{v:x};if(x<t.v)t.l=ins(t.l,x);else if(x>t.v)t.r=ins(t.r,x);return t};
 const del=(t,x)=>{if(!t)return t;if(x<t.v)t.l=del(t.l,x);else if(x>t.v)t.r=del(t.r,x);else{if(!t.l||!t.r)return t.l||t.r;let s=t.r;while(s.l)s=s.l;t.v=s.v;t.r=del(t.r,s.v)}return t};
 const cp=t=>t&&{v:t.v,l:cp(t.l),r:cp(t.r)},find=(t,x)=>{for(;t;t=x<t.v?t.l:t.r)if(t.v===x)return t};
 let root=null,out="";for(const x of nums(v.a,ru,15))root=ins(root,x);
 if(v.d.trim()){const d=nums(v.d,ru,1)[0],b=cp(root),n=find(b,d);
  if(!n)out=`<p>${_(`${d} non c'è nell'albero.`,`${d} нет в дереве.`)}</p>`;else{n.c="ba";let cs;
   if(n.l&&n.r){let s=n.r;while(s.l)s=s.l;s.c="wa";cs=_(`Caso 3 (due figli): il successore ${s.v} (minimo del sottoalbero destro) prende il posto di ${d}.`,`Случай 3 (двое детей): преемник ${s.v} (минимум правого поддерева) встаёт на место ${d}.`)}
   else if(n.l||n.r)cs=_(`Caso 2 (un figlio): il figlio ${(n.l||n.r).v} sale al posto di ${d}.`,`Случай 2 (один ребёнок): ребёнок ${(n.l||n.r).v} встаёт на место ${d}.`);
   else cs=_(`Caso 1 (foglia): ${d} si toglie e basta.`,`Случай 1 (лист): ${d} просто убираем.`);
   root=del(root,d);out=`<div class="muted">${_("Prima dell'eliminazione","До удаления")}</div>${tree(b)}<p>${cs}</p><div class="muted">${_("Dopo","После")}</div>`}}
 const D=cp(root),path=[];let out2="";
 if(v.s.trim()){const s=nums(v.s,ru,1)[0];for(let t=D;t;t=s<t.v?t.l:t.r){path.push(t.v);t.c="hi";if(t.v===s){t.c="ok";break}}
  out2=`<p>${_("Ricerca","Поиск")} ${s}: ${path.join(" → ")}${path.at(-1)===s?" ✓":" → nil ✗"} — ${path.length} ${_("confronti","сравнений")}.</p>`}
 const ino=[];(function f(t){if(t){f(t.l);ino.push(t.v);f(t.r)}})(root);
 return out+(tree(D)||"<p>—</p>")+out2+`<p>Inorder (${_("sinistra – radice – destra","левое – корень – правое")}): ${ino.join(", ")} — ${_("sempre in ordine crescente","всегда по возрастанию")}.</p>`},ru)};

w.avl=(el,ru)=>{const _=T(ru);ui(el,`<label>${_("Inserisci in ordine","Вставлять по порядку")} <input data-k="a" value="3 2 1 4 5 6 7 16 15" size="24"></label><span class="muted">${_("numero piccolo = bilanciamento (sinistra − destra)","маленькое число = баланс (левое − правое)")}</span>`,v=>{
 const H=t=>t?t.h:-1,up=t=>{t.h=1+Math.max(H(t.l),H(t.r))},B=t=>H(t.l)-H(t.r);
 const rR=y=>{const x=y.l;y.l=x.r;x.r=y;up(y);up(x);return x},rL=x=>{const y=x.r;x.r=y.l;y.l=x;up(x);up(y);return y};
 let root=null;const F=[];
 const show=(mk,c)=>{const cp=t=>t&&{v:t.v,l:cp(t.l),r:cp(t.r),c:mk.get(t)||"",b:(b=>b>0?"+"+b:b)(B(t))};F.push({h:tree(cp(root)),c})};
 for(const x of nums(v.a,ru,15)){const path=[];let t=root;while(t){path.push(t);if(x===t.v)break;t=x<t.v?t.l:t.r}
  if(t)continue;
  const n={v:x,h:0};if(!root)root=n;else{const p=path.at(-1);if(x<p.v)p.l=n;else p.r=n}
  for(let k=path.length-1;k>=0;k--)up(path[k]);
  let k=path.length-1;while(k>=0&&Math.abs(B(path[k]))<2)k--;
  if(k<0){show(new Map([[n,"hi"]]),_(`Inserisco ${x} come in un BST. Tutti i bilanciamenti sono −1, 0 o +1 — nessuna rotazione.`,`Вставляем ${x} как в обычный BST. Все балансы −1, 0 или +1 — поворот не нужен.`));continue}
  const c=path[k],cs=B(c)>1?(x<c.l.v?"SS":"SD"):(x>c.r.v?"DD":"DS");
  const what={SS:_("una rotazione a destra","один поворот вправо"),DD:_("una rotazione a sinistra","один поворот влево"),SD:_("doppia: a sinistra sul figlio, poi a destra","двойной: влево на ребёнке, потом вправо"),DS:_("doppia: a destra sul figlio, poi a sinistra","двойной: вправо на ребёнке, потом влево")}[cs];
  show(new Map([[n,"hi"],[c,"ba"]]),_(`Inserisco ${x}: il nodo ${c.v} ha bilanciamento ${B(c)>0?"+":""}${B(c)} → <b>nodo critico</b>. Caso <b>${cs}</b>: ${what}.`,`Вставляем ${x}: у узла ${c.v} баланс ${B(c)>0?"+":""}${B(c)} → <b>критический узел</b>. Случай <b>${cs}</b>: ${what}.`));
  let s;if(cs==="SS")s=rR(c);else if(cs==="DD")s=rL(c);else if(cs==="SD"){c.l=rL(c.l);s=rR(c)}else{c.r=rR(c.r);s=rL(c)}
  if(k===0)root=s;else{const p=path[k-1];if(p.l===c)p.l=s;else p.r=s}
  for(let j=k-1;j>=0;j--)up(path[j]);
  show(new Map([[s,"ok"]]),_(`Dopo la rotazione ${s.v} è salito al posto di ${c.v}: l'albero è di nuovo bilanciato.`,`После поворота ${s.v} поднялся на место ${c.v}: дерево снова сбалансировано.`))}
 return F},ru)};

w.heapi=(el,ru)=>{const _=T(ru);let sel=2;const run=ui(el,`<label>A = <input data-k="a" value="9 7 8 3 5" size="18"></label><span class="muted">${_("clicca un nodo o una cella","нажми на узел или ячейку")}</span>`,v=>{
 const A=nums(v.a,ru,15);if(sel>A.length)sel=1;const p=sel>>1,cl=2*sel,cr=cl+1;
 const cls=i=>i===sel?"hi":i===p?"wa":i===cl||i===cr?"ok":"";
 const mk=i=>i<=A.length?{v:A[i-1],i,c:cls(i),l:mk(2*i),r:mk(2*i+1)}:null;
 const nm=i=>i<=A.length?`${i} (${_("valore","значение")} ${A[i-1]})`:`${i} — ${_("non esiste","нет")}`;
 return tree(mk(1))+cells(A,A.map((_x,k)=>cls(k+1)),k=>k+1,k=>`data-i="${k+1}"`)+legend([["hi","i"],["wa",_("genitore","родитель")],["ok",_("figli","дети")]])
  +`<p>i = ${sel}: ${_("genitore","родитель")} ⌊${sel}/2⌋ = ${p?nm(p):"— ("+_("è la radice","это корень")+")"}; ${_("figlio sinistro","левый ребёнок")} 2·${sel} = ${nm(cl)}; ${_("figlio destro","правый ребёнок")} 2·${sel}+1 = ${nm(cr)}.</p>`},ru);
 el.addEventListener("click",e=>{const t=e.target.closest("[data-i]");if(t){sel=+t.dataset.i;run()}})};

w.heaps=(el,ru)=>{const _=T(ru);ui(el,`<label>A = <input data-k="a" value="4 1 3 2 16 9 10 14 8 7" size="26"></label>`,v=>{
 const A=nums(v.a,ru,12),n=A.length,F=[];let size=n;
 const lg=legend([["hi",_("nodo che scende","просеиваемый узел")],["wa",_("figlio più grande / scambio","больший ребёнок / обмен")],["fin",_("già ordinato (fuori dalla heap)","уже отсортировано (вне кучи)")]]);
 const snap=(c,mark={})=>{const mk=i=>i<=size?{v:A[i-1],i,c:mark[i]||"",l:mk(2*i),r:mk(2*i+1)}:null;
  F.push({h:tree(mk(1))+cells(A,A.map((_x,k)=>mark[k+1]||(k+1>size?"fin":"")),k=>k+1)+lg,c})};
 const heapify=i=>{for(;;){const l=2*i,r=l+1;let m=i;if(l<=size&&A[l-1]>A[m-1])m=l;if(r<=size&&A[r-1]>A[m-1])m=r;
  if(m===i){snap(_(`Max-Heapify(${i}): ${A[i-1]} non è minore dei figli — fermo.`,`Max-Heapify(${i}): ${A[i-1]} не меньше детей — стоп.`),{[i]:"hi"});return}
  snap(_(`Max-Heapify(${i}): ${A[i-1]} < ${A[m-1]} (il figlio più grande) → scambio.`,`Max-Heapify(${i}): ${A[i-1]} < ${A[m-1]} (больший ребёнок) → меняем.`),{[i]:"hi",[m]:"wa"});
  [A[i-1],A[m-1]]=[A[m-1],A[i-1]];i=m}};
 snap(_("L'array letto come albero per livelli. Build-Max-Heap chiama Max-Heapify da i = n/2 fino a 1.","Массив, прочитанный как дерево по уровням. Build-Max-Heap вызывает Max-Heapify для i от n/2 до 1."));
 for(let i=n>>1;i>=1;i--)heapify(i);
 snap(_("Build-Max-Heap finito: il massimo è nella radice. Ora HeapSort.","Build-Max-Heap готово: максимум в корне. Теперь HeapSort."),{1:"ok"});
 for(let i=n;i>=2;i--){snap(_(`Scambio A[1] = ${A[0]} ↔ A[${i}] = ${A[i-1]}: il massimo va in fondo, heap-size = ${i-1}.`,`Меняем A[1] = ${A[0]} ↔ A[${i}] = ${A[i-1]}: максимум уходит в конец, heap-size = ${i-1}.`),{1:"hi",[i]:"wa"});
  [A[0],A[i-1]]=[A[i-1],A[0]];size--;heapify(1)}
 size=0;snap(_("Ordinato.","Отсортировано."));return F},ru)};

const G1={P:{1:[40,90],2:[150,30],3:[150,150],4:[260,90],5:[370,90]},E:[[1,2],[1,3],[2,4],[3,4],[4,5]]};
const G2={P:{a:[40,95],b:[170,30],c:[170,160],d:[300,95]},E:[["a","b",1],["b","c",2],["c","d",3],["a","c",4],["b","d",6]]};
const ek=(a,b)=>[a,b].sort().join("-");
const adj=(G,u)=>G.E.filter(e=>e[0]==u||e[1]==u).map(e=>[e[0]==u?e[1]:e[0],e[2]]).sort((a,b)=>String(a[0]).localeCompare(String(b[0]),undefined,{numeric:true}));
function gsvg(G,nc={},lab={},ec={}){let s="";
 for(const[a,b,wt]of G.E){const[x1,y1]=G.P[a],[x2,y2]=G.P[b];s+=ln(x1,y1,x2,y2,"ed "+(ec[ek(a,b)]||""));if(wt!=null)s+=tx((x1+x2)/2+(y1===y2?0:9),(y1+y2)/2-7,wt,"wt")}
 for(const[id,[x,y]]of Object.entries(G.P)){s+=node(x,y,id,nc[id]||"");if(lab[id]!=null)s+=tx(x,y+33,lab[id],"sm")}
 return svg(410,200,s)}
w.graph=(el,ru,mode)=>{const _=T(ru);const sel=mode==="mst"?`<select data-k="m"><option value="kru">Kruskal</option><option value="prim">Prim</option></select>`:"";
 ui(el,sel,v=>{const m=v.m||mode,F=[];
  const lgC=legend([["",_("bianco: non visto","белый: не видели")],["wa",_("grigio: scoperto","серый: обнаружен")],["bk",_("nero: finito","чёрный: закончен")]]);
  if(m==="bfs"){const col={},d={},ec={};for(const k in G1.P){col[k]="";d[k]="∞"}col[1]="wa";d[1]=0;const Q=[1];
   const fr=c=>F.push({h:gsvg(G1,{...col},Object.fromEntries(Object.entries(d).map(([k,x])=>[k,"d="+x])),{...ec})+`<p>${_("Coda","Очередь")}: ${Q.length?cells(Q):"—"}</p>`+lgC,c});
   fr(_("Partenza da 1: grigio, d = 0, in coda.","Старт из 1: серая, d = 0, в очереди."));
   while(Q.length){const u=Q.shift(),nw=[];for(const[x]of adj(G1,u))if(!col[x]){col[x]="wa";d[x]=d[u]+1;Q.push(x);nw.push(x);ec[ek(u,x)]="on"}col[u]="bk";
    fr(_(`Estraggo ${u} dalla coda. Vicini bianchi → grigi: ${nw.join(", ")||"nessuno"}${nw.length?` (d = ${d[u]+1})`:""}. ${u} diventa nero.`,`Достаём ${u} из очереди. Белые соседи → серые: ${nw.join(", ")||"нет"}${nw.length?` (d = ${d[u]+1})`:""}. ${u} становится чёрной.`))}
  }else if(m==="dfs"){const col={},dd={},ff={},ec={},st=[];let time=0;for(const k in G1.P)col[k]="";
   const fr=c=>F.push({h:gsvg(G1,{...col},Object.fromEntries(Object.keys(G1.P).map(k=>[k,dd[k]?`${dd[k]}/${ff[k]||"?"}`:""])),{...ec})+`<p>${_("Chiamate aperte (pila)","Открытые вызовы (стек)")}: ${st.length?st.join(" → "):"—"}</p>`+lgC,c});
   (function visit(u){col[u]="wa";dd[u]=++time;st.push(u);fr(_(`Entro in ${u}: d[${u}] = ${time}.`,`Вошли в ${u}: d[${u}] = ${time}.`));
    for(const[x]of adj(G1,u))if(!col[x]){ec[ek(u,x)]="on";visit(x)}
    col[u]="bk";ff[u]=++time;st.pop();fr(_(`${u} non ha più vicini bianchi: esco, f[${u}] = ${time}.`,`У ${u} больше нет белых соседей: выходим, f[${u}] = ${time}.`))})(1);
  }else if(m==="kru"){const par={},fd=x=>par[x]===x?x:fd(par[x]),ec={};for(const k in G2.P)par[k]=k;let tot=0;
   const E=[...G2.E].sort((a,b)=>a[2]-b[2]);F.push({h:gsvg(G2),c:_(`Ordino gli archi per peso: ${E.map(e=>`${e[0]}–${e[1]} (${e[2]})`).join(", ")}.`,`Сортируем рёбра по весу: ${E.map(e=>`${e[0]}–${e[1]} (${e[2]})`).join(", ")}.`)});
   for(const[a,b,wt]of E){const ok=fd(a)!==fd(b);if(ok){par[fd(a)]=fd(b);tot+=wt}ec[ek(a,b)]=ok?"on":"off";
    F.push({h:gsvg(G2,{},{},{...ec,...(ok?{}:{[ek(a,b)]:"off cur"})}),c:ok?_(`${a}–${b} (${wt}): ${a} e ${b} sono in pezzi diversi → lo prendo. Peso totale ${tot}.`,`${a}–${b} (${wt}): ${a} и ${b} в разных кусках → берём. Общий вес ${tot}.`):_(`${a}–${b} (${wt}): ${a} e ${b} sono già collegati → chiuderebbe un ciclo, scartato.`,`${a}–${b} (${wt}): ${a} и ${b} уже соединены → замкнёт цикл, отбрасываем.`)})}
  }else{const isD=m==="dij",dist={},pi={},done={},ec={};for(const k in G2.P){dist[k]=Infinity;pi[k]=null}dist.a=0;
   const lab=()=>Object.fromEntries(Object.keys(G2.P).map(k=>[k,(isD?"d=":"key=")+(dist[k]===Infinity?"∞":dist[k])+(pi[k]?` π=${pi[k]}`:"")]));
   const nc=cur=>Object.fromEntries(Object.keys(G2.P).map(k=>[k,k===cur?"hi":done[k]?"ok":""]));
   F.push({h:gsvg(G2,nc(),lab())+legend([["hi",_("estratto ora","извлечена сейчас")],["ok",_("definitivo","окончательно")]]),c:isD?_("Sorgente a: d[a] = 0, tutti gli altri ∞.","Источник a: d[a] = 0, остальные ∞."):_("Partenza da a: key[a] = 0, tutti gli altri ∞.","Старт из a: key[a] = 0, остальные ∞.")});
   for(;;){const u=Object.keys(G2.P).filter(k=>!done[k]&&dist[k]<Infinity).sort((x,y)=>dist[x]-dist[y])[0];if(!u)break;done[u]=1;if(pi[u])ec[ek(u,pi[u])]="on";const ch=[];
    for(const[x,wt]of adj(G2,u)){if(done[x])continue;const nv=isD?dist[u]+wt:wt;
     if(dist[x]>nv){ch.push(isD?`${x}: ${dist[u]} + ${wt} = ${nv} < ${dist[x]===Infinity?"∞":dist[x]} → ${_("aggiorno","обновляем")}`:`${x}: ${wt} < ${dist[x]===Infinity?"∞":dist[x]} → key = ${wt}`);dist[x]=nv;pi[x]=u}
     else ch.push(isD?`${x}: ${dist[u]} + ${wt} = ${nv} ≥ ${dist[x]} → ${_("niente","без изменений")}`:`${x}: ${wt} ≥ ${dist[x]} → ${_("niente","без изменений")}`)}
    F.push({h:gsvg(G2,nc(u),lab(),{...ec,...Object.fromEntries(adj(G2,u).filter(([x])=>!done[x]).map(([x])=>[ek(u,x),"cur"]))}),c:`${_("Estraggo","Извлекаем")} <b>${u}</b> (${isD?"d":"key"} = ${dist[u]}). ${ch.join("; ")||_("Nessun vicino da controllare.","Проверять некого.")}`})}
  }return F},ru)};

// ================= Architettura degli Elaboratori
w.amdahl=(el,ru)=>{const _=T(ru);ui(el,`<label>f <input type="range" data-k="f" min="0" max="100" value="60"></label><label>k <input type="range" data-k="k" min="1" max="50" value="3"></label>`,v=>{
 const f=v.f/100,k=+v.k,S=1/((1-f)+f/k),lim=f<1?1/(1-f):Infinity,W=420;
 const bar=(y,a,b,lab)=>rect(0,y,W*a,28,"b0",3)+rect(W*a,y,W*b,28,"b1",3)+tx(W*(a+b)+6,y+19,lab,"sm","text-anchor=\"start\"");
 let cur="",px=null;for(let x=1;x<=50;x++){const s=1/((1-f)+f/x),X=10+(x-1)*8.2,Y=110-Math.min(s/Math.min(lim,25),1)*95;cur+=(px?"L":"M")+X+","+Y;px=1}
 const yl=110-Math.min(lim/Math.min(lim,25),1)*95;
 return `<p>${_("Parte accelerata","Ускоряемая часть")} f = <b>${v.f}%</b>, ${_("accelerata di","ускорена в")} k = <b>${k}</b> ${_("volte","раз")}.</p>`
  +svg(500,80,bar(4,1-f,f,_("prima: 1","было: 1"))+bar(44,1-f,f/k,`${_("dopo","стало")}: ${r2((1-f)+f/k)}`))
  +legend([["b0",_("parte non accelerata (1 − f)","неускоренная часть (1 − f)")],["b1",_("parte accelerata (f → f/k)","ускоренная часть (f → f/k)")]])
  +`<p>Speedup = 1 / (${r2(1-f)} + ${r2(f)}/${k}) = <b>${r2(S)}</b>. ${_("Anche con k → ∞ non si supera","Даже при k → ∞ не больше")} 1 / ${r2(1-f)} = <b>${lim===Infinity?"∞":r2(lim)}</b>.</p>`
  +svg(440,120,`${ln(10,110,430,110,"ax")}${ln(10,10,10,110,"ax")}${lim<=25?ln(10,yl,430,yl,"dash"):""}<path d="${cur}" class="cv"/>${tx(430,124,"k = 50","sm","text-anchor=\"end\"")}${lim<=25?tx(14,yl-5,_("limite ","предел ")+r2(lim),"sm","text-anchor=\"start\""):""}`)},ru)};

w.cache=(el,ru)=>{const _=T(ru);const sz=e=>e>=30?2**(e-30)+" GB":e>=20?2**(e-20)+" MB":e>=10?2**(e-10)+" KB":2**e+" B";
 const op=(a,b,d)=>{let s="";for(let e=a;e<=b;e++)s+=`<option value="${e}" ${e===d?"selected":""}>${sz(e)}</option>`;return s};
 ui(el,`<label>RAM <select data-k="m">${op(16,32,24)}</select></label><label>cache <select data-k="c">${op(8,20,16)}</select></label><label>${_("blocco","блок")} <select data-k="b">${op(1,6,2)}</select></label>
 <label><select data-k="w"><option value="1">${_("diretta","прямое")}</option><option value="2">2-way</option><option value="4">4-way</option><option value="8">8-way</option><option value="0">${_("completa","полностью ассоц.")}</option></select></label><label>${_("indirizzo","адрес")} 0x<input data-k="a" value="ABCDEF" size="9"></label>`,v=>{
  const A=+v.m,O=+v.b,L=+v.c-O,K=+v.w,S=K===0?0:L-Math.log2(K),G=A-S-O;
  if(L<0||S<0||G<0)throw Error(_("Combinazione impossibile: la cache è più grande della RAM o il blocco più grande della cache.","Так не бывает: кэш больше RAM или блок больше кэша."));
  const mid=K===0?null:K===1?"linea":"set",midR=K===0?null:K===1?"линия":"набор";
  const F=[["tag",G,"f0"],...(mid?[[_(mid,midR),S,"f1"]]:[]),["parola",O,"f2"]];
  let x=0,bars="";for(const[n,b,c]of F){const wd=b/A*460;if(b){bars+=rect(x,0,wd-2,34,c,4)+tx(x+wd/2-1,22,wd>60?`${n} ${b}`:b,"in2")}x+=wd}
  const a=parseInt(v.a||"0",16);if(!/^[0-9a-f]+$/i.test(v.a)||a>=2**A)throw Error(_(`Indirizzo non valido: servono al massimo ${A} bit (${Math.ceil(A/4)} cifre esadecimali).`,`Неверный адрес: максимум ${A} бит (${Math.ceil(A/4)} шестнадцатеричных цифр).`));
  const bits=a.toString(2).padStart(A,"0");let pos=0,bs="",vals=[];for(const[n,b,c]of F){if(b){const part=bits.slice(pos,pos+b);bs+=`<span class="${c}">${part}</span> `;vals.push(`${n} = ${parseInt(part,2)}`)}pos+=b}
  const where=K===0?_("Il blocco può andare in <b>qualsiasi</b> linea: si confronta il tag con tutte.","Блок может лечь в <b>любую</b> линию: tag сравнивается со всеми."):K===1?_(`Il blocco va <b>solo</b> nella linea ${parseInt(bits.slice(G,G+S),2)}.`,`Блок ложится <b>только</b> в линию ${parseInt(bits.slice(G,G+S),2)}.`):_(`Il blocco va nel set ${parseInt(bits.slice(G,G+S)||"0",2)}, in una qualsiasi delle ${K} linee.`,`Блок ложится в набор ${parseInt(bits.slice(G,G+S)||"0",2)}, в любую из ${K} линий.`);
  return `<p>${_("Indirizzo","Адрес")}: ${A} bit (RAM ${sz(A)} = 2<sup>${A}</sup>). ${_("Linee","Линий")}: 2<sup>${+v.c}</sup> / 2<sup>${O}</sup> = 2<sup>${L}</sup>${K>1?`, ${_("set","наборов")}: 2<sup>${L}</sup> / ${K} = 2<sup>${S}</sup>`:""}.</p>`
   +svg(460,36,bars)+`<p class="mono">${bs}</p><p>${vals.join(" · ")}. ${where}</p>`},ru)};

w.ham=(el,ru)=>{const _=T(ru);let flip=0;const run=ui(el,`<label>${_("Dati","Данные")} d1… <input data-k="d" value="0110101" size="16"></label><span class="muted">${_("clicca un bit ricevuto per simulare un errore","нажми на принятый бит, чтобы внести ошибку")}</span>`,v=>{
 if(!/^[01]{1,16}$/.test(v.d))throw Error(_("Solo 0 e 1, al massimo 16 bit.","Только 0 и 1, не больше 16 бит."));
 const N=v.d.length;let k=0;while(2**k-1<N+k)k++;const n=N+k,role=[],cw=[];let di=0;
 for(let p=1;p<=n;p++){if((p&(p-1))===0)role[p]="C"+p;else{role[p]="d"+(di+1);cw[p]=+v.d[di++]}}
 const C=[];for(let p=1;p<=n;p<<=1)C.push(p);
 for(const c of C){let x=0;for(let p=1;p<=n;p++)if(p!==c&&p&c)x^=cw[p];cw[c]=x}
 if(flip>n)flip=0;const rx=cw.slice();if(flip)rx[flip]^=1;
 let syn=0;const bad={};for(const c of C){let x=0;for(let p=1;p<=n;p++)if(p!==c&&p&c)x^=rx[p];if(x!==rx[c]){syn+=c;bad[c]=1}}
 const P=[...Array(n)].map((_x,i)=>i+1),td=(p,s,c="")=>`<td class="${c}">${s}</td>`;
 let h=`<div class="tw"><table class="dt ham"><tr><th>${_("pos.","поз.")}</th>${P.map(p=>`<th>${p}</th>`).join("")}</tr><tr><td></td>${P.map(p=>td(p,role[p],role[p][0]==="C"?"cC":"")).join("")}</tr>`
  +`<tr><td>${_("inviato","отправлено")}</td>${P.map(p=>td(p,cw[p],role[p][0]==="C"?"cC":"")).join("")}</tr>`
  +`<tr><td>${_("ricevuto","принято")}</td>${P.map(p=>`<td data-i="${p}" class="clk ${p===flip?"ba":""}">${rx[p]}</td>`).join("")}</tr>`;
 for(const c of C)h+=`<tr class="${bad[c]?"ba":""}"><td>C${c}</td>${P.map(p=>td(p,p&c?"●":"",p===c?"cC":"")).join("")}</tr>`;
 h+="</table></div>";
 const sb=C.slice().reverse().map(c=>bad[c]?1:0).join("");
 return h+`<p>${_("Ogni riga C mostra quali posizioni controlla (● = la posizione contiene quella potenza di 2).","Строка C показывает, какие позиции проверяет (● = в номере позиции есть эта степень двойки).")}</p><p>Sindrome ${C.slice().reverse().map(c=>"C"+c).join(" ")} = <b>${sb}</b> = <b>${syn}</b> → ${syn?_(`errore nella posizione ${syn}: si inverte quel bit.`,`ошибка в позиции ${syn}: инвертируем этот бит.`):_("nessun errore.","ошибок нет.")}</p>`},ru);
 el.addEventListener("click",e=>{const t=e.target.closest("[data-i]");if(t){flip=flip===+t.dataset.i?0:+t.dataset.i;run()}})};

w.pipe=(el,ru)=>{const _=T(ru);ui(el,`<label>${_("stadi","этапов")} k <input type="range" data-k="k" min="2" max="6" value="5"></label><label>${_("istruzioni","инструкций")} n <input type="range" data-k="n" min="1" max="10" value="4"></label>`,v=>{
 const k=+v.k,n=+v.n,T1=n*k,Tk=k+n-1,nm=k===6?["FI","DI","CO","FO","EI","WO"]:[...Array(k)].map((_x,i)=>"S"+(i+1));
 let h=`<div class="tw"><table class="dt pipe"><tr><th></th>${[...Array(Tk)].map((_x,c)=>`<th>${c+1}</th>`).join("")}</tr>`;
 for(let i=0;i<n;i++)h+=`<tr><td>I${i+1}</td>${[...Array(Tk)].map((_x,c)=>{const s=c-i;return s>=0&&s<k?`<td class="s${s}">${nm[s]}</td>`:"<td></td>"}).join("")}</tr>`;
 return h+`</table></div><p>${_("Colonne = cicli di clock. Ogni istruzione attraversa i","Столбцы — такты. Каждая инструкция проходит")} ${k} ${_("stadi; mentre una è in uno stadio, la successiva occupa quello prima.","этапов; пока одна на этапе, следующая занимает предыдущий.")}</p>
 <p>${_("Senza pipeline","Без конвейера")}: n·k = ${n}·${k} = <b>${T1}</b>τ. ${_("Con pipeline","С конвейером")}: k + n − 1 = <b>${Tk}</b>τ. Speedup = ${T1}/${Tk} = <b>${r2(T1/Tk)}</b> (${_("con n molto grande tende a","при очень большом n стремится к")} k = ${k}).</p>`},ru)};

// ================= Basi di Dati
const LIST=[[1,"P1",10],[1,"P2",15],[2,"P1",12],[2,"P4",7],[3,"P1",11],[3,"P2",14],[3,"P3",9]],LH=["Negozio","Prodotto","Prezzo"];
w.group=(el,ru)=>{const _=T(ru);const Q=[
  {sql:"SELECT Negozio, COUNT(*) AS NumProdotti\nFROM LISTINO\nGROUP BY Negozio;",g:0,agg:["COUNT(*)",r=>r.length],out:["Negozio","NumProdotti"]},
  {sql:"SELECT Prodotto\nFROM LISTINO\nGROUP BY Prodotto\nHAVING COUNT(*) = 1;",g:1,agg:["COUNT(*)",r=>r.length],hav:[x=>x===1,"COUNT(*) = 1"],out:["Prodotto"]},
  {sql:"SELECT Prodotto, MIN(Prezzo)\nFROM LISTINO\nWHERE Negozio <> 1\nGROUP BY Prodotto;",g:1,wh:[r=>r[0]!==1,"Negozio <> 1"],agg:["MIN(Prezzo)",r=>Math.min(...r.map(x=>x[2]))],out:["Prodotto","MIN(Prezzo)"]}];
 ui(el,`<select data-k="q"><option value="0">${_("Quanti prodotti ha ogni negozio","Сколько товаров у каждого магазина")}</option><option value="1">${_("Prodotti venduti in un solo negozio (HAVING)","Товары, которые продаёт только один магазин (HAVING)")}</option><option value="2">${_("Prezzo minimo per prodotto, escluso il negozio 1 (WHERE)","Минимальная цена товара, без магазина 1 (WHERE)")}</option></select>`,v=>{
  const q=Q[v.q],F=[],pre=`<pre class="vz-sql">${q.sql}</pre>`;
  const keep=q.wh?LIST.filter(q.wh[0]):LIST,keys=[...new Set(keep.map(r=>r[q.g]))].sort(),gi=r=>"g"+keys.indexOf(r[q.g]);
  F.push({h:pre+tbl(LH,LIST),c:_("FROM LISTINO: si parte da tutte le righe.","FROM LISTINO: начинаем со всех строк.")});
  if(q.wh)F.push({h:pre+tbl(LH,LIST,LIST.map(r=>q.wh[0](r)?"":"xo")),c:_(`WHERE ${q.wh[1]}: si buttano le singole righe <b>prima</b> di raggruppare.`,`WHERE ${q.wh[1]}: выбрасываем отдельные строки <b>до</b> группировки.`)});
  const sorted=[...keep].sort((a,b)=>String(a[q.g]).localeCompare(String(b[q.g])));
  F.push({h:pre+tbl(LH,sorted,sorted.map(gi)),c:_(`GROUP BY ${LH[q.g]}: le righe con lo stesso ${LH[q.g]} finiscono nella stessa pila (stesso colore).`,`GROUP BY ${LH[q.g]}: строки с одинаковым ${LH[q.g]} — в одну кучку (один цвет).`)});
  const G=keys.map(k=>[k,q.agg[1](keep.filter(r=>r[q.g]===k))]);
  F.push({h:pre+tbl([LH[q.g],q.agg[0]],G,G.map((_x,i)=>"g"+i)),c:_(`${q.agg[0]} si calcola per <b>ogni pila</b>: una riga per gruppo.`,`${q.agg[0]} считается <b>для каждой кучки</b>: по строке на группу.`)});
  if(q.hav)F.push({h:pre+tbl([LH[q.g],q.agg[0]],G,G.map((g,i)=>q.hav[0](g[1])?"g"+i:"xo")),c:_(`HAVING ${q.hav[1]}: si buttano interi gruppi, <b>dopo</b> il conteggio.`,`HAVING ${q.hav[1]}: выбрасываем целые группы, <b>после</b> подсчёта.`)});
  const R=G.filter(g=>!q.hav||q.hav[0](g[1])).map(g=>q.out.length===1?[g[0]]:g);
  F.push({h:pre+tbl(q.out,R),c:_("Risultato.","Результат.")});return F},ru)};

const NEG=[[1,"Alfa","Roma"],[2,"Beta","Milano"],[3,"Gamma","Napoli"],[4,"Delta","Torino"]],LJ=[[1,"P1",10],[1,"P2",15],[2,"P1",12],[3,"P3",9]];
w.join=(el,ru)=>{const _=T(ru);ui(el,`<select data-k="t"><option value="j">JOIN … ON</option><option value="l">LEFT JOIN</option><option value="c">${_("senza condizione (prodotto cartesiano)","без условия (декартово произведение)")}</option></select>`,v=>{
 const t=v.t,F=[],res=[],rc=[],RH=["N.IDNegozio","N.Nome","L.Negozio","L.Prodotto","L.Prezzo"];
 const sql=t==="c"?"SELECT *\nFROM NEGOZI N, LISTINO L;":`SELECT *\nFROM NEGOZI N ${t==="l"?"LEFT JOIN":"JOIN"} LISTINO L ON N.IDNegozio = L.Negozio;`;
 const view=(ni,lc,c)=>F.push({h:`<pre class="vz-sql">${sql}</pre><div class="vz-2"><div><b>NEGOZI N</b>${tbl(["IDNegozio","Nome","Citta"],NEG,NEG.map((_x,i)=>i===ni?"hi":""))}</div><div><b>LISTINO L</b>${tbl(LH,LJ,lc)}</div></div><b>${_("Risultato","Результат")}</b> (${res.length} ${_("righe","строк")})${tbl(RH,res,rc)}`,c});
 view(-1,[],_("Due tabelle. La colonna che le collega: N.IDNegozio = L.Negozio.","Две таблицы. Связывающий столбец: N.IDNegozio = L.Negozio."));
 NEG.forEach((n,ni)=>{const m=LJ.map(l=>l[0]===n[0]);rc.fill("");
  if(t==="c"){LJ.forEach((l,i)=>{res.push([...n.slice(0,2),...l]);rc.push(m[i]?"ok":"ba")});view(ni,m.map(x=>x?"ok":"ba"),_(`${n[1]} viene accoppiato con <b>tutte</b> le ${LJ.length} righe di LISTINO, anche quelle di altri negozi (in rosso): senza condizione le coppie sono sbagliate.`,`${n[1]} соединяется со <b>всеми</b> ${LJ.length} строками LISTINO, даже чужими (красные): без условия пары бессмысленные.`));return}
  const hit=LJ.filter((l,i)=>m[i]);hit.forEach(l=>{res.push([...n.slice(0,2),...l]);rc.push("ok")});
  if(!hit.length&&t==="l"){res.push([...n.slice(0,2),"NULL","NULL","NULL"]);rc.push("wa")}
  view(ni,m.map(x=>x?"ok":""),hit.length?_(`${n[1]} (IDNegozio ${n[0]}): ${hit.length} righe di LISTINO con Negozio = ${n[0]} → ${hit.length} righe nel risultato.`,`${n[1]} (IDNegozio ${n[0]}): ${hit.length} строк LISTINO с Negozio = ${n[0]} → ${hit.length} строк в результате.`)
   :t==="l"?_(`${n[1]} non ha righe in LISTINO, ma LEFT JOIN la tiene lo stesso: al posto di L ci sono NULL.`,`У ${n[1]} нет строк в LISTINO, но LEFT JOIN всё равно её оставляет: вместо L — NULL.`):_(`${n[1]} non ha righe in LISTINO → con JOIN sparisce dal risultato.`,`У ${n[1]} нет строк в LISTINO → при JOIN она пропадает из результата.`))});
 F.push({h:F.at(-1).h,c:t==="c"?_(`${NEG.length} × ${LJ.length} = ${res.length} righe: ecco perché serve la condizione di join.`,`${NEG.length} × ${LJ.length} = ${res.length} строк: вот зачем нужно условие соединения.`):_(`Fine: ${res.length} righe.`,`Готово: ${res.length} строк.`)});return F},ru)};

w.card=(el,ru)=>{const _=T(ru);const P={
 a:[["DIRETTORE","DIPARTIMENTO","DIRIGE"],["D1","D2","D3"],["P1","P2","P3"],[[0,0],[1,1],[2,2]],_("uno a uno","один к одному")],
 b:[["IMPIEGATO","DIPARTIMENTO","LAVORA"],["I1","I2","I3","I4"],["P1","P2","P3"],[[0,0],[1,0],[2,1],[3,1]],_("uno a molti","один ко многим")],
 c:[["STUDENTE","CORSO","ESAME"],["S1","S2","S3","S4"],["C1","C2","C3"],[[0,0],[0,1],[1,0],[2,1],[2,2]],_("molti a molti","многие ко многим")]};
 ui(el,`<select data-k="p"><option value="c">STUDENTE – CORSO</option><option value="b">IMPIEGATO – DIPARTIMENTO</option><option value="a">DIRETTORE – DIPARTIMENTO</option></select>`,v=>{
  const[[A,B,R],L,Rr,E,kind]=P[v.p],dl=L.map((_x,i)=>E.filter(e=>e[0]===i).length),dr=Rr.map((_x,i)=>E.filter(e=>e[1]===i).length);
  const mm=d=>`(${Math.min(...d)},${Math.max(...d)>1?"N":Math.max(...d)})`,Y=i=>60+i*42;let s="";
  for(const[a,b]of E)s+=ln(90,Y(a),330,Y(b),"ed on");
  L.forEach((n,i)=>s+=node(70,Y(i),n,dl[i]?"":"ba",17)+tx(30,Y(i)+4,dl[i]+"×","sm"));
  Rr.forEach((n,i)=>s+=node(350,Y(i),n,dr[i]?"":"ba",17)+tx(392,Y(i)+4,dr[i]+"×","sm"));
  s+=tx(70,20,A,"hd")+tx(350,20,B,"hd")+tx(210,20,R,"hd")+tx(110,40,mm(dl),"hd2")+tx(310,40,mm(dr),"hd2");
  return svg(420,Y(Math.max(L.length,Rr.length)-1)+30,s)+`<p>${_("Ogni linea è un'istanza della relazione","Каждая линия — один экземпляр связи")} ${R}. ${_("Il numero accanto a un elemento = in quante linee compare.","Число рядом с элементом = в скольких линиях он участвует.")}</p>
  <p>${A}: ${_("min","минимум")} ${Math.min(...dl)}, ${_("max","максимум")} ${Math.max(...dl)} → <b>${mm(dl)}</b>. ${B}: ${_("min","минимум")} ${Math.min(...dr)}, ${_("max","максимум")} ${Math.max(...dr)} → <b>${mm(dr)}</b>. ${_("Tipo","Тип")}: <b>${kind}</b>.${dl.includes(0)||dr.includes(0)?" "+_("Un elemento rosso non partecipa mai → min = 0 (partecipazione facoltativa).","Красный элемент не участвует ни разу → min = 0 (участие необязательно)."):""}</p>`},ru)};

// ================= Fondamenti di Informatica
w.tm=(el,ru)=>{const _=T(ru);ui(el,`<label>${_("Input binario","Двоичный вход")} <input data-k="a" value="101" size="10"></label>`,v=>{
 if(!/^[01]{1,10}$/.test(v.a))throw Error(_("Solo 0 e 1, al massimo 10 cifre.","Только 0 и 1, не больше 10 цифр."));
 const R={q0:{0:["q0","0",1],1:["q1","1",1]},q1:{0:["q1","0",1],1:["q1","1",1],"⋆":["q2","0",1]}},tape=[...v.a,"⋆","⋆"],F=[];let q="q0",h=0;
 const rules=cur=>`<div class="tw"><table class="dt"><tr><th></th><th>0</th><th>1</th><th>⋆</th></tr>${["q0","q1"].map(s=>`<tr><th>${s}</th>${["0","1","⋆"].map(a=>`<td class="${cur===s+a?"hi":""}">${R[s][a]?`(${R[s][a][0]}, ${R[s][a][1]}, +1)`:"—"}</td>`).join("")}</tr>`).join("")}</table></div>`;
 const fr=(c,cur)=>F.push({h:cells(tape,tape.map((_x,i)=>i===h?"hi":""),i=>i===h?"▲ "+q:"")+rules(cur),c});
 fr(_(`Partenza: stato q0, testina sul primo simbolo.`,`Старт: состояние q0, головка на первом символе.`));
 for(let s=0;s<40;s++){const a=tape[h]||"⋆",r=R[q]?.[a];
  if(!r){F.at(-1).c+=" "+_(`Per (${q}, ${a}) non c'è regola → <b>stop</b>. Sul nastro: ${tape.join("").replace(/⋆+$/,"")}.`,`Для (${q}, ${a}) правила нет → <b>остановка</b>. На ленте: ${tape.join("").replace(/⋆+$/,"")}.`);break}
  const was=q;tape[h]=r[1];q=r[0];h+=r[2];if(h>=tape.length)tape.push("⋆");
  fr(_(`δ(${was}, ${a}) = (${r[0]}, ${r[1]}, +1): scrivo ${r[1]}, passo in ${r[0]}, vado a destra.`,`δ(${was}, ${a}) = (${r[0]}, ${r[1]}, +1): пишем ${r[1]}, переходим в ${r[0]}, сдвиг вправо.`),was+a)}
 return F},ru)};

w.dove=(el,ru)=>{const _=T(ru);const X=5,N=5,HX=2,HN=3,ord=[];for(let s=1;s<=X+N;s++)for(let x=0;x<s;x++){const n=s-x;if(x<X&&n<=N)ord.push([x,n])}
 const F=[],seen=new Map;
 const grid=cur=>`<div class="tw"><table class="dt dove"><tr><th>${_("input","вход")} x \\ ${_("passi","шагов")} n</th>${[...Array(N)].map((_x,n)=>`<th>${n+1}</th>`).join("")}</tr>${[...Array(X)].map((_x,x)=>`<tr><th>${x}</th>${[...Array(N)].map((_y,n)=>{const k=x+","+(n+1),c=seen.get(k);return `<td class="${k===cur?(x===HX&&n+1===HN?"ok":"hi"):c?"gr":""}">${c||""}</td>`}).join("")}</tr>`).join("")}</table></div>`;
 F.push({h:grid(),c:_(`Esempio: Mᵢ non si ferma mai sull'input 0, ma si ferma sull'input ${HX} dopo ${HN} passi. Provare prima "input 0 fino alla fine" non finirebbe mai.`,`Пример: Mᵢ никогда не останавливается на входе 0, но останавливается на входе ${HX} за ${HN} шага. Если сначала гонять «вход 0 до конца» — не закончим никогда.`)});
 for(const[x,n]of ord){seen.set(x+","+n,seen.size+1);const hit=x===HX&&n>=HN;
  F.push({h:grid(x+","+n),c:`c = ${seen.size-1}: ${_(`esegui Mᵢ sull'input ${x} per ${n} passi`,`запускаем Mᵢ на входе ${x} на ${n} шагов`)} → ${hit?_("<b>si è fermata! Output SÌ.</b>","<b>остановилась! Ответ SÌ.</b>"):_("non si è ancora fermata, avanti.","пока не остановилась, дальше.")}`});if(hit)break}
 steps(el,F,ru)};

w.dfa=(el,ru)=>{const _=T(ru);const P={PP:[80,55],DP:[320,55],PD:[80,185],DD:[320,185]},E=[["PP","DP","0"],["PD","DD","0"],["PP","PD","1"],["DP","DD","1"]];
 const nx={PP:{0:"DP",1:"PD"},DP:{0:"PP",1:"DD"},PD:{0:"DD",1:"PP"},DD:{0:"PD",1:"DP"}};
 const arrow=(a,b,lab,on)=>{const[x1,y1]=P[a],[x2,y2]=P[b],dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,ox=-uy*9,oy=ux*9;
  return `<line class="ed ${on?"cur":""}" x1="${x1+ux*26+ox}" y1="${y1+uy*26+oy}" x2="${x2-ux*26+ox}" y2="${y2-uy*26+oy}" marker-end="url(#vzA)"/>`+tx((x1+x2)/2+ox*2.2,(y1+y2)/2+oy*2.2+4,lab,"wt")};
 const draw=(st,last)=>{let s=ARROW+`<line class="ed" x1="14" y1="55" x2="52" y2="55" marker-end="url(#vzA)"/>`;
  for(const[a,b,l]of E){s+=arrow(a,b,l,last===a+b);s+=arrow(b,a,l,last===b+a)}
  for(const[k,[x,y]]of Object.entries(P))s+=(k==="PP"?`<circle class="ring" cx="${x}" cy="${y}" r="23"/>`:"")+node(x,y,k,k===st?"hi":"",19);
  return svg(400,240,s)};
 ui(el,`<label>${_("Stringa","Строка")} <input data-k="a" value="0110" size="14"></label>`,v=>{
  if(!/^[01]{0,16}$/.test(v.a))throw Error(_("Solo 0 e 1, al massimo 16 simboli.","Только 0 и 1, не больше 16 символов."));
  const F=[];let st="PP";const s=[...v.a],tape=i=>cells(s.length?s:["ε"],s.map((_x,k)=>k<i?"gr":k===i?"hi":""));
  F.push({h:draw(st)+tape(0),c:_("Stato iniziale PP (zeri pari, uni pari). PP è anche finale (doppio cerchio).","Начальное состояние PP (нулей чётно, единиц чётно). PP — ещё и финальное (двойной круг).")});
  s.forEach((a,i)=>{const nw=nx[st][a];F.push({h:draw(nw,st+nw)+tape(i+1),c:_(`Leggo ${a}: ${st} → ${nw} (${a==="0"?"cambia la prima lettera":"cambia la seconda lettera"}).`,`Читаем ${a}: ${st} → ${nw} (${a==="0"?"меняется первая буква":"меняется вторая буква"}).`)});st=nw});
  F.at(-1).c+=" "+(st==="PP"?_("<b>Fine: stato finale → stringa accettata.</b>","<b>Конец: финальное состояние → строка принята.</b>"):_(`<b>Fine in ${st}, non finale → stringa rifiutata.</b>`,`<b>Конец в ${st}, не финальное → строка отвергнута.</b>`));return F},ru)};

// ================= Metodologie di Programmazione
w.stream=(el,ru)=>{const _=T(ru);const src=[1,2,3,4,5,6],F=[];let acc=0;
 const view=(used,f,m,r)=>`<pre class="vz-sql">List.of(1, 2, 3, 4, 5, 6).stream()\n    .filter(x -> x % 2 == 0)\n    .map(x -> x * 2)\n    .reduce(0, Integer::sum);</pre><div class="pipe4"><div><b>${_("sorgente","источник")}</b>${cells(src,src.map((_x,i)=>i<used?"gr":i===used?"hi":""))}</div><div><b>filter</b>${f||""}</div><div><b>map</b>${m||""}</div><div><b>reduce</b><span class="cell ok">${r}</span></div></div>`;
 F.push({h:view(-1,"","",0),c:_("Le operazioni intermedie sono solo descritte: finché non c'è la terminale (reduce) non succede niente — stream <b>lazy</b>.","Промежуточные операции только описаны: пока нет завершающей (reduce), ничего не происходит — stream <b>ленивый</b>.")});
 src.forEach((x,i)=>{const ev=x%2===0;
  F.push({h:view(i,`<span class="cell ${ev?"ok":"ba"}">${x}</span>`,"",acc),c:ev?_(`${x} entra nel filtro: è pari → passa.`,`${x} заходит в filter: чётное → проходит.`):_(`${x} entra nel filtro: è dispari → scartato. Si passa subito all'elemento successivo.`,`${x} заходит в filter: нечётное → отброшено. Сразу берём следующий элемент.`)});
  if(ev){F.push({h:view(i,"",`<span class="cell hi">${x} → ${2*x}</span>`,acc),c:_(`map: ${x} · 2 = ${2*x}.`,`map: ${x} · 2 = ${2*x}.`)});
   acc+=2*x;F.push({h:view(i,"","",acc),c:_(`reduce: ${acc-2*x} + ${2*x} = ${acc}. Solo ora si prende l'elemento successivo: ognuno attraversa tutto il tubo da solo.`,`reduce: ${acc-2*x} + ${2*x} = ${acc}. Только теперь берётся следующий элемент: каждый проходит весь конвейер по одному.`)})}});
 F.push({h:view(6,"","",acc),c:_(`Risultato: <b>${acc}</b>. La sorgente non è cambiata; lo stream è consumato e non si può riusare.`,`Результат: <b>${acc}</b>. Источник не изменился; stream израсходован, повторно использовать нельзя.`)});
 steps(el,F,ru)};

return{at,w,_:{esc,T,r2,r4,svg,node,ln,tx,rect,ARROW,cells,tbl,legend,nums,steps,ui,tree},
 // anchors present in a section's markdown, counted the same way as md() in index.html
 marks(src){const out=[];let h=0,p=0,t=0,inPre=false,inT=false;for(const l of src.split("\n")){
  if(l.startsWith("```")){if(inPre)out.push("p"+ ++p);inPre=!inPre;continue}if(inPre)continue;
  const isT=l.trim().startsWith("|");if(inT&&!isT)out.push("t"+ ++t);inT=isT;if(isT)continue;
  if(/^#{3,6}\s+/.test(l)){out.push("h"+h);h++}}if(inT)out.push("t"+ ++t);out.push("h"+h);return out},
 mount(el,ru){el.innerHTML=`<div class="vz-h">👁 ${ru?"Посмотри, как это работает":"Guarda come funziona"}</div><div></div>`;
  try{w[el.dataset.w](el.lastChild,ru,el.dataset.a)}catch(e){console.error(e);el.remove()}}};
})();
