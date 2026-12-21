// Reti di Calcolatori — generated exercises (subnetting etc.) with computed answers and explanations.
(()=>{
const {r,int,pick,distinct,wrongs}=QUIZ.gen(8080),q=[];
const seen=new Set,add=(sec,lv,qi,qr,ok,wr,hi,hr,ei,er,oru)=>{if(seen.has(qi))return;seen.add(qi);q.push([sec,lv,qi,qr,[ok,...wr].map(String),hi,hr,ei,er,oru])}; // random draws can repeat
const times=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const num=(ok,c,min=0)=>wrongs(ok,[...c,ok+1,ok-1,ok*2,Math.floor(ok/2),ok+2].filter(x=>x>=min));
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ip2n=a=>((a[0]<<24)>>>0)+(a[1]<<16)+(a[2]<<8)+a[3],n2ip=n=>[n>>>24,(n>>>16)&255,(n>>>8)&255,n&255].join(".");
const maskN=p=>p===0?0:((0xFFFFFFFF<<(32-p))>>>0),maskS=p=>n2ip(maskN(p));
const bin8=x=>x.toString(2).padStart(8,"0");

function subnet(ip,p){const n=ip2n(ip),m=maskN(p),net=(n&m)>>>0,bc=(net|(~m>>>0))>>>0;return{net:n2ip(net),bc:n2ip(bc),first:n2ip(net+1),last:n2ip(bc-1),hosts:2**(32-p)-2,netN:net,bcN:bc}}
function steps(ip,p){const oct=Math.floor((p-1)/8),mv=(maskN(p)>>>(24-8*oct))&255,block=256-mv,v=ip[oct],start=Math.floor(v/block)*block;
 return{oct,mv,block,v,start,
  it:`1) Maschera /${p} = ${maskS(p)}. L'ottetto in cui la maschera non è 255 né 0 è il ${oct+1}° (vale ${mv}).\n2) Dimensione del blocco = 256 − ${mv} = ${block}: le sottoreti vanno di ${block} in ${block}.\n3) Multipli di ${block}: … ${start}, ${start+block} … Il valore ${v} cade nell'intervallo [${start}, ${start+block - 1}].`,
  ru:`1) Маска /${p} = ${maskS(p)}. Октет, где маска не 255 и не 0 — это ${oct+1}-й (значение ${mv}).\n2) Шаг подсетей (размер блока) = 256 − ${mv} = ${block}: сети идут через каждые ${block}.\n3) Кратные ${block}: … ${start}, ${start+block} … Число ${v} попадает в блок от ${start} до ${start+block - 1}.`}}
const rndIP=p=>{const first=p>=24?pick([192,192,10,172]):p>=16?pick([172,10,130,150]):pick([10,20,50]);return[first,first===172?int(16,31):first===192?168:int(0,255),int(0,255),int(1,254)]};
// network address / broadcast / host range / host count
times(70,t=>{const p=t<25?pick([25,26,27,28,29,30]):t<50?pick([24,25,26,27,28,29,30,22,23]):pick([17,18,19,20,21,22,23]),ip=rndIP(p),S=subnet(ip,p),st=steps(ip,p),kind=t%4;
 const ipS=ip.join(".");if(S.netN===ip2n(ip)||S.bcN===ip2n(ip))return;
 const nb=n2ip(S.netN+st.block*2**(8*(3-st.oct))),wrongNet=n2ip((S.netN-st.block*2**(8*(3-st.oct)))>>>0);
 const fin=`Rete ${S.net}; broadcast ${S.bc}; host ${S.first} – ${S.last} (${S.hosts}).`,finR=`Сеть ${S.net}; broadcast ${S.bc}; хосты ${S.first} – ${S.last} (${S.hosts}).`;
 if(kind===0)add(5,t<25?2:3,`Indirizzo di rete di ${ipS}/${p}?`,`Адрес сети для ${ipS}/${p}?`,S.net,wrongs(S.net,[S.bc,S.first,ipS.replace(/\.\d+$/,".0"),nb,wrongNet]),
  `Multiplo del blocco ≤ valore.`,`Кратное блока ≤ значения.`,`${st.it}\n${fin}`,`${st.ru}\n${finR}`);
 else if(kind===1)add(5,t<25?2:3,`Indirizzo di broadcast della rete di ${ipS}/${p}?`,`Broadcast-адрес сети ${ipS}/${p}?`,S.bc,wrongs(S.bc,[S.net,S.last,nb,ipS.replace(/\.\d+$/,".255"),n2ip(S.bcN+1)]),
  `Rete successiva − 1.`,`Следующая сеть − 1.`,`${st.it}\nRete successiva ${nb} → broadcast = ${nb} − 1 = ${S.bc}.\n${fin}`,`${st.ru}\nСледующая сеть ${nb} → broadcast = ${nb} − 1 = ${S.bc}.\n${finR}`);
 else if(kind===2)add(5,3,`Ultimo indirizzo assegnabile a un host nella rete di ${ipS}/${p}?`,`Последний адрес для хоста в сети ${ipS}/${p}?`,S.last,wrongs(S.last,[S.bc,S.first,S.net,n2ip(S.bcN-2)]),
  `Broadcast − 1.`,`Broadcast − 1.`,`${st.it}\n${fin} L'ultimo host è il broadcast − 1.`,`${st.ru}\n${finR} Последний хост — broadcast − 1.`);
 else add(5,2,`L'host ${ipS}/${p} e l'host ${n2ip(S.netN+int(1,S.hosts))} sono nella stessa rete?`,`Хост ${ipS}/${p} и хост ${n2ip(S.netN+int(1,S.hosts))} в одной сети?`,"Sì",["No","Solo con un router","Dipende dal MAC"],
  `Calcola la rete del primo.`,`Посчитай сеть первого.`,`${st.it}\n${fin} Il secondo indirizzo è nell'intervallo → stessa rete.`,`${st.ru}\n${finR} Второй адрес в диапазоне → одна сеть.`,["Да","Нет","Только через router","Зависит от MAC"])});
times(12,()=>{const p=pick([25,26,27,28,29]),ip=rndIP(p),S=subnet(ip,p),blk=2**(32-p),other=n2ip(S.bcN+int(1,blk-2));
 add(5,3,`L'host ${ip.join(".")}/${p} e l'host ${other}/${p} sono nella stessa rete?`,`Хост ${ip.join(".")}/${p} и хост ${other}/${p} в одной сети?`,"No",["Sì","Sì, se hanno lo stesso gateway","Dipende dal MAC"],
  `Calcola il broadcast della prima rete.`,`Посчитай broadcast первой сети.`,`Rete di ${ip.join(".")}/${p}: ${S.net} – ${S.bc}. ${other} è oltre il broadcast → appartiene alla rete successiva: serve un router.`,`Сеть ${ip.join(".")}/${p}: ${S.net} – ${S.bc}. ${other} за broadcast → это следующая сеть: нужен router.`,["Нет","Да","Да, если общий шлюз","Зависит от MAC"])});
// prefix ↔ mask, hosts per prefix
[8,16,20,22,23,24,25,26,27,28,29,30].forEach(p=>{const ok=maskS(p);add(5,1,`Quale maschera corrisponde a /${p}?`,`Какая маска соответствует /${p}?`,ok,wrongs(ok,[maskS(p-1),maskS(p+1),maskS(p-8>0?p-8:p+2),maskS(Math.min(30,p+3))]),
 `${p} bit a 1.`,`${p} единиц.`,
 `Un indirizzo IPv4 ha 32 bit (4 ottetti da 8). /${p} significa ${p} bit a 1 seguiti da ${32-p} bit a 0.\nConvertendo ciascun ottetto in decimale (es. 11111111 = 255, 11000000 = 192) otteniamo ${ok}.`,
 `В IPv4 всего 32 бита (4 октета по 8). /${p} означает ${p} единиц подряд и ${32-p} нулей в конце.\nПереводя каждый байт в десятичное число (11111111 = 255, 10000000 = 128 и т.д.), получаем ${ok}.`)});
[22,23,24,25,26,27,28,29,30,20].forEach(p=>{const h=32-p,ok=2**h-2;add(5,1,`Quanti host utilizzabili ha una rete /${p}?`,`Сколько хостов в сети /${p}?`,ok,num(ok,[2**h,2**h-1,2**(h-1)-2],1),
 `2ʰ − 2.`,`2ʰ − 2.`,
 `1) Bit dedicati agli host: h = 32 − ${p} = ${h}.\n2) Indirizzi totali nella rete: 2^${h} = ${2**h}.\n3) Si tolgono sempre 2 indirizzi (il primo = indirizzo di rete, l'ultimo = broadcast): ${2**h} − 2 = ${ok} host utilizzabili.`,
 `1) Битов под хосты: h = 32 − ${p} = ${h}.\n2) Всего адресов в подсети: 2^${h} = ${2**h}.\n3) Всегда вычитаем 2 служебных адреса (первый — адрес сети, последний — broadcast): ${2**h} − 2 = ${ok} хостов.`)});
times(14,()=>{const N=pick([2,5,10,12,20,28,30,40,50,60,100,120,200,250,300,500,1000]);let h=2;while(2**h-2<N)h++;const p=32-h;
 add(5,2,`Prefisso più lungo (subnet più piccola) che contiene ${N} host?`,`Самый длинный префикс (самая маленькая подсеть) на ${N} хостов?`,`/${p}`,wrongs(`/${p}`,[`/${p+1}`,`/${p-1}`,`/${32-Math.ceil(Math.log2(N))}`,`/${p-2}`]),
  `Il più piccolo h con 2ʰ − 2 ≥ N.`,`Наименьшее h с 2ʰ − 2 ≥ N.`,`h = ${h-1}: 2^${h-1} − 2 = ${2**(h-1)-2} < ${N}. h = ${h}: 2^${h} − 2 = ${2**h-2} ≥ ${N} ✓. Prefisso = 32 − ${h} = /${p}.`,`h = ${h-1}: 2^${h-1} − 2 = ${2**(h-1)-2} < ${N}. h = ${h}: 2^${h} − 2 = ${2**h-2} ≥ ${N} ✓. Префикс = 32 − ${h} = /${p}.`)});
times(10,()=>{const base=pick([8,16,24]),K=pick([2,3,4,5,6,8,10,16]);let n=0;while(2**n<K)n++;const p=base+n;
 add(5,2,`Si divide una rete /${base} in almeno ${K} sottoreti uguali. Nuovo prefisso?`,`Сеть /${base} делят минимум на ${K} равных подсетей. Новый префикс?`,`/${p}`,wrongs(`/${p}`,[`/${p+1}`,`/${p-1}`,`/${base+K}`,`/${base}`]),
  `Il più piccolo n con 2ⁿ ≥ K.`,`Наименьшее n с 2ⁿ ≥ K.`,`2^${n} = ${2**n} ≥ ${K}${n>0?` (2^${n-1} = ${2**(n-1)} non basta)`:""} → si prendono ${n} bit: /${base} + ${n} = /${p}.`,`2^${n} = ${2**n} ≥ ${K}${n>0?` (2^${n-1} = ${2**(n-1)} мало)`:""} → берём ${n} бит: /${base} + ${n} = /${p}.`)});
times(8,()=>{const base=24,p=pick([25,26,27,28]),ok=2**(p-base);
 add(5,2,`Quante sottoreti /${p} si ottengono da una /${base}?`,`Сколько подсетей /${p} получится из /${base}?`,ok,num(ok,[p-base,2**(p-base)-2,256/ok-2].filter(x=>x>0),1),
  `2^(bit presi).`,`2^(занятых бит).`,`Bit presi in prestito: ${p} − ${base} = ${p-base} → 2^${p-base} = ${ok} sottoreti, ciascuna di ${2**(32-p)} indirizzi.`,`Занято бит: ${p} − ${base} = ${p-base} → 2^${p-base} = ${ok} подсетей по ${2**(32-p)} адресов.`)});
// VLSM: start of the second subnet
times(6,()=>{const needs=sh([pick([100,120,60]),pick([50,30,28]),pick([25,12,10])]).sort((a,b)=>b-a);let cur=0;const rows=[];for(const N of needs){let h=2;while(2**h-2<N)h++;rows.push({N,p:32-h,start:cur,size:2**h});cur+=2**h}
 const k=int(1,2),ok=`192.168.1.${rows[k].start}`;
 add(5,3,`VLSM su 192.168.1.0/24 per sottoreti da ${needs.join(", ")} host (in ordine decrescente). Indirizzo di rete della sottorete per ${needs[k]} host?`,`VLSM на 192.168.1.0/24 для подсетей на ${needs.join(", ")} хостов (по убыванию). Адрес сети подсети на ${needs[k]} хостов?`,ok,
  wrongs(ok,[`192.168.1.${rows[k].start+1}`,`192.168.1.${rows[k-1].start+rows[k-1].size-1}`,`192.168.1.${rows[k].start+rows[k].size}`,`192.168.1.${needs.slice(0,k).reduce((a,b)=>a+b,0)}`]),
  `Blocchi consecutivi dal più grande.`,`Блоки подряд от большего.`,
  rows.map(x=>`${x.N} host → /${x.p} (${x.size} indirizzi): .${x.start} – .${x.start+x.size-1}`).join("\n")+`\nLa sottorete per ${needs[k]} host inizia a ${ok}.`,
  rows.map(x=>`${x.N} хостов → /${x.p} (${x.size} адресов): .${x.start} – .${x.start+x.size-1}`).join("\n")+`\nПодсеть на ${needs[k]} хостов начинается с ${ok}.`)});
// summarization
times(10,()=>{const n=pick([2,4,8,16]),start=int(0,15)*n,b=pick([0,1,10,16]),nets=Array.from({length:n},(_,i)=>`192.168.${start+i}.0/24`),k=Math.log2(n),p=24-k;
 add(5,3,`Rotta riassuntiva (summary) per ${nets[0]} … ${nets[n-1]} (${n} reti consecutive)?`,`Суммарный маршрут для ${nets[0]} … ${nets[n-1]} (${n} сетей подряд)?`,`192.168.${start}.0/${p}`,
  wrongs(`192.168.${start}.0/${p}`,[`192.168.${start}.0/${p+1}`,`192.168.${start}.0/${p-1}`,`192.168.0.0/16`,`192.168.${start}.0/24`]),
  `Bit comuni nel terzo ottetto.`,`Общие биты в третьем октете.`,
  `Terzo ottetto da ${start} (${bin8(start)}) a ${start+n-1} (${bin8(start+n-1)}). Cambiano gli ultimi ${k} bit, i primi ${8-k} sono uguali → 16 + ${8-k} = /${p}.`,
  `Третий октет от ${start} (${bin8(start)}) до ${start+n-1} (${bin8(start+n-1)}). Меняются последние ${k} бит, первые ${8-k} одинаковы → 16 + ${8-k} = /${p}.`)});
// classes & private
times(16,()=>{const f=pick([int(1,126),int(128,191),int(192,223),int(224,239)]),c=f<=126?"A":f<=191?"B":f<=223?"C":"D",ip=`${f}.${int(0,255)}.${int(0,255)}.${int(1,254)}`;
 const def={A:"/8",B:"/16",C:"/24",D:"nessuna (multicast)"}[c];
 add(5,1,`Classe dell'indirizzo ${ip}?`,`Класс адреса ${ip}?`,`Classe ${c}`,["A","B","C","D","E"].filter(x=>x!==c).slice(0,3).map(x=>`Classe ${x}`),
  `Guarda il primo numero.`,`Смотри на первое число.`,`Primo ottetto ${f}: A 1–126, B 128–191, C 192–223, D 224–239 → classe ${c} (maschera di default ${def}).`,`Первый октет ${f}: A 1–126, B 128–191, C 192–223, D 224–239 → класс ${c} (маска по умолчанию ${def}).`,
  [`Класс ${c}`,...["A","B","C","D","E"].filter(x=>x!==c).slice(0,3).map(x=>`Класс ${x}`)])});
const PRIV=[["10.4.20.1",1],["172.16.5.4",1],["172.31.200.9",1],["192.168.0.15",1],["172.32.1.1",0],["192.169.1.1",0],["11.0.0.1",0],["172.15.255.1",0],["10.255.255.254",1],["192.167.10.10",0],["172.20.10.10",1],["8.8.8.8",0],["193.168.1.1",0],["169.254.1.1",0]];
PRIV.forEach(([a,isP])=>add(5,isP?1:2,`${a} è un indirizzo privato?`,`${a} — частный адрес?`,isP?"Sì":"No",isP?["No","Solo in classe C","Solo con NAT"]:["Sì","Solo in classe A","Solo con NAT"],
 `10/8, 172.16–172.31, 192.168/16.`,`10/8, 172.16–172.31, 192.168/16.`,
 `Privati: 10.0.0.0–10.255.255.255, 172.16.0.0–172.31.255.255, 192.168.0.0–192.168.255.255. ${a} ${isP?"è dentro uno di questi intervalli.":"è fuori (attenzione ai bordi come 172.32 o 192.169)."}`,
 `Частные: 10.0.0.0–10.255.255.255, 172.16.0.0–172.31.255.255, 192.168.0.0–192.168.255.255. ${a} ${isP?"входит в один из них.":"вне диапазонов (внимание к границам вроде 172.32 или 192.169)."}`,
 isP?["Да","Нет","Только в классе C","Только с NAT"]:["Нет","Да","Только в классе A","Только с NAT"]));
// decimal ↔ binary
times(14,t=>{const v=int(1,255),b=bin8(v),toBin=t%2===0;const parts=[128,64,32,16,8,4,2,1].filter((w,i)=>b[i]==="1");
 if(toBin)add(5,1,`Ottetto ${v} in binario?`,`Октет ${v} в двоичном виде?`,b,wrongs(b,[bin8(v^1),bin8(v^128),bin8((v<<1)&255),[...b].reverse().join(""),bin8(v^16)]),
  `Pesi 128 64 32 16 8 4 2 1.`,`Веса 128 64 32 16 8 4 2 1.`,
  `Usiamo i pesi degli 8 bit (128, 64, 32, 16, 8, 4, 2, 1): scomponiamo ${v} = ${parts.join(" + ")}.\nMettiamo 1 sotto i pesi usati e 0 altrove → ${b}.`,
  `Берём веса 8 битов (128, 64, 32, 16, 8, 4, 2, 1) и раскладываем ${v} = ${parts.join(" + ")}.\nГде вес вошёл в сумму — ставим 1, где нет — 0 → ${b}.`);
 else add(5,1,`${b} in decimale?`,`${b} в десятичном?`,v,num(v,[v^1,v^128,parseInt([...b].reverse().join(""),2)].filter(x=>x!==v),0),
  `Somma i pesi dove c'è 1.`,`Сложи веса, где стоит 1.`,
  `I pesi delle 8 posizioni da sinistra sono 128, 64, 32, 16, 8, 4, 2, 1.\nSommiamo solo quelli dove compare 1: ${parts.join(" + ")} = ${v}.`,
  `Веса 8 позиций слева направо: 128, 64, 32, 16, 8, 4, 2, 1.\nСкладываем только те позиции, где стоит 1: ${parts.join(" + ")} = ${v}.`)});

// ports
const PORTS=[[20,"FTP (dati)","trasferimento file (canale dati)","передача файлов (канал данных)"],[21,"FTP","trasferimento file (comandi)","передача файлов (управление)"],[22,"SSH","terminale remoto cifrato","защищённый удалённый доступ"],[23,"Telnet","terminale remoto in chiaro (non sicuro)","удалённый доступ без шифрования"],[25,"SMTP","invio email","отправка почты"],[53,"DNS","traduce nomi di dominio in IP","перевод доменных имён в IP"],[67,"DHCP","assegna IP automaticamente","автоматическая выдача IP"],[69,"TFTP","trasferimento file leggero su UDP","простая передача файлов по UDP"],[80,"HTTP","web in chiaro","веб без шифрования"],[110,"POP3","scarica email dal server","скачивание почты с сервера"],[143,"IMAP","legge email lasciandole sul server","чтение почты с хранением на сервере"],[161,"SNMP","monitoraggio dispositivi di rete","мониторинг сетевых устройств"],[443,"HTTPS","web cifrato (TLS)","защищённый веб (TLS)"]];
PORTS.forEach(([p,n,di,dr])=>{add(7,1,`Quale servizio usa la porta ${p}?`,`Какой сервис использует порт ${p}?`,n,sh(PORTS.filter(x=>x[1]!==n&&!x[1].startsWith(n.split(" ")[0])).map(x=>x[1])).slice(0,3),`Tabella delle porte note.`,`Таблица известных портов.`,`La porta ${p} è riservata a ${n} (${di}).`,`Порт ${p} закреплён за ${n} (${dr}).`);
 if(!n.includes("dati"))add(7,2,`Porta standard di ${n}?`,`Стандартный порт ${n}?`,p,sh(PORTS.filter(x=>x[0]!==p).map(x=>x[0])).slice(0,3),`Ricorda la tabella.`,`Вспомни таблицу.`,`${n} (${di}) usa per standard la porta ${p}.`,`${n} (${dr}) стандартно работает на порту ${p}.`)});
const TRANS=[["HTTP","TCP"],["FTP","TCP"],["SMTP","TCP"],["SSH","TCP"],["Telnet","TCP"],["HTTPS","TCP"],["DNS (query)","UDP"],["DHCP","UDP"],["TFTP","UDP"],["SNMP","UDP"],["VoIP","UDP"]];
TRANS.forEach(([s,t])=>add(7,1,`${s} usa di solito TCP o UDP?`,`${s} обычно использует TCP или UDP?`,t,[t==="TCP"?"UDP":"TCP","ICMP","ARP"],`Serve affidabilità o velocità?`,`Нужна надёжность или скорость?`,
 t==="TCP"?`${s} non può perdere dati (pagine, file, email, comandi) → TCP, affidabile e ordinato.`:`${s} fa scambi brevi o in tempo reale, dove conta la velocità → UDP, senza connessione.`,
 t==="TCP"?`${s} не может терять данные (страницы, файлы, письма, команды) → TCP, надёжный и упорядоченный.`:`${s} — короткие обмены или реальное время, важна скорость → UDP, без соединения.`));
// OSI layer of things
const LAY=[["HTTP",7],["FTP",7],["DNS",7],["SMTP",7],["JPEG",6],["ASCII",6],["TCP",4],["UDP",4],["IP",3],["router",3],["switch",2],["Ethernet (MAC)",2],["hub",1],["cavo UTP",1],["segmento",4],["pacchetto",3],["frame",2],["bit",1]];
const LN={1:"1 – Fisico",2:"2 – Collegamento dati",3:"3 – Rete",4:"4 – Trasporto",5:"5 – Sessione",6:"6 – Presentazione",7:"7 – Applicazione"};
const LNR={1:"1 – Физический",2:"2 – Канальный",3:"3 – Сетевой",4:"4 – Транспортный",5:"5 – Сеансовый",6:"6 – Представления",7:"7 – Прикладной"};
const LWHY={
 1:["trasporta segnali elettrici/ottici e singoli bit su cavo o radio","передаёт сигналы и отдельные биты по кабелю или радио"],
 2:["gestisce frame e indirizzi MAC nella rete locale (switch, Ethernet)","работает с кадрами (frame) и MAC-адресами в локальной сети (switch, Ethernet)"],
 3:["gestisce indirizzi IP e instradamento dei pacchetti tra reti diverse (router)","отвечает за IP-адреса и маршрутизацию пакетов между сетями (router)"],
 4:["consegna i segmenti tra processi (porte TCP/UDP, affidabilità)","доставляет сегменты между программами (порты TCP/UDP, надёжность)"],
 5:["apre e gestisce le sessioni di dialogo","открывает и поддерживает сеансы связи"],
 6:["codifica, comprime o cifra i dati (JPEG, ASCII)","кодирует, сжимает и шифрует данные (JPEG, ASCII)"],
 7:["protocolli usati direttamente dalle applicazioni dell'utente (HTTP, DNS, SMTP, FTP)","протоколы пользовательских приложений (HTTP, DNS, SMTP, FTP)"]};
LAY.forEach(([x,l])=>{const others=sh([1,2,3,4,5,6,7].filter(v=>v!==l)).slice(0,3);add(2,1,`A quale livello OSI appartiene: ${x}?`,`К какому уровню OSI относится: ${x}?`,LN[l],others.map(v=>LN[v]),`Dal basso: fisico, data link, rete, trasporto, sessione, presentazione, applicazione.`,`Снизу: физический, канальный, сетевой, транспортный, сеансовый, представления, прикладной.`,
 `${x} sta al livello ${LN[l]}: questo livello ${LWHY[l][0]}.`,`${x} относится к уровню ${LNR[l]}: он ${LWHY[l][1]}.`,[LNR[l],...others.map(v=>LNR[v])])});
// administrative distance
const AD=[["connessa",0],["statica",1],["EIGRP",90],["OSPF",110],["RIP",120]];
times(10,()=>{const set=sh(AD).slice(0,int(2,3)),best=set.slice().sort((a,b)=>a[1]-b[1])[0],ok=best[0];
 add(6,2,`La stessa rete è appresa da: ${set.map(x=>x[0]).join(", ")}. Quale fonte usa il router?`,`Одна и та же сеть получена от: ${set.map(x=>x[0]).join(", ")}. Какой источник выберет router?`,ok,
  wrongs(ok,[...set.map(x=>x[0]),...AD.map(x=>x[0])]).slice(0,3),`Distanza amministrativa più bassa.`,`Наименьшее административное расстояние.`,
  `Distanze: ${set.map(x=>`${x[0]} ${x[1]}`).join(", ")}. Vince la più bassa: ${ok}.`,`Расстояния: ${set.map(x=>`${x[0]} ${x[1]}`).join(", ")}. Побеждает меньшее: ${ok}.`)});
// collision / broadcast domains
times(12,t=>{const sw=int(0,2),hb=int(0,2),ports=pick([4,8,12,24]),rIf=pick([1,2,3]),hubPorts=pick([4,8]);if(sw+hb===0)return;
 const coll=sw*ports+hb,bc=rIf,ask=t%2;
 add(4,3,`Un router con ${rIf} interfacce LAN; dietro ci sono ${sw} switch da ${ports} porte (ogni porta usata) e ${hb} hub da ${hubPorts} porte, collegati al router. ${ask?"Domini di broadcast":"Domini di collisione"} in totale (contando 1 per ogni hub e per ogni porta di switch)?`,
  `Router с ${rIf} LAN-интерфейсами; за ним ${sw} switch по ${ports} портов (все порты заняты) и ${hb} hub по ${hubPorts} портов, подключённые к router. Сколько всего ${ask?"доменов broadcast":"доменов коллизий"} (1 на каждый hub и на каждый порт switch)?`,ask?bc:coll,
  num(ask?bc:coll,ask?[coll,sw+hb,1]:[bc,sw+hb,sw*ports+hb*hubPorts],1),ask?`Il router separa i broadcast.`:`Lo switch separa le collisioni per porta; l'hub no.`,ask?`Broadcast разделяет router.`:`Switch разделяет коллизии по портам; hub — нет.`,
  ask?`Ogni interfaccia del router è un dominio di broadcast: ${rIf}. Switch e hub non separano i broadcast.`:`Ogni porta di switch = un dominio: ${sw}·${ports} = ${sw*ports}. Ogni hub = un solo dominio per tutte le sue porte: ${hb}. Totale ${coll}.`,
  ask?`Каждый интерфейс router'а — домен broadcast: ${rIf}. Switch и hub broadcast не разделяют.`:`Каждый порт switch — домен: ${sw}·${ports} = ${sw*ports}. Каждый hub — один домен на все порты: ${hb}. Итого ${coll}.`)});
// mesh links & data volume
[4,5,6,8,10,12].forEach(n=>add(1,2,`Rete a maglia completa con ${n} nodi: quanti collegamenti?`,`Полносвязная сетка из ${n} узлов: сколько соединений?`,n*(n-1)/2,num(n*(n-1)/2,[n*(n-1),n,n*n],1),
 `n(n − 1)/2.`,`n(n − 1)/2.`,`Ogni nodo si collega agli altri ${n-1}: ${n}·${n-1} = ${n*(n-1)}, ma ogni collegamento è contato due volte → ${n*(n-1)/2}.`,`Каждый узел соединён с ${n-1} другими: ${n}·${n-1} = ${n*(n-1)}, но каждое соединение посчитано дважды → ${n*(n-1)/2}.`));
times(8,()=>{const sp=pick([10,100,1000]),ms=pick([1,2,5,10]),bits=sp*1e6*ms/1000,ok=bits>=1e6?`${bits/1e6} Mbit`:`${bits/1e3} Kbit`;
 add(1,1,`Rete a ${sp} Mbit/s, un disturbo dura ${ms} ms. Quanti bit vengono danneggiati?`,`Сеть ${sp} Мбит/с, помеха длится ${ms} мс. Сколько бит повреждено?`,ok,
  wrongs(ok,[`${bits/1e3*1000} Kbit`,`${bits/1e4} Kbit`,`${bits*8/1e3} Kbit`,`${sp*ms} bit`,`${bits/1e3} Mbit`]),`Volume = velocità × tempo.`,`Объём = скорость × время.`,
  `${sp}·10⁶ bit/s × ${ms}·10⁻³ s = ${bits} bit = ${ok}.`,`${sp}·10⁶ бит/с × ${ms}·10⁻³ с = ${bits} бит = ${ok}.`)});

// ---- Targeted exam enhancements (§3, §6, §8, §9 + Sicurezza di rete)
const retiExtra=[
 [3,1,"Quale cavo di rete è immune alle interferenze elettromagnetiche (EMI) e raggiunge le distanze più lunghe?","Какой сетевой кабель нечувствителен к электромагнитным помехам и работает на самых больших расстояниях?",
  ["Fibra ottica (soprattutto monomodale)","Doppino UTP Cat5e","Cavo coassiale","Doppino STP"],
  "Trasporta impulsi di luce, non corrente elettrica.","Передаёт свет, а не электрический ток.",
  "La fibra ottica usa la luce (nessuna interferenza EMI). Quella monomodale copre decine di chilometri con bassissima attenuazione.",
  "Оптоволокно передаёт свет (нет EMI-помех). Одномодовое волокно работает на десятки километров с минимальным затуханием.",
  ["Оптоволокно (особенно одномодовое)","Витая пара UTP Cat5e","Коаксиальный кабель","Витая пара STP"]],
 [6,2,"Che cosa differenzia un protocollo di routing distance-vector (RIP) da uno link-state (OSPF)?","Чем distance-vector протокол маршрутизации (RIP) отличается от link-state (OSPF)?",
  ["RIP usa il numero di hop (max 15) e invia tabelle ai vicini; OSPF conosce la topologia e usa Dijkstra","RIP usa Dijkstra; OSPF conta gli hop","OSPF funziona solo su Wi-Fi","RIP è un protocollo di trasporto"],
  "Voci di corridoio (Bellman-Ford) vs mappa completa (Dijkstra).","«Слухи» от соседей (Bellman-Ford) против полной карты (Dijkstra).",
  "RIP scambia le proprie tabelle con i vicini (metrica: hop count, limite 15). OSPF diffonde gli stati dei link (LSA) e ogni router calcola l'albero dei cammini minimi con Dijkstra.",
  "RIP обменивается таблицами с соседями (метрика — число хопов, макс. 15). OSPF рассылает состояние каналов (LSA), и каждый роутер строит кратчайшие пути по Dijkstra.",
  ["RIP считает хопы (макс. 15) и шлёт таблицы соседям; OSPF знает топологию и использует Dijkstra","RIP использует Dijkstra; OSPF считает хопы","OSPF работает только по Wi-Fi","RIP — транспортный протокол"]],
 [8,1,"In Cisco IOS, quale comando mostra lo stato sintetico (IP e up/down) di tutte le interfacce del router?","В Cisco IOS какая команда показывает краткий статус (IP и up/down) всех интерфейсов роутера?",
  ["show ip interface brief","ping brief","configure terminal","enable secret"],
  "Comando di ispezione rapido.","Быстрая команда диагностики.",
  "`show ip interface brief` elenca in una tabella compatta ogni interfaccia, l'indirizzo IP assegnato e lo stato fisico/protocollo (up/up o down).",
  "`show ip interface brief` выводит таблицу всех интерфейсов, их IP и статус (up/up или down)."],
 [8,2,"In Cisco IOS, che cosa imposta il comando `ip route 0.0.0.0 0.0.0.0 192.168.1.1`?","В Cisco IOS что задаёт команда `ip route 0.0.0.0 0.0.0.0 192.168.1.1`?",
  ["Una rotta di default (default route) verso il next-hop 192.168.1.1","Un indirizzo IP sulla loopback","Un server DHCP","La disattivazione di tutte le porte"],
  "0.0.0.0/0 fa match con qualsiasi destinazione non più specifica.","0.0.0.0/0 совпадает с любым адресом назначения.",
  "La rotta 0.0.0.0/0 cattura tutto il traffico per cui non esiste una rotta più specifica nella tabella di routing e lo inoltra a 192.168.1.1.",
  "Маршрут по умолчанию 0.0.0.0/0 пересылает весь трафик, для которого нет более точного маршрута, на 192.168.1.1.",
  ["Маршрут по умолчанию (default route) на 192.168.1.1","IP-адрес loopback","DHCP-сервер","Отключение всех портов"]],
 [9,2,"Aprire `https://esempio.it` per la prima volta: quale è l'ordine tipico dei protocolli?","Открытие `https://esempio.it` впервые: каков типичный порядок протоколов?",
  ["DNS → TCP (3-way handshake) → TLS handshake → HTTP GET","HTTP GET → DNS → TCP → TLS","TCP → DNS → ICMP → TLS","ARP → FTP → DNS → HTTP"],
  "Prima l'IP, poi la connessione, poi la cifratura, poi la pagina.","Сначала IP, затем соединение, шифрование и сама страница.",
  "1) DNS traduce il nome in IP (con ARP se serve raggiungere il gateway); 2) TCP apre la connessione sulla porta 443; 3) TLS autentica il server e negozia le chiavi; 4) parte la richiesta HTTP cifrata.",
  "1) DNS переводит домен в IP; 2) TCP открывает соединение на порт 443; 3) TLS аутентифицирует сервер и согласует ключи; 4) идёт зашифрованный HTTP-запрос."],
 [7,2,"Nel protocollo TLS/HTTPS, perché si usa sia la crittografia asimmetrica sia quella simmetrica?","В протоколе TLS/HTTPS почему используют и асимметричное, и симметричное шифрование?",
  ["Asimmetrica per autenticarsi e scambiare in modo sicuro una chiave di sessione; simmetrica per cifrare velocemente i dati","Solo perché la simmetrica non è sicura","Solo per compatibilità con HTTP/0.9","La asimmetrica cifra tutto il video in streaming"],
  "Asimmetrica = sicura per lo scambio chiavi ma lenta; simmetrica = molto veloce.","Асимметричное — для обмена ключами, симметричное — для скорости.",
  "Lo scambio di chiavi/certificati avviene con crittografia a chiave pubblica (asimmetrica). Una volta concordata la chiave di sessione, tutto il traffico viene cifrato con algoritmi simmetrici (es. AES-GCM), ordini di grandezza più veloci.",
  "Обмен ключами и проверка сертификата идут через асимметричную криптографию, а затем весь трафик шифруется быстрой симметричной (AES-GCM).",
  ["Асимметричное для аутентификации и обмена ключом сессии; симметричное для быстрого шифрования данных","Потому что симметричное ненадёжно","Для совместимости с HTTP/0.9","Асимметричное шифрует видеопоток"]]
];
retiExtra.forEach(x=>q.push(x));

QUIZ.add({id:"reti",q});
})();
