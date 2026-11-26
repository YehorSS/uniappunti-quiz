// Visual explanations, part 2: Probabilità, Reti, Ricerca Operativa, Sistemi Operativi (anchors are in viz.js).
(()=>{const{w,_:{esc,T,r2,r4,svg,node,ln,tx,rect,ARROW,cells,tbl,legend,nums,steps,ui}}=QUIZ.viz;

// ================= Probabilità e Statistica
const erf=x=>{const s=Math.sign(x);x=Math.abs(x);const t=1/(1+0.3275911*x);return s*(1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x))};
const Phi=z=>0.5*(1+erf(z/Math.SQRT2)),qnorm=p=>{let a=-10,b=10;for(let i=0;i<60;i++){const m=(a+b)/2;if(Phi(m)<p)a=m;else b=m}return(a+b)/2};
const dens=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
// area under f between a and b as an svg path, with X/Y mapping
const area=(f,a,b,X,Y,c)=>{if(b<=a)return"";let d=`M${X(a)},${Y(0)}`;for(let i=0;i<=60;i++){const x=a+(b-a)*i/60;d+=`L${X(x)},${Y(f(x))}`}return `<path class="${c}" d="${d}L${X(b)},${Y(0)}Z"/>`};
const curve=(f,a,b,X,Y,c="cv")=>{let d="";for(let i=0;i<=120;i++){const x=a+(b-a)*i/120;d+=(i?"L":"M")+X(x)+","+Y(f(x))}return `<path class="${c}" d="${d}"/>`};

w.bayes=(el,ru)=>{const _=T(ru);ui(el,`<label>${_("Quote","Доли")} <input data-k="s" value="0.5 0.3 0.2" size="14"></label><label>${_("Prob. difetto","Вероятность брака")} <input data-k="d" value="0.02 0.03 0.05" size="16"></label><label>${_("Chi?","Кто?")} <select data-k="k"><option value="2">C</option><option value="1">B</option><option value="0">A</option></select></label>`,v=>{
 const S=nums(v.s,ru,4),D=nums(v.d,ru,4);if(S.length!==D.length)throw Error(_("Servono tanti difetti quante quote.","Долей и вероятностей брака должно быть поровну."));
 if(Math.abs(S.reduce((a,b)=>a+b,0)-1)>1e-6)throw Error(_("Le quote devono sommare a 1.","Доли должны в сумме давать 1."));
 const N="ABCD",n=S.length,k=Math.min(+v.k,n-1),pr=S.map((s,i)=>s*D[i]),tot=pr.reduce((a,b)=>a+b,0),H=Math.max(160,n*70);let s="";
 S.forEach((p,i)=>{const y=(i+.5)*H/n;s+=ln(40,H/2,150,y)+tx(95,(H/2+y)/2-6,p,"wt")+node(165,y,N[i],i===k?"hi":"",15)
  +ln(180,y,300,y-16)+ln(180,y,300,y+16)+tx(240,y-20,D[i],"wt")+tx(240,y+30,r4(1-D[i]),"wt")
  +tx(305,y-12,_("difetto","брак"),"sm ba-t","text-anchor=\"start\"")+tx(305,y+20,"ok","sm","text-anchor=\"start\"")+tx(370,y-12,`= ${r4(p)} · ${D[i]} = ${r4(pr[i])}`,"sm","text-anchor=\"start\"")});
 s=node(25,H/2,"",""+"",10)+s;
 let x=0,bar="";pr.forEach((p,i)=>{const wd=p/tot*480;bar+=rect(x,0,wd-2,30,i===k?"b1":"b0",4)+tx(x+wd/2,20,`${N[i]} ${Math.round(p/tot*100)}%`,"in2");x+=wd});
 return svg(560,H,s)+`<p>${_("Ogni ramo: probabilità del cuoco × probabilità del difetto. Sommando i rami «difetto»","Каждая ветка: вероятность повара × вероятность брака. Сумма веток «брак»")}: P(${_("difetto","брак")}) = ${pr.map(r4).join(" + ")} = <b>${r4(tot)}</b>.</p>`
  +`<p>${_("Sappiamo che il pezzo è difettoso: restano solo i rami «difetto». La loro torta:","Известно, что изделие бракованное: остаются только ветки «брак». Их доли:")}</p>`+svg(480,32,bar)
  +`<p>P(${N[k]} | ${_("difetto","брак")}) = ${r4(pr[k])} / ${r4(tot)} = <b>${r4(pr[k]/tot)}</b>.</p>`},ru)};

w.dist=(el,ru)=>{const _=T(ru);const C={b:`n <input type="range" data-k="n" min="1" max="40" value="7"> p <input type="range" data-k="p" min="1" max="99" value="20">`,p:`λ <input type="range" data-k="l" min="1" max="40" value="12">`,n:`μ <input type="range" data-k="m" min="40" max="160" value="100"> σ <input type="range" data-k="s" min="2" max="40" value="15">`};
 el.innerHTML=`<div class="vz-row"><select><option value="b">Binomiale B(n, p)</option><option value="p">Poisson P(λ)</option><option value="n">Normale N(μ, σ²)</option></select><span class="pp"></span><label>x <input type="range" data-k="x" min="0" max="100" value="30"></label></div><div class="vz-o"></div>`;
 const sel=el.querySelector("select"),pp=el.querySelector(".pp"),o=el.querySelector(".vz-o");
 const draw=()=>{const g=k=>+el.querySelector(`[data-k="${k}"]`)?.value,t=sel.value,xp=g("x")/100,W=480,Hh=150;let s="",txt="";
  const X0=30,Yb=Hh-20;
  if(t==="n"){const m=g("m"),sd=g("s"),a=m-4*sd,b=m+4*sd,x=r2(a+xp*(b-a)),f=y=>dens((y-m)/sd)/sd,X=y=>X0+(y-a)/(b-a)*(W-X0-10),Y=y=>Yb-y/f(m)*(Yb-15);
   s=area(f,a,x,X,Y,"ar1")+curve(f,a,b,X,Y)+ln(X(m),Yb,X(m),12,"dash")+ln(X0,Yb,W-10,Yb,"ax")+tx(X(m),Hh-4,"μ = "+m,"sm")+ln(X(x),Yb,X(x),Y(f(x)),"mk")+tx(X(x),Y(f(x))-6,"x = "+x,"sm");
   const z=(x-m)/sd;txt=`z = (x − μ)/σ = (${x} − ${m})/${sd} = <b>${r2(z)}</b>. P(X ≤ ${x}) = Φ(${r2(z)}) = <b>${r4(Phi(z))}</b> — ${_("l'area colorata","закрашенная площадь")}. ${_("Più σ è grande, più la campana è larga e bassa.","Чем больше σ, тем шире и ниже колокол.")}`}
  else{let P=[],K,mu,va;if(t==="b"){const n=g("n"),p=g("p")/100;K=n;mu=n*p;va=n*p*(1-p);let c=1;for(let k=0;k<=n;k++){P.push(c*p**k*(1-p)**(n-k));c=c*(n-k)/(k+1)}}
   else{const l=g("l")/2;mu=l;va=l;K=Math.ceil(l+4*Math.sqrt(l)+3);let q=Math.exp(-l);for(let k=0;k<=K;k++){P.push(q);q=q*l/(k+1)}}
   const x=Math.round(xp*K),mx=Math.max(...P),bw=(W-X0-10)/(K+1),Y=y=>Yb-y/mx*(Yb-15);
   P.forEach((p,k)=>{s+=rect(X0+k*bw+1,Y(p),bw-2,Yb-Y(p),k<=x?"b1":"b0",2);if(K<=20||k%5===0)s+=tx(X0+k*bw+bw/2,Hh-4,k,"sm")});
   s+=ln(X0+(mu+.5)*bw,Yb,X0+(mu+.5)*bw,8,"dash")+ln(X0,Yb,W-10,Yb,"ax");
   txt=`P(X = ${x}) = <b>${r4(P[x])}</b>, P(X ≤ ${x}) = <b>${r4(P.slice(0,x+1).reduce((a,b)=>a+b,0))}</b> (${_("barre colorate","закрашенные столбики")}). E[X] = ${r2(mu)} (${_("linea tratteggiata","пунктир")}), Var = ${r2(va)}.`}
  o.innerHTML=svg(W,Hh,s)+`<p>${txt}</p>`};
 const set=()=>{pp.innerHTML=C[sel.value];draw()};sel.onchange=set;el.querySelector(".vz-row").addEventListener("input",e=>{if(e.target!==sel)draw()});set()};

w.clt=(el,ru)=>{const _=T(ru);ui(el,`<label>${_("Dadi per media","Кубиков в среднем")} n <select data-k="n"><option>1</option><option>2</option><option selected>5</option><option>10</option><option>30</option></select></label>`,v=>{
 const n=+v.n,r=QUIZ.rng(n*7919),M=3000,B=25,h=Array(B).fill(0);
 for(let i=0;i<M;i++){let s=0;for(let j=0;j<n;j++)s+=1+Math.floor(r()*6);h[Math.min(B-1,Math.floor((s/n-1)/5*B))]++}
 const W=480,Hh=140,mx=Math.max(...h),bw=(W-20)/B;let s="";h.forEach((c,i)=>s+=rect(10+i*bw+1,Hh-20-c/mx*110,bw-2,c/mx*110,"b1",2));
 for(let k=1;k<=6;k++)s+=tx(10+(k-1)/5*(W-20),Hh-4,k,"sm");s+=ln(10,Hh-20,W-10,Hh-20,"ax");
 return svg(W,Hh,s)+`<p>${_(`${M} volte: si lanciano ${n} dadi e si fa la media. Con 1 dado l'istogramma è piatto (uniforme); aumentando n diventa una <b>campana</b> sempre più stretta attorno a 3.5.`,`${M} раз бросаем ${n} кубиков и берём среднее. С 1 кубиком гистограмма плоская (равномерная); с ростом n она становится <b>колоколом</b>, всё более узким вокруг 3.5.`)} σ/√n = 1.71/√${n} = <b>${r2(1.708/Math.sqrt(n))}</b>.</p>`},ru)};

w.ci=(el,ru)=>{const _=T(ru);const run=ui(el,`<label>n <input type="range" data-k="n" min="5" max="100" value="25"></label><label>${_("livello","уровень")} <select data-k="l"><option value="0.9">90%</option><option value="0.95" selected>95%</option><option value="0.99">99%</option></select></label><button type="button" class="nw">${_("Nuovi campioni","Новые выборки")}</button>`,v=>{
 const n=+v.n,lv=+v.l,z=qnorm(1-(1-lv)/2),mu=50,sd=10,K=30,W=480,X=x=>20+(x-38)/24*(W-40);let s="",miss=0;
 for(let i=0;i<K;i++){let m=0;for(let j=0;j<n;j++)m+=mu+sd*Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random());m/=n;
  const e=z*sd/Math.sqrt(n),out=m-e>mu||m+e<mu;if(out)miss++;const y=12+i*9;s+=ln(X(Math.max(38,m-e)),y,X(Math.min(62,m+e)),y,out?"ci bad":"ci")+`<circle class="dot" cx="${X(m)}" cy="${y}" r="2.5"/>`}
 s+=ln(X(mu),4,X(mu),12+K*9,"mk")+tx(X(mu),24+K*9,"μ = 50","sm");
 return svg(W,32+K*9,s)+`<p>${_(`30 campioni da ${n} osservazioni, ognuno col suo intervallo x̄ ± ${r2(z)}·σ/√n. Contengono μ:`,`30 выборок по ${n} наблюдений, у каждой свой интервал x̄ ± ${r2(z)}·σ/√n. Накрывают μ:`)} <b>${K-miss}/${K}</b>. ${_(`In media ne sbaglia il ${Math.round((1-lv)*100)}% (in rosso). n più grande → intervalli più stretti; livello più alto → più larghi.`,`В среднем мимо ${Math.round((1-lv)*100)}% (красные). Больше n → интервалы уже; выше уровень → шире.`)}</p>`},ru);
 el.querySelector(".nw").onclick=run};

w.ztest=(el,ru)=>{const _=T(ru);ui(el,`<label>z <input type="range" data-k="z" min="-400" max="400" value="-284"></label><label>α <select data-k="a"><option>0.1</option><option>0.05</option><option selected>0.01</option></select></label><label>H₁ <select data-k="h"><option value="l">${_("minore","меньше")} (&lt;)</option><option value="r">${_("maggiore","больше")} (&gt;)</option><option value="t">${_("diverso","не равно")} (≠)</option></select></label>`,v=>{
 const z=v.z/100,a=+v.a,h=v.h,W=480,Hh=160,X=x=>20+(x+4)/8*(W-40),Y=y=>Hh-22-y/dens(0)*(Hh-40);
 const pv=h==="l"?Phi(z):h==="r"?1-Phi(z):2*(1-Phi(Math.abs(z))),c=h==="t"?qnorm(1-a/2):qnorm(1-a);
 let s="";if(h!=="r")s+=area(dens,-4,h==="t"?-c:-c,X,Y,"ar2");if(h!=="l")s+=area(dens,c,4,X,Y,"ar2");
 const tails=h==="l"?[[-4,z]]:h==="r"?[[z,4]]:[[-4,-Math.abs(z)],[Math.abs(z),4]];for(const[p,q]of tails)s+=area(dens,Math.max(-4,p),Math.min(4,q),X,Y,"ar1");
 s+=curve(dens,-4,4,X,Y)+ln(20,Hh-22,W-20,Hh-22,"ax")+ln(X(z),Hh-22,X(z),14,"mk")+tx(X(z),11,"z = "+z,"sm");
 for(const q of h==="t"?[-c,c]:[h==="l"?-c:c])s+=tx(X(q),Hh-6,r2(q),"sm ba-t");
 const rej=pv<a;
 return svg(W,Hh,s)+legend([["ar2",_(`zona di rifiuto (area α = ${a})`,`зона отвержения (площадь α = ${a})`)],["ar1",_("p-value: dati così o più estremi, se H₀ è vera","p-value: такие или ещё более крайние данные при верной H₀")]])
  +`<p>p-value = <b>${r4(pv)}</b> ${rej?"<":"≥"} α = ${a} → <b>${rej?_("rifiuto H₀","отвергаем H₀"):_("accetto H₀","не отвергаем H₀")}</b>. ${_("Stessa decisione guardando z: è","То же решение по z: она")} ${rej?_("dentro la","внутри"):_("fuori dalla","вне")} ${_("zona rossa","красной зоны")} (${_("valore critico","критическое значение")} ${h==="t"?"±":""}${r2(h==="l"?-c:c)}).</p>`},ru)};

// ================= Reti di Calcolatori
w.encap=(el,ru)=>{const _=T(ru);const Ls=[_("Applicazione","Прикладной"),_("Trasporto","Транспортный"),_("Rete","Сетевой"),_("Collegamento","Канальный"),_("Fisico","Физический")];
 const B={d:["dati","l0"],t:["TCP","l1"],i:["IP","l2"],e:["Ethernet","l3"],f:["FCS","l3"]},seq=[["d"],["t","d"],["i","t","d"],["e","i","t","d","f"]];
 const pk=(L,name)=>`<div class="stack">${Ls.map((n,i)=>`<div class="${i===L?"hi":""}">${n}</div>`).join("")}</div><div class="pkt">${L===4?`<span class="bits">0110 1010 0001 1101 0111 0010 …</span>`:seq[L].map(k=>`<span class="${B[k][1]} ${k==="d"?"wide":""}">${B[k][0]}</span>`).join("")}</div><p class="muted">${name}</p>`;
 const nm=[_("messaggio","сообщение"),"segmento","pacchetto","frame",_("bit nel cavo","биты в кабеле")];
 const S=[[0,_("L'applicazione (es. il browser) prepara i dati.","Приложение (например, браузер) готовит данные.")],[1,_("Trasporto: aggiunge l'intestazione TCP (porte, numeri di sequenza) → segmento.","Транспортный: добавляет заголовок TCP (порты, номера) → сегмент.")],[2,_("Rete: aggiunge l'intestazione IP (indirizzi IP mittente e destinatario) → pacchetto.","Сетевой: добавляет заголовок IP (IP отправителя и получателя) → пакет.")],[3,_("Collegamento: intestazione Ethernet (indirizzi MAC) davanti e FCS (controllo errori) in coda → frame.","Канальный: заголовок Ethernet (MAC-адреса) спереди и FCS (контроль ошибок) в конце → кадр.")],[4,_("Fisico: il frame diventa segnali nel cavo.","Физический: кадр превращается в сигналы в кабеле.")],
  [3,_("Destinatario: la scheda di rete legge il frame, controlla l'FCS e toglie l'intestazione Ethernet…","Получатель: сетевая карта читает кадр, проверяет FCS и снимает заголовок Ethernet…")],[2,_("…il livello rete guarda l'IP e lo toglie…","…сетевой уровень смотрит IP и снимает его…")],[1,_("…TCP guarda la porta per sapere a quale programma consegnare…","…TCP смотрит порт, чтобы понять, какой программе отдать…")],[0,_("…e l'applicazione riceve i dati originali.","…и приложение получает исходные данные.")]];
 steps(el,S.map(([L,c])=>({h:`<div class="enc">${pk(L,nm[L])}</div>`,c})),ru)};

w.sw=(el,ru)=>{const _=T(ru);const PC={A:[60,35,1],B:[380,35,2],C:[60,185,3],D:[380,185,4]},SW=[220,110];const tab=[],F=[];
 const draw=(src,outs)=>{let s="";for(const[k,[x,y,p]]of Object.entries(PC)){const c=k===src?"on":outs.includes(k)?"cur":"";s+=ln(x,y,SW[0]+(x<SW[0]?-40:40),SW[1]+(y<SW[1]?-12:12),"ed "+c)+tx(x<SW[0]?x+70:x-70,(y+SW[1])/2+(y<SW[1]?-6:14),_("porta ","порт ")+p,"sm")}
  s+=rect(SW[0]-60,SW[1]-22,120,44,"swb",8)+tx(SW[0],SW[1]+5,"switch","in2");for(const[k,[x,y]]of Object.entries(PC))s+=node(x,y,k,k===src?"hi":outs.includes(k)?"wa":"",19);return svg(440,220,s)};
 const ev=[["A","C"],["C","A"],["B","A"],["A","C"],["D","*"]];
 F.push({h:draw("",[])+tbl(["MAC","porta"],[["—","—"]]),c:_("La tabella MAC dello switch è vuota.","Таблица MAC у switch пустая.")});
 for(const[s,d]of ev){const learned=!tab.some(r=>r[0]===s);if(learned)tab.push([s,PC[s][2]]);const known=tab.find(r=>r[0]===d),outs=d==="*"||!known?Object.keys(PC).filter(k=>k!==s):[d];
  F.push({h:draw(s,outs)+tbl(["MAC","porta"],tab.map(r=>[r[0],r[1]]),tab.map(r=>r[0]===s&&learned?"ok":"")),c:`${s} → ${d==="*"?"broadcast":d}. `+(learned?_(`Lo switch impara: ${s} è sulla porta ${PC[s][2]}. `,`Switch запоминает: ${s} на порту ${PC[s][2]}. `):"")
   +(d==="*"?_("Broadcast → inviato a tutte le porte tranne quella d'arrivo.","Broadcast → во все порты, кроме входящего."):known?_(`${d} è in tabella (porta ${known[1]}) → inviato solo lì.`,`${d} есть в таблице (порт ${known[1]}) → отправляем только туда.`):_(`${d} non è in tabella → <b>flooding</b>: inviato a tutte le altre porte.`,`${d} нет в таблице → <b>flooding</b>: во все остальные порты.`))})}
 steps(el,F,ru)};

w.ip=(el,ru)=>{const _=T(ru);ui(el,`<label>${_("Indirizzo/prefisso","Адрес/префикс")} <input data-k="a" value="192.168.10.77/26" size="20"></label>`,v=>{
 const m=v.a.trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/);
 if(!m||m.slice(1,5).some(x=>+x>255)||+m[5]>32)throw Error(_("Formato: 192.168.10.77/26 (numeri 0–255, prefisso 0–32).","Формат: 192.168.10.77/26 (числа 0–255, префикс 0–32)."));
 const o=m.slice(1,5).map(Number),p=+m[5],ip=((o[0]<<24)>>>0)+(o[1]<<16)+(o[2]<<8)+o[3],mask=p?(0xFFFFFFFF<<(32-p))>>>0:0,net=(ip&mask)>>>0,bc=(net|~mask)>>>0,h=32-p;
 const dq=x=>[24,16,8,0].map(s=>(x>>>s)&255).join("."),bin=x=>{const b=x.toString(2).padStart(32,"0");let s="";for(let i=0;i<32;i++){s+=`<span class="${i<p?"nb":"hb"}">${b[i]}</span>`;if(i%8===7&&i<31)s+=`<span class="sep">.</span>`}return s};
 const row=(n,x,c="")=>`<tr class="${c}"><td>${n}</td><td class="mono">${bin(x)}</td><td>${dq(x)}</td></tr>`,cls=o[0]<128?"A":o[0]<192?"B":o[0]<224?"C":o[0]<240?"D":"E";
 const priv=o[0]===10||o[0]===172&&o[1]>=16&&o[1]<=31||o[0]===192&&o[1]===168,blk=p>0&&p%8?256-((mask>>>(24-8*Math.floor((p-1)/8)))&255):null;
 return `<div class="tw"><table class="dt ipt">${row(_("indirizzo","адрес"),ip)}${row(_("maschera","маска"),mask)}${row(_("rete (AND)","сеть (AND)"),net,"ok")}${row("broadcast",bc,"wa")}</table></div>`
  +legend([["nb",_(`rete: ${p} bit`,`сеть: ${p} бит`)],["hb",_(`host: ${h} bit`,`хост: ${h} бит`)]])
  +`<p>${_("Rete = bit di host messi a 0; broadcast = bit di host messi a 1.","Сеть = биты хоста обнулены; broadcast = биты хоста — единицы.")}${blk?` ${_("Blocco","Блок")} = 256 − ${256-blk} = <b>${blk}</b>.`:""}</p>
  <p>${_("Rete","Сеть")} <b>${dq(net)}/${p}</b> · broadcast <b>${dq(bc)}</b> · ${_("host","устройства")}: ${h>=2?`<b>${dq(net+1)} – ${dq(bc-1)}</b> (2<sup>${h}</sup> − 2 = <b>${2**h-2}</b>)`:_("nessuno (/31, /32)","нет (/31, /32)")} · ${_("classe","класс")} ${cls}${priv?" · "+_("privato","частный"):""}${o[0]===127?" · loopback":""}</p>`},ru)};

w.tcp=(el,ru)=>{const _=T(ru);const M=[[1,"SYN seq=100",0,_("Il client chiede di aprire la connessione (passo 1 del three-way handshake).","Клиент просит открыть соединение (шаг 1 three-way handshake).")],[0,"SYN/ACK seq=300 ack=101",0,_("Il server accetta: ACK 101 = «ho ricevuto fino al 100, aspetto il 101».","Сервер согласен: ACK 101 = «получил до 100, жду 101».")],[1,"ACK ack=301",0,_("Il client conferma: connessione aperta.","Клиент подтверждает: соединение открыто.")],
 [1,_("dati seq=101 (100 byte)","данные seq=101 (100 байт)"),0,_("Il client invia i primi 100 byte.","Клиент отправляет первые 100 байт.")],[0,"ACK 201",0,_("Il server conferma: ricevuto fino al byte 200.","Сервер подтверждает: получено до байта 200.")],[1,_("dati seq=201","данные seq=201"),1,_("Il pacchetto si perde nella rete ✗.","Пакет теряется в сети ✗.")],
 [1,_("dati seq=201 (di nuovo)","данные seq=201 (повторно)"),0,_("Nessun ACK entro il timeout → TCP ritrasmette. (Con UDP il pacchetto resterebbe perso.)","Нет ACK за время ожидания → TCP отправляет заново. (В UDP пакет так и остался бы потерян.)")],[0,"ACK 301",0,_("Ora tutto è confermato.","Теперь всё подтверждено.")]];
 const draw=k=>{let s=ARROW+tx(70,18,"client","hd")+tx(370,18,"server","hd")+ln(70,28,70,40+M.length*34,"ax")+ln(370,28,370,40+M.length*34,"ax");
  M.slice(0,k+1).forEach(([d,l,lost],i)=>{const y=40+i*34,x1=d?70:370,x2=d?370:70,xe=lost?(x1+x2)/2:x2;s+=`<line class="ed ${i===k?"cur":"on"}" x1="${x1}" y1="${y}" x2="${xe}" y2="${y+24}" ${lost?"":'marker-end="url(#vzA)"'}/>`+tx((x1+xe)/2,y+8,l,"sm")+(lost?tx(xe+8,y+30,"✗","ba-t"):"")});return svg(440,48+M.length*34,s)};
 steps(el,M.map((m,i)=>({h:draw(i),c:m[3]})),ru)};

// ================= Ricerca Operativa
w.lp=(el,ru,mode)=>{const _=T(ru);
 const CF={f:[[1,1,4],[1,0,3]],v:[[1,1,4],[1,0,3],[0,1,3]],s:[[1,1,4],[1,3,9],[1,0,3]]}[mode],all=[...CF,[-1,0,0],[0,-1,0]];
 const name=([a,b,c])=>a<0?"x₁ ≥ 0":b<0?"x₂ ≥ 0":[a?(a===1?"":a)+"x₁":"",b?(b===1?"":b)+"x₂":""].filter(Boolean).join(" + ")+" ≤ "+c;
 const val=([a,b],[x,y])=>a*x+b*y,ok=p=>all.every(c=>val(c,p)<=c[2]+1e-9),U=5.4,S=52,ox=36,oy=300,X=x=>ox+x*S,Y=y=>oy-y*S;
 const V=[];for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){const[a,b,c]=all[i],[d,e,f]=all[j],D=a*e-b*d;if(!D)continue;const p=[r4((c*e-b*f)/D),r4((a*f-c*d)/D)];if(ok(p)&&!V.some(q=>q[0]===p[0]&&q[1]===p[1]))V.push(p)}
 const cx=V.reduce((s,p)=>s+p[0],0)/V.length,cy=V.reduce((s,p)=>s+p[1],0)/V.length;V.sort((p,q)=>Math.atan2(p[1]-cy,p[0]-cx)-Math.atan2(q[1]-cy,q[0]-cx));
 const seg=(a,b,c)=>{const P=[];for(const x of[0,U])if(b){const y=(c-a*x)/b;if(y>=-1e-9&&y<=U)P.push([x,y])}for(const y of[0,U])if(a){const x=(c-b*y)/a;if(x>=-1e-9&&x<=U)P.push([x,y])}return P.length>=2?[P[0],P.find(p=>Math.hypot(p[0]-P[0][0],p[1]-P[0][1])>1e-6)||P[1]]:null};
 const base=extra=>{let s=`<polygon class="reg" points="${V.map(p=>X(p[0])+","+Y(p[1])).join(" ")}"/>`;
  for(let k=1;k<=5;k++)s+=ln(X(k),Y(0),X(k),Y(U),"grid")+ln(X(0),Y(k),X(U),Y(k),"grid")+tx(X(k),oy+16,k,"sm")+tx(ox-12,Y(k)+4,k,"sm");
  s+=ln(X(0),Y(0),X(U),Y(0),"ax")+ln(X(0),Y(0),X(0),Y(U),"ax")+tx(X(U),oy+16,"x₁","sm")+tx(ox-14,Y(U)+4,"x₂","sm");
  CF.forEach((c,i)=>{const g=seg(...c);if(g){s+=ln(X(g[0][0]),Y(g[0][1]),X(g[1][0]),Y(g[1][1]),"cons c"+i);const[a,b]=g[0][1]>=g[1][1]?g:[g[1],g[0]],e=[a[0]+(b[0]-a[0])*.25,a[1]+(b[1]-a[1])*.25];s+=tx(X(e[0])+7,Y(e[1])-7,name(c),"sm c"+i+"t","text-anchor=\"start\"")}});
  return svg(330,320,s+extra)};
 const act=p=>all.filter(c=>Math.abs(val(c,p)-c[2])<1e-9).map(name);
 const dot=(p,c,i)=>`<g data-i="${i}" class="vx ${c}"><circle cx="${X(p[0])}" cy="${Y(p[1])}" r="6"/></g>`;
 if(mode==="f"){let pick=-1;const run=ui(el,`<label>${_("profitto","прибыль")} 3x₁ + 2x₂ = c <input type="range" data-k="c" min="0" max="30" value="12"></label><span class="muted">${_("clicca un vertice","нажми на вершину")}</span>`,v=>{
  const c=v.c/2,g=seg(3,2,c),best=Math.max(...V.map(p=>val([3,2],p)));let s=g?ln(X(g[0][0]),Y(g[0][1]),X(g[1][0]),Y(g[1][1]),"obj"):"";
  V.forEach((p,i)=>{s+=dot(p,val([3,2],p)===best&&c>=best?"best":i===pick?"sel":"",i)+tx(X(p[0])+8,Y(p[1])-8,`(${p}) → ${val([3,2],p)}`,"sm","text-anchor=\"start\"")});
  const touch=V.some(p=>val([3,2],p)>=c-1e-9);
  return base(s)+`<p>${_("Retta tratteggiata = punti con profitto","Пунктир = точки с прибылью")} ${c}. ${touch?(c<best?_("Tocca ancora la regione: si può spostare più in alto.","Ещё касается области: можно сдвигать выше."):_(`Ultimo contatto nel vertice con profitto <b>${best}</b> — l'ottimo è in un vertice.`,`Последнее касание — в вершине с прибылью <b>${best}</b>: оптимум в вершине.`)):_(`Non tocca più la regione: nessun punto ammissibile ha profitto ${c}. Il massimo è ${best}.`,`Больше не касается области: прибыли ${c} не достичь. Максимум — ${best}.`)}</p>`
   +(pick>=0?`<p>(${V[pick]}): ${_("vincoli attivi","активные ограничения")}: <b>${act(V[pick]).join(", ")}</b> — ${act(V[pick]).length} ${_("in ℝ² → vertice","в ℝ² → вершина")}.</p>`:"")},ru);
  el.addEventListener("click",e=>{const t=e.target.closest("[data-i]");if(t){pick=+t.dataset.i;run()}});return}
 if(mode==="v"){const pts=[[3,1],[2,2],[3,3]];ui(el,`<label>${_("Punto","Точка")} <select data-k="p">${pts.map((p,i)=>`<option value="${i}">(${p})</option>`).join("")}</select></label>`,v=>{
  const p=pts[v.p],rows=all.map(c=>{const l=val(c,p),r=c[2],st=l>r+1e-9?_("violato ✗","нарушено ✗"):Math.abs(l-r)<1e-9?_("attivo (=)","активно (=)"):_("soddisfatto, non attivo","выполнено, не активно");return[name(c),`${l<0?-l:l} ${c[0]<0||c[1]<0?"≥":"≤"} ${r<0?-r:r}`,st]});
  const feas=ok(p),na=act(p).length,isV=feas&&na>=2;
  return base(pts.map((q,i)=>dot(q,i===+v.p?(isV?"best":"bad"):"",i)+tx(X(q[0])+8,Y(q[1])-8,`(${q})`,"sm","text-anchor=\"start\"")).join(""))+tbl([_("vincolo","ограничение"),_("in questo punto","в этой точке"),_("stato","статус")],rows,rows.map(r=>r[2].includes("✗")?"ba":r[2].includes("=")?"ok":""))
   +`<p>${!feas?_("Il punto non è ammissibile → <b>non è un vertice</b>.","Точка недопустима → <b>не вершина</b>."):isV?_(`Ammissibile e ${na} vincoli attivi indipendenti in ℝ² → <b>vertice</b>.`,`Допустима и ${na} активных независимых ограничения в ℝ² → <b>вершина</b>.`):_(`Ammissibile, ma solo ${na} vincolo attivo: sta in mezzo a un lato → <b>non è un vertice</b>.`,`Допустима, но активно только ${na} ограничение: середина стороны → <b>не вершина</b>.`)}</p>`},ru);return}
 const path=[[0,0],[3,0],[3,1]],cap=[_("Partenza: base {s₁, s₂, s₃}, x = (0, 0), obiettivo −3x₁ − 2x₂ = 0. I coefficienti −3 e −2 sono negativi → si può migliorare. Entra x₁; i vincoli permettono x₁ fino a 4, 9, 3 → minimo 3, esce s₃.","Старт: база {s₁, s₂, s₃}, x = (0, 0), цель −3x₁ − 2x₂ = 0. Коэффициенты −3 и −2 отрицательные → можно улучшить. Входит x₁; ограничения пускают x₁ до 4, 9, 3 → минимум 3, выходит s₃."),
  _("Vertice (3, 0), obiettivo −9. Il coefficiente di x₂ è ancora −2 < 0 → entra x₂; s₁ permette fino a 1, s₂ fino a 2 → esce s₁.","Вершина (3, 0), цель −9. Коэффициент при x₂ ещё −2 < 0 → входит x₂; s₁ пускает до 1, s₂ до 2 → выходит s₁."),
  _("Vertice (3, 1), obiettivo −11. Tutti i coefficienti (2 e 1) sono ≥ 0 → <b>ottimo</b>: max 3x₁ + 2x₂ = 11.","Вершина (3, 1), цель −11. Все коэффициенты (2 и 1) ≥ 0 → <b>оптимум</b>: max 3x₁ + 2x₂ = 11.")];
 steps(el,path.map((p,k)=>{let s="";for(let i=0;i<k;i++)s+=`<line class="path" x1="${X(path[i][0])}" y1="${Y(path[i][1])}" x2="${X(path[i+1][0])}" y2="${Y(path[i+1][1])}" marker-end="url(#vzA)"/>`;
  return{h:base(ARROW+s+V.map((q,i)=>dot(q,q[0]===p[0]&&q[1]===p[1]?"best":"",i)).join("")),c:cap[k]}}),ru)};

// ================= Sistemi Operativi
w.states=(el,ru)=>{const _=T(ru);const P={new:[50,50],ready:[180,50],running:[360,50],terminated:[480,50],waiting:[270,165]};
 const E={"new-ready":["M80,50 L140,50",_("ammesso","принят")],"ready-running":["M220,40 Q270,8 320,40","scheduler"],"running-ready":["M320,60 Q270,92 220,60",_("fine quanto","квант истёк")],"running-waiting":["M350,70 L295,145","I/O"],"waiting-ready":["M245,145 L190,70",_("I/O finito","I/O готов")],"running-terminated":["M400,50 L440,50","exit"]};
 const draw=(st,e)=>{let s=ARROW;for(const[k,[d,l]]of Object.entries(E)){s+=`<path class="ed ${k===e?"cur":""}" d="${d}" fill="none" marker-end="url(#vzA)"/>`;const m=d.match(/[\d.]+/g).map(Number),mx=(m[0]+m.at(-2))/2,my=(m[1]+m.at(-1))/2;s+=tx(mx+(k==="running-ready"?0:k.includes("waiting")?(k==="waiting-ready"?-30:30):0),my+(k==="ready-running"?-14:k==="running-ready"?24:-6),l,"sm")}
  for(const[k,[x,y]]of Object.entries(P))s+=rect(x-36,y-15,72,30,k===st?"st hi":"st",8)+tx(x,y+5,k,k===st?"in":"in2");return svg(530,190,s)};
 const S=[["new","",_("Il processo è appena stato creato (fork).","Процесс только что создан (fork).")],["ready","new-ready",_("Ammesso: entra nella coda dei pronti e aspetta il processore.","Принят: встаёт в очередь готовых и ждёт процессор.")],["running","ready-running",_("Lo scheduler lo sceglie: ora è in esecuzione.","Планировщик выбрал его: теперь выполняется.")],["waiting","running-waiting",_("Chiede di leggere dal disco: va in attesa, il processore passa a un altro.","Просит прочитать с диска: уходит в ожидание, процессор достаётся другому.")],
  ["ready","waiting-ready",_("I/O finito: torna <b>pronto</b>, non direttamente in esecuzione.","I/O завершён: снова <b>готов</b>, а не сразу выполняется.")],["running","ready-running",_("Di nuovo scelto dallo scheduler.","Снова выбран планировщиком.")],["ready","running-ready",_("Interrupt del timer: quanto finito, il processo torna in coda (preemption).","Прерывание таймера: квант кончился, процесс обратно в очередь (вытеснение).")],["running","ready-running",_("Tocca di nuovo a lui.","Снова его очередь.")],["terminated","running-terminated",_("Chiama exit(): terminato.","Вызывает exit(): завершён.")]];
 steps(el,S.map(([s,e,c])=>({h:draw(s,e),c})),ru)};

// time-unit simulation of CPU scheduling; returns timeline (process index or -1 per unit), queue snapshots, finish times
function sim(ps,alg,q){const n=ps.length,rem=ps.map(p=>p.b),fin=[],tl=[],qs=[];let Q=[],cur=-1,ql=0,done=0;
 for(let t=0;done<n&&t<500;t++){ps.forEach((p,i)=>{if(p.a===t)Q.push(i)});
  if(cur>=0){if(!rem[cur]){fin[cur]=t;done++;cur=-1}else if(alg==="rr"&&!ql){Q.push(cur);cur=-1}
   else if(alg==="srtf"&&Q.length){const b=Q.reduce((x,y)=>rem[y]<rem[x]?y:x);if(rem[b]<rem[cur]){Q.push(cur);cur=-1}}}
  if(done===n)break;
  if(cur<0&&Q.length){let k=0;if(alg==="sjf"||alg==="srtf")Q.forEach((x,i)=>{if(rem[x]<rem[Q[k]])k=i});cur=Q.splice(k,1)[0];ql=q}
  qs.push([...Q]);tl.push(cur);if(cur>=0){rem[cur]--;ql--}}
 return{tl,qs,fin,wait:ps.map((p,i)=>fin[i]-p.a-p.b)}}
w._sim=sim;
w.sched=(el,ru)=>{const _=T(ru);ui(el,`<label><select data-k="g"><option value="fcfs">FCFS</option><option value="sjf">SJF</option><option value="srtf">SRTF</option><option value="rr">Round Robin</option></select></label><label>${_("quanto","квант")} <input type="number" data-k="q" value="4" min="1" max="9" style="width:4em"></label><label>${_("arrivo burst","прибытие burst")} <input data-k="p" value="0 8; 1 4; 2 9; 3 5" size="20"></label>`,v=>{
 const ps=v.p.split(";").map(x=>x.trim()).filter(Boolean).map(x=>{const[a,b]=x.split(/\s+/).map(Number);return{a,b}});
 if(!ps.length||ps.length>6||ps.some(p=>!(p.a>=0)||!(p.b>=1)||p.b>20||p.a>30))throw Error(_("Scrivi «arrivo burst» separati da «;», al massimo 6 processi.","Пиши «прибытие burst» через «;», не больше 6 процессов."));
 const q=Math.max(1,+v.q||1),{tl,qs,wait}=sim(ps,v.g,q),N=tl.length,W=500,u=(W-20)/N,F=[];
 const gantt=t=>{let s="",st=0;for(let i=1;i<=N;i++)if(i===N||tl[i]!==tl[st]){const p=tl[st];s+=rect(10+st*u,10,(i-st)*u-1,34,(p<0?"idle":"p"+p)+(st>=t?" fut":""),3)+(p>=0&&st<t?tx(10+(st+(i-st)/2)*u,32,"P"+(p+1),"in"):"")+tx(10+st*u,60,st,"sm");st=i}
  return svg(W,90,s+tx(10+N*u,60,N,"sm")+(t<N?ln(10+t*u,4,10+t*u,50,"mk"):""))};
 for(let t=0;t<=N;t++){const run=tl[t];F.push({h:gantt(t)+(t<N?`<p>t = ${t}: ${_("in esecuzione","выполняется")} <b>${run>=0?"P"+(run+1):"—"}</b>; ${_("coda dei pronti","очередь готовых")}: ${qs[t].length?qs[t].map(i=>"P"+(i+1)).join(", "):"—"}</p>`:"")
  +(t===N?tbl([_("Processo","Процесс"),_("Arrivo","Прибытие"),"Burst",_("Fine","Конец"),_("Attesa","Ожидание")],ps.map((p,i)=>["P"+(i+1),p.a,p.b,wait[i]+p.a+p.b,wait[i]]))+`<p>${_("Attesa media","Среднее ожидание")} = (${wait.join(" + ")}) / ${ps.length} = <b>${r2(wait.reduce((a,b)=>a+b,0)/ps.length)}</b></p>`:""),c:""})}
 return F},ru)};

w.race=(el,ru)=>{const _=T(ru);const S=[
 [[],{x:5},_("Senza protezione. Due thread eseguono x = x + 1; all'inizio x = 5.","Без защиты. Два потока выполняют x = x + 1; в начале x = 5.")],
 [[["A",_("legge x → 5","читает x → 5")]],{x:5,a:5},""],[[["B",_("legge x → 5","читает x → 5")]],{x:5,a:5,b:5},_("B legge prima che A abbia scritto.","B читает до того, как A записал.")],
 [[["A",_("scrive x = 5 + 1 = 6","пишет x = 5 + 1 = 6")]],{x:6,a:5,b:5},""],[[["B",_("scrive x = 5 + 1 = 6","пишет x = 5 + 1 = 6")]],{x:6,a:5,b:5,bad:1},_("Due incrementi, ma x = 6: uno è andato perso — <b>race condition</b>.","Два прибавления, а x = 6: одно потерялось — <b>race condition</b>.")],
 [[],{x:5,m:1},_("Ora con un semaforo mutex = 1 attorno alla sezione critica.","Теперь с семафором mutex = 1 вокруг критической секции.")],
 [[["A","wait(mutex) → mutex = 0, "+_("entra","входит")]],{x:5,m:0},""],[[["A",_("legge x → 5","читает x → 5")]],{x:5,a:5,m:0},""],
 [[["B","wait(mutex) → mutex = −1, "+_("si addormenta","засыпает")]],{x:5,a:5,m:-1,bs:1},_("B non può entrare: dorme senza consumare CPU.","B не может войти: спит, не тратя процессор.")],
 [[["A",_("scrive x = 6","пишет x = 6")]],{x:6,a:5,m:-1,bs:1},""],[[["A","signal(mutex) → "+_("sveglia B","будит B")]],{x:6,a:5,m:0},""],
 [[["B",_("legge x → 6","читает x → 6")]],{x:6,b:6,m:0},_("B legge il valore già aggiornato.","B читает уже обновлённое значение.")],[[["B",_("scrive x = 7; signal(mutex)","пишет x = 7; signal(mutex)")]],{x:7,b:6,m:1,good:1},_("x = 7 ✓: la mutua esclusione impedisce l'interleaving dannoso.","x = 7 ✓: взаимное исключение не даёт вредного перемешивания.")]];
 const F=[];let log=[];S.forEach(([ops,st,c],i)=>{if(i===5)log=[];log=log.concat(ops);
  F.push({h:`<div class="vz-2"><div>${tbl([_("Thread A","Поток A"),_("Thread B","Поток B")],log.map((o,k)=>o[0]==="A"?[o[1],""]:["",o[1]]),log.map((_x,k)=>k===log.length-1?"hi":""))||""}</div><div>${cells([`x = ${st.x}`],[st.bad?"ba":st.good?"ok":"hi"])}${cells([`A: ${st.a??"—"}`,`B: ${st.b??"—"}${st.bs?" 💤":""}`])}${st.m!=null?cells([`mutex = ${st.m}`],["wa"]):""}</div></div>`,c})});
 steps(el,F,ru)};

w.bank=(el,ru)=>{const _=T(ru);const Al=[[0,1,0],[2,0,0],[3,0,2],[2,1,1],[0,0,2]],Mx=[[7,5,3],[3,2,2],[9,0,2],[2,2,2],[4,3,3]],Nd=Mx.map((m,i)=>m.map((x,j)=>x-Al[i][j])),Av=[3,3,2];
 let done=[],work=[...Av],msg="";const le=(a,b)=>a.every((x,i)=>x<=b[i]),v3=a=>`(${a.join(", ")})`;
 const draw=()=>{const fits=Nd.map((n,i)=>!done.includes(i)&&le(n,work));
  el.innerHTML=`<div class="vz-row"><button type="button" data-b="auto">${_("Prossimo automatico","Следующий автоматически")}</button><button type="button" data-b="reset">${_("Da capo","Сначала")}</button><span class="muted">${_("oppure clicca la riga di un processo","или нажми на строку процесса")}</span></div>`
   +`<p>Work = <b>${v3(work)}</b></p>`+tbl([_("Processo","Процесс"),"Allocation","Max","Need",""],Nd.map((n,i)=>[`<span data-i="${i}" class="clk">P${i}</span>`,v3(Al[i]),v3(Mx[i]),v3(n),done.includes(i)?"✓ "+(done.indexOf(i)+1):fits[i]?_("Need ≤ Work","Need ≤ Work"):""]),Nd.map((_x,i)=>done.includes(i)?"gr":fits[i]?"ok":""))
   +`<p>${msg||_("Verdi = processi che possono finire ora (Need ≤ Work). Se ne finisce uno, restituisce la sua Allocation: Work cresce.","Зелёные — процессы, которые могут завершиться сейчас (Need ≤ Work). Завершившись, процесс возвращает свою Allocation: Work растёт.")}</p>`
   +(done.length===5?`<p><b>${_("Tutti finiscono → stato SAFE","Все завершились → состояние SAFE")}</b>, ${_("sequenza","последовательность")} ${done.map(i=>"P"+i).join(", ")}. ${_("Altre sequenze possono andare bene lo stesso.","Другие последовательности тоже могут подойти.")}</p>`:"")};
 const fin=i=>{if(done.includes(i))return;if(!le(Nd[i],work)){msg=_(`P${i}: Need ${v3(Nd[i])} > Work ${v3(work)} — ora non può finire.`,`P${i}: Need ${v3(Nd[i])} > Work ${v3(work)} — сейчас завершиться не может.`);return}
  const w0=work;work=work.map((x,j)=>x+Al[i][j]);done.push(i);msg=_(`P${i} finisce e restituisce ${v3(Al[i])}: Work = ${v3(w0)} + ${v3(Al[i])} = ${v3(work)}.`,`P${i} завершается и возвращает ${v3(Al[i])}: Work = ${v3(w0)} + ${v3(Al[i])} = ${v3(work)}.`)};
 el.addEventListener("click",e=>{const b=e.target.closest("[data-b]"),r=e.target.closest("tr")?.querySelector("[data-i]");
  if(b?.dataset.b==="reset"){done=[];work=[...Av];msg=""}else if(b){const i=Nd.findIndex((n,i)=>!done.includes(i)&&le(n,work));if(i>=0)fin(i)}else if(r)fin(+r.dataset.i);else return;draw()});draw()};

w.paging=(el,ru)=>{const _=T(ru);const PT=[5,2,9,7,1,0,3,4,6,8,10,11,12,13,14,15];ui(el,`<label>${_("Indirizzo logico","Логический адрес")} 0x<input data-k="a" value="3A7F" size="6"></label><span class="muted">${_("pagina 4 KB = 2¹² → offset = ultime 3 cifre esadecimali","страница 4 KB = 2¹² → смещение = последние 3 шестнадцатеричные цифры")}</span>`,v=>{
 if(!/^[0-9a-f]{1,4}$/i.test(v.a))throw Error(_("Da 1 a 4 cifre esadecimali.","От 1 до 4 шестнадцатеричных цифр."));
 const h=v.a.toUpperCase().padStart(4,"0"),p=parseInt(h[0],16),d=h.slice(1),f=PT[p],fh=f.toString(16).toUpperCase();
 return `<div class="pg"><div><div class="muted">${_("logico","логический")}</div><span class="big2"><span class="nb">${h[0]}</span><span class="hb">${d}</span></span><div class="sm">p = ${p} · d = ${d}</div></div><div class="arr">→</div>`
  +`<div>${tbl([_("pagina","страница"),"frame"],PT.slice(0,8).map((x,i)=>[i,x]),PT.slice(0,8).map((_x,i)=>i===p?"hi":""))}${p>=8?`<p class="sm">${_("pagina","страница")} ${p} → frame ${f}</p>`:""}</div><div class="arr">→</div>`
  +`<div><div class="muted">${_("fisico","физический")}</div><span class="big2"><span class="nb">${fh}</span><span class="hb">${d}</span></span><div class="sm">f = ${f} · d = ${d}</div></div></div>`
  +`<p>${_(`La tabella dice che la pagina ${p} sta nel frame ${f}. Si sostituisce solo il numero di pagina; l'offset ${d} resta uguale → 0x${fh}${d}.`,`По таблице страница ${p} лежит в frame ${f}. Меняется только номер страницы; смещение ${d} остаётся тем же → 0x${fh}${d}.`)}</p>`},ru)};

// page replacement with fixed frame slots; returns grid of slot contents per step, fault flags and victims
function repl(seq,n,alg){const sl=Array(n).fill(null),load=Array(n).fill(0),used=Array(n).fill(0),G=[],fault=[],vic=[];
 seq.forEach((x,t)=>{let k=sl.indexOf(x);if(k>=0){used[k]=t;fault.push(0);vic.push(null)}else{fault.push(1);k=sl.indexOf(null);
   if(k<0){if(alg==="fifo")k=load.indexOf(Math.min(...load));else if(alg==="lru")k=used.indexOf(Math.min(...used));
    else{const nx=sl.map(p=>{const j=seq.indexOf(p,t+1);return j<0?Infinity:j});k=nx.indexOf(Math.max(...nx))}vic.push(sl[k])}else vic.push(null);
   sl[k]=x;load[k]=t;used[k]=t}G.push([...sl])});return{G,fault,vic}}
w._repl=repl;
w.repl=(el,ru)=>{const _=T(ru);ui(el,`<label>${_("Riferimenti","Обращения")} <input data-k="s" value="7 0 1 2 0 3 0 4 2 3 0 3 2" size="26"></label><label>frame <input type="number" data-k="n" value="3" min="1" max="6" style="width:4em"></label><label><select data-k="g"><option value="fifo">FIFO</option><option value="lru">LRU</option><option value="opt">OPT</option></select></label>`,v=>{
 const seq=nums(v.s,ru,20),n=Math.min(6,Math.max(1,+v.n||1)),{G,fault,vic}=repl(seq,n,v.g),cnt=a=>repl(seq,n,a).fault.reduce((x,y)=>x+y,0);
 let h=`<div class="tw"><table class="dt rp"><tr><th>${_("rif.","обр.")}</th>${seq.map((x,t)=>`<th>${x}</th>`).join("")}</tr>`;
 for(let k=0;k<n;k++)h+=`<tr><td>frame ${k+1}</td>${G.map((g,t)=>`<td class="${fault[t]&&g[k]===seq[t]?"ba":!fault[t]&&g[k]===seq[t]?"ok":""}">${g[k]??""}</td>`).join("")}</tr>`;
 h+=`<tr><td>fault</td>${fault.map((f,t)=>`<td>${f?"✗"+(vic[t]!=null?`<small> −${vic[t]}</small>`:""):""}</td>`).join("")}</tr></table></div>`;
 return h+legend([["ba",_("page fault: pagina caricata","page fault: страница загружена")],["ok",_("hit: era già in memoria","попадание: уже была в памяти")]])+`<p>${_("«−7» = pagina buttata fuori.","«−7» = выброшенная страница.")} Page fault: FIFO <b>${cnt("fifo")}</b> · LRU <b>${cnt("lru")}</b> · OPT <b>${cnt("opt")}</b> (${_("OPT è il minimo possibile","OPT — минимально возможное")}).</p>`},ru)};

function disk(h,R,alg,up,max=199){let o;
 if(alg==="fcfs")o=[...R];else if(alg==="sstf"){o=[];const L=[...R];let c=h;while(L.length){let k=0;L.forEach((x,i)=>{if(Math.abs(x-c)<Math.abs(L[k]-c))k=i});c=L.splice(k,1)[0];o.push(c)}}
 else{// first = requests in the direction of travel (nearest first), rest = the others
  const first=R.filter(x=>up?x>=h:x<=h).sort((a,b)=>up?a-b:b-a),rest=R.filter(x=>up?x<h:x>h),edge=up?max:0,other=up?0:max;
  const back=rest.slice().sort((a,b)=>up?b-a:a-b),wrap=rest.slice().sort((a,b)=>up?a-b:b-a);
  o=alg==="scan"?[...first,...(rest.length?[edge]:[]),...back]:alg==="look"?[...first,...back]:alg==="cscan"?[...first,...(rest.length?[edge,other]:[]),...wrap]:[...first,...wrap]}
 const pts=[h,...o];let tot=0;for(let i=1;i<pts.length;i++)tot+=Math.abs(pts[i]-pts[i-1]);return{pts,tot}}
w._disk=disk;
w.disk=(el,ru)=>{const _=T(ru);ui(el,`<label>${_("Testina","Головка")} <input type="number" data-k="h" value="53" min="0" max="199" style="width:5em"></label><label>${_("Richieste","Запросы")} <input data-k="r" value="98 183 37 122 14 124 65 67" size="24"></label><label><select data-k="g"><option value="fcfs">FCFS</option><option value="sstf">SSTF</option><option value="scan">SCAN</option><option value="cscan">C-SCAN</option><option value="look">LOOK</option><option value="clook">C-LOOK</option></select></label><label><select data-k="d"><option value="1">${_("verso 199","к 199")}</option><option value="0">${_("verso 0","к 0")}</option></select></label>`,v=>{
 const h=+v.h,R=nums(v.r,ru,12);if(!(h>=0&&h<=199)||R.some(x=>x<0||x>199||x%1))throw Error(_("Cilindri interi da 0 a 199.","Цилиндры — целые от 0 до 199."));
 const{pts,tot}=disk(h,R,v.g,v.d==="1"),W=500,X=c=>15+c/199*(W-30),Y=i=>20+i*22;let s=ln(X(0),10,X(199),10,"ax")+tx(X(0),8,"0","sm")+tx(X(199),8,"199","sm");
 for(let i=1;i<pts.length;i++){const jump=(v.g==="cscan"||v.g==="clook")&&Math.abs(pts[i]-pts[i-1])>0&&(v.d==="1"?pts[i]<pts[i-1]:pts[i]>pts[i-1]);s+=ln(X(pts[i-1]),Y(i-1),X(pts[i]),Y(i),jump?"dash":"pth")}
 pts.forEach((c,i)=>s+=`<circle class="${i?"dot":"dot0"}" cx="${X(c)}" cy="${Y(i)}" r="4"/>`+tx(X(c)+(c>170?-8:8),Y(i)+4,c,"sm",c>170?"text-anchor=\"end\"":"text-anchor=\"start\""));
 const all=["fcfs","sstf","scan","cscan","look","clook"].map(a=>`${a.toUpperCase().replace("CS","C-S").replace("CL","C-L")} ${disk(h,R,a,v.d==="1").tot}`).join(" · ");
 return svg(W,Y(pts.length-1)+16,s)+`<p>${_("Ordine","Порядок")}: ${pts.join(" → ")}. ${_("Percorso totale","Общий путь")} = <b>${tot}</b> ${_("cilindri","цилиндров")}${v.g==="cscan"||v.g==="clook"?_(" (incluso il ritorno, tratteggiato)"," (включая возврат, пунктир)"):""}.</p><p class="muted">${all}</p>`},ru)};
})();
