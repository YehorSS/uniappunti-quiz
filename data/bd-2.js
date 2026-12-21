// Basi di Dati — generated exercises in the style of the written exam:
//  • Esercizio 2 / test «SQL di base»: a request in words → pick the correct SQL query (wrong options = typical mistakes, each explained);
//  • Esercizio 1: a small table is shown, «what does this query return?» (results computed here).
(()=>{
const {r,int,pick,distinct,wrongs}=QUIZ.gen(777),q=[];
const seen=new Set,add=(sec,lv,qi,qr,ok,wr,hi,hr,ei,er,oru)=>{if(seen.has(qi))return;seen.add(qi);q.push([sec,lv,qi,qr,[ok,...wr].map(String),hi,hr,ei,er,oru])}; // random draws can repeat
const times=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const num=(ok,c,min=0)=>wrongs(ok,[...c,ok+1,ok-1,ok+2,ok-2,ok+3,ok+4,ok+5].filter(x=>x>=min));
const fx=x=>String(+x.toFixed(2));
const C=s=>"`"+s+"`";
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// table markup understood by the app: lines "|a|b|", first line = header
const TB=(head,rows)=>["|"+head.join("|")+"|",...rows.map(x=>"|"+x.join("|")+"|")].join("\n");

// ================= Esercizio 2 style: request → correct query =================
const SCH={
 shop:[`Schema (come all'esame):\n`+TB(["Tabella","Colonne","Cosa contiene"],[["NEGOZI","IDNegozio, Nome, Citta","i negozi"],["PRODOTTI","CodProdotto, NomeProdotto, Marca","i prodotti"],["LISTINO","Negozio, Prodotto, Prezzo","quale negozio vende quale prodotto e a che prezzo"]])+`\nLISTINO.Negozio = IDNegozio di NEGOZI; LISTINO.Prodotto = CodProdotto di PRODOTTI.`,
  `Схема (как на экзамене):\n`+TB(["Таблица","Столбцы","Что хранит"],[["NEGOZI","IDNegozio, Nome, Citta","магазины: номер, название, город"],["PRODOTTI","CodProdotto, NomeProdotto, Marca","товары: код, название, марка"],["LISTINO","Negozio, Prodotto, Prezzo","прайс: какой магазин какой товар продаёт и почём"]])+`\nLISTINO.Negozio — это IDNegozio из NEGOZI; LISTINO.Prodotto — это CodProdotto из PRODOTTI.`],
 pers:[`Schema (test «SQL di base»):\n`+TB(["Tabella","Colonne","Cosa contiene"],[["persone","Nome, Eta, Reddito","persone con età e reddito"],["paternita","Padre, Figlio","chi è padre di chi (nomi)"],["maternita","Madre, Figlio","chi è madre di chi (nomi)"]]),
  `Схема (тест «SQL di base»):\n`+TB(["Таблица","Столбцы","Что хранит"],[["persone","Nome, Eta, Reddito","люди: имя, возраст, доход"],["paternita","Padre, Figlio","кто чей отец (имена)"],["maternita","Madre, Figlio","кто чья мать (имена)"]])]};
// task(level, schema, request_it, request_ru (meaning), correct, [[wrong, why_it, why_ru]…], hint_it, hint_ru, why_ok_it, why_ok_ru)
function task(lv,sch,it,ru,ok,wr,hi,hr,oi,orr){
 add(3,lv,`${SCH[sch][0]}\nRichiesta: «${it}»\nQuale query è corretta?`,`${SCH[sch][1]}\nЗадание: «${it}»\nПо-русски: ${ru}.\nКакой запрос правильный?`,C(ok),wr.map(w=>C(w[0])),hi,hr,
  `${oi}\nPerché le altre sono sbagliate:\n${wr.map(w=>`• ${C(w[0])} — ${w[1]}`).join("\n")}`,
  `${orr}\nПочему остальные неверны:\n${wr.map(w=>`• ${C(w[0])} — ${w[2]}`).join("\n")}`)}
const AGG=[["MAX","Il prezzo massimo presente nel listino","самая высокая цена в прайсе","massimo","максимум"],["MIN","Il prezzo minimo presente nel listino","самая низкая цена в прайсе","minimo","минимум"],["AVG","Il prezzo medio dei prodotti nel listino","средняя цена в прайсе","media","среднее"]];
AGG.forEach(([f,it,ru,wi,wr_])=>task(1,"shop",it,ru,`SELECT ${f}(Prezzo) FROM LISTINO`,[
 [`SELECT Prezzo FROM LISTINO ORDER BY Prezzo`,`restituisce tutti i prezzi, non un solo numero`,`выдаёт все цены, а не одно число`],
 [`SELECT ${f}(Prezzo) FROM PRODOTTI`,`PRODOTTI non ha la colonna Prezzo: i prezzi stanno in LISTINO`,`в PRODOTTI нет столбца Prezzo: цены лежат в LISTINO`],
 [`SELECT * FROM LISTINO WHERE Prezzo = ${f}(Prezzo)`,`le funzioni aggregate non si possono usare in WHERE`,`агрегатные функции нельзя писать в WHERE`]],
 `Serve un solo numero: funzione aggregata.`,`Нужно одно число: агрегатная функция.`,
 `«Il ${wi}» = un numero calcolato su tutte le righe → ${f}(Prezzo) sulla tabella che contiene i prezzi, LISTINO.`,`«${wr_}» — одно число по всем строкам → ${f}(Prezzo) по таблице, где лежат цены, — LISTINO.`));
const CITIES=["Roma","Torino","Milano","Napoli","Firenze","Bologna"];
times(5,t=>{const [a,b]=sh(CITIES).slice(0,2),useIn=t%2;
 task(1,"shop",`I nomi dei negozi che sono nelle città di ${a} e ${b}`,`названия магазинов, которые находятся в ${a} и в ${b}`,
  useIn?`SELECT Nome FROM NEGOZI WHERE Citta IN ('${a}', '${b}')`:`SELECT Nome FROM NEGOZI WHERE Citta = '${a}' OR Citta = '${b}'`,[
  [`SELECT Nome FROM NEGOZI WHERE Citta = '${a}' AND Citta = '${b}'`,`un negozio ha una sola città: la condizione non è mai vera, risultato vuoto`,`у магазина один город: условие никогда не выполнится, результат пустой`],
  [`SELECT Citta FROM NEGOZI WHERE Citta IN ('${a}', '${b}')`,`mostra le città, non i nomi dei negozi`,`выводит города, а не названия магазинов`],
  [`SELECT Nome FROM NEGOZI WHERE Citta = '${a}, ${b}'`,`cerca una città che si chiama letteralmente «${a}, ${b}»: non esiste`,`ищет город с буквальным названием «${a}, ${b}» — такого нет`]],
  `«Roma e Torino» = i negozi di Roma più quelli di Torino.`,`«Рим и Турин» — магазины Рима плюс магазины Турина.`,
  `In italiano «nelle città di ${a} e ${b}» vuol dire i negozi di ${a} PIÙ quelli di ${b} → OR (o IN). Si mostra Nome.`,`По-итальянски «в городах ${a} и ${b}» значит магазины ${a} ПЛЮС магазины ${b} → OR (или IN). Выводим Nome.`)});
["ZZZ","XYZ","Acme"].forEach(m=>task(1,"shop",`In ordine alfabetico, i nomi dei prodotti della marca '${m}'`,`названия товаров марки '${m}' по алфавиту`,`SELECT NomeProdotto FROM PRODOTTI WHERE Marca = '${m}' ORDER BY NomeProdotto`,[
 [`SELECT NomeProdotto FROM PRODOTTI WHERE Marca = '${m}'`,`manca ORDER BY: l'ordine non è garantito`,`нет ORDER BY — порядок не гарантирован`],
 [`SELECT NomeProdotto FROM PRODOTTI WHERE Marca = '${m}' ORDER BY Marca`,`ordina per marca (tutte uguali), non per nome`,`сортирует по марке (она у всех одна), а не по названию`],
 [`SELECT NomeProdotto FROM PRODOTTI WHERE Marca = ${m} ORDER BY NomeProdotto`,`senza apici ${m} viene letto come nome di colonna, non come testo`,`без кавычек ${m} считается именем столбца, а не текстом`]],
 `«In ordine alfabetico» → ORDER BY.`,`«По алфавиту» → ORDER BY.`,`Filtro sulla marca (testo tra apici) e ORDER BY sul nome del prodotto.`,`Фильтр по марке (текст в одинарных кавычках) и ORDER BY по названию товара.`));
["XYZ","ZZZ","Acme"].forEach(m=>task(2,"shop",`Senza duplicati, nomi e città dei negozi che vendono i prodotti della marca '${m}'`,`без повторов: названия и города магазинов, продающих товары марки '${m}'`,
 `SELECT DISTINCT N.Nome, N.Citta FROM NEGOZI N, LISTINO L, PRODOTTI P WHERE N.IDNegozio = L.Negozio AND L.Prodotto = P.CodProdotto AND P.Marca = '${m}'`,[
 [`SELECT N.Nome, N.Citta FROM NEGOZI N, LISTINO L, PRODOTTI P WHERE N.IDNegozio = L.Negozio AND L.Prodotto = P.CodProdotto AND P.Marca = '${m}'`,`manca DISTINCT: un negozio con più prodotti ${m} esce più volte`,`нет DISTINCT: магазин с несколькими товарами ${m} выйдет несколько раз`],
 [`SELECT DISTINCT N.Nome, N.Citta FROM NEGOZI N, LISTINO L, PRODOTTI P WHERE N.IDNegozio = L.Negozio AND P.Marca = '${m}'`,`manca L.Prodotto = P.CodProdotto: LISTINO e PRODOTTI non sono collegati (prodotto cartesiano), escono negozi che non vendono ${m}`,`нет L.Prodotto = P.CodProdotto: LISTINO и PRODOTTI не связаны (декартово произведение), выйдут магазины без ${m}`],
 [`SELECT DISTINCT Nome, Citta FROM NEGOZI WHERE Marca = '${m}'`,`NEGOZI non ha la colonna Marca: servono le altre due tabelle`,`в NEGOZI нет столбца Marca: нужны две другие таблицы`]],
 `3 tabelle → 2 condizioni di collegamento.`,`3 таблицы → 2 условия связи.`,
 `Il nome sta in NEGOZI, la marca in PRODOTTI, il collegamento in LISTINO → join di 3 tabelle con 2 condizioni (k tabelle → k−1). «Senza duplicati» → DISTINCT.`,`Название — в NEGOZI, марка — в PRODOTTI, связь — в LISTINO → join трёх таблиц с двумя условиями (k таблиц → k−1). «Без повторов» → DISTINCT.`));
["A","B","P1"].forEach(k=>task(2,"shop",`Il numero dei negozi che vendono il prodotto con codice '${k}'`,`сколько магазинов продают товар с кодом '${k}'`,`SELECT COUNT(*) FROM LISTINO WHERE Prodotto = '${k}'`,[
 [`SELECT COUNT(*) FROM NEGOZI`,`conta tutti i negozi, anche quelli che non vendono '${k}'`,`считает все магазины, даже те, что не продают '${k}'`],
 [`SELECT Negozio FROM LISTINO WHERE Prodotto = '${k}'`,`dà l'elenco dei negozi, non il loro numero`,`даёт список магазинов, а не их число`],
 [`SELECT COUNT(Prodotto) FROM LISTINO`,`conta tutte le righe del listino, di tutti i prodotti`,`считает все строки прайса, всех товаров`]],
 `«Il numero» → COUNT. Ogni riga di LISTINO = un negozio che vende un prodotto.`,`«Число» → COUNT. Каждая строка LISTINO — один магазин с одним товаром.`,
 `In LISTINO ogni coppia (negozio, prodotto) compare una volta (è la chiave): contando le righe con Prodotto = '${k}' si contano i negozi che lo vendono.`,`В LISTINO каждая пара (магазин, товар) встречается один раз (это ключ): считая строки с Prodotto = '${k}', считаем магазины, которые его продают.`));
[["= 1","in un solo negozio","только в одном магазине"],[">= 2","in almeno due negozi","минимум в двух магазинах"],["> 3","in più di tre negozi","больше чем в трёх магазинах"]].forEach(([c,it,ru])=>task(2,"shop",`I codici dei prodotti venduti ${it}`,`коды товаров, которые продаются ${ru}`,`SELECT Prodotto FROM LISTINO GROUP BY Prodotto HAVING COUNT(*) ${c}`,[
 [`SELECT Prodotto FROM LISTINO WHERE COUNT(*) ${c}`,`COUNT non si può usare in WHERE; serve GROUP BY + HAVING`,`COUNT нельзя в WHERE; нужен GROUP BY + HAVING`],
 [`SELECT Prodotto FROM LISTINO GROUP BY Negozio HAVING COUNT(*) ${c}`,`raggruppa per negozio: conta i prodotti di ogni negozio, non i negozi di ogni prodotto`,`группирует по магазину: считает товары магазина, а не магазины товара`],
 [`SELECT DISTINCT Prodotto FROM LISTINO`,`dà tutti i prodotti, senza contare i negozi`,`даёт все товары, ничего не считая`]],
 `«Per ogni prodotto quanti negozi» → GROUP BY Prodotto, condizione sul gruppo → HAVING.`,`«Для каждого товара сколько магазинов» → GROUP BY Prodotto, условие на группу → HAVING.`,
 `Si raggruppano le righe di LISTINO per prodotto; COUNT(*) di un gruppo = numero di negozi che lo vendono; HAVING tiene i gruppi con COUNT(*) ${c}.`,`Группируем строки LISTINO по товару; COUNT(*) группы — число магазинов с этим товаром; HAVING оставляет группы с COUNT(*) ${c}.`));
[[10,20],[5,15],[50,100]].forEach(([a,b])=>task(1,"shop",`I prodotti del listino con prezzo compreso tra ${a} e ${b} (estremi inclusi)`,`товары из прайса с ценой от ${a} до ${b} включительно`,`SELECT Prodotto FROM LISTINO WHERE Prezzo BETWEEN ${a} AND ${b}`,[
 [`SELECT Prodotto FROM LISTINO WHERE Prezzo > ${a} AND Prezzo < ${b}`,`esclude ${a} e ${b}, ma gli estremi vanno inclusi`,`исключает ${a} и ${b}, а границы нужно включить`],
 [`SELECT Prodotto FROM LISTINO WHERE Prezzo BETWEEN ${a} OR ${b}`,`BETWEEN si scrive con AND`,`BETWEEN пишется через AND`],
 [`SELECT Prodotto FROM LISTINO WHERE Prezzo >= ${a} OR Prezzo <= ${b}`,`con OR quasi ogni prezzo va bene: serve AND`,`с OR подходит почти любая цена — нужен AND`]],
 `BETWEEN include gli estremi.`,`BETWEEN включает границы.`,`BETWEEN ${a} AND ${b} = Prezzo >= ${a} AND Prezzo <= ${b}.`,`BETWEEN ${a} AND ${b} = Prezzo >= ${a} AND Prezzo <= ${b}.`));
[["M","iniziano con la lettera M","начинаются на M","M%"],["o","finiscono con la lettera o","заканчиваются на o","%o"],["Super","contengono la parola Super","содержат слово Super","%Super%"]].forEach(([x,it,ru,p])=>task(1,"shop",`I nomi dei negozi che ${it}`,`названия магазинов, которые ${ru}`,`SELECT Nome FROM NEGOZI WHERE Nome LIKE '${p}'`,[
 [`SELECT Nome FROM NEGOZI WHERE Nome = '${p}'`,`con = il % non è un jolly: cerca il testo «${p}» esatto`,`при = знак % не шаблон: ищется ровно текст «${p}»`],
 [`SELECT Nome FROM NEGOZI WHERE Nome LIKE '${p.replace(/%/g,"_")}'`,`_ vale esattamente un carattere, non una sequenza qualsiasi`,`_ — ровно один символ, а не любая последовательность`],
 [`SELECT Nome FROM NEGOZI WHERE Nome LIKE '${p==="M%"?"%M":p==="%o"?"o%":"Super"}'`,`il % è nel posto sbagliato (o manca)`,`% не на своём месте (или его нет)`]],
 `% = qualsiasi sequenza, anche vuota.`,`% — любая последовательность, даже пустая.`,`LIKE '${p}': ${p==="M%"?"M all'inizio, poi qualsiasi cosa":p==="%o"?"qualsiasi cosa, poi o alla fine":"qualsiasi cosa prima e dopo Super"}.`,`LIKE '${p}': ${p==="M%"?"M в начале, дальше что угодно":p==="%o"?"что угодно, в конце o":"что угодно до и после Super"}.`));
task(2,"shop","Per ogni città, il numero di negozi","для каждого города — число магазинов","SELECT Citta, COUNT(*) FROM NEGOZI GROUP BY Citta",[
 ["SELECT Citta, COUNT(*) FROM NEGOZI","senza GROUP BY non si può mostrare Citta accanto a un conteggio totale","без GROUP BY нельзя показать Citta рядом с общим количеством"],
 ["SELECT Nome, COUNT(*) FROM NEGOZI GROUP BY Citta","Nome non è nel GROUP BY: in un gruppo ci sono più nomi","Nome нет в GROUP BY: в группе много названий"],
 ["SELECT Citta, COUNT(*) FROM NEGOZI GROUP BY Nome","raggruppa per nome: ogni gruppo ha un solo negozio","группирует по названию: в каждой группе один магазин"]],
 "«Per ogni …» → GROUP BY.","«Для каждого …» → GROUP BY.","Un gruppo per città, COUNT(*) conta i negozi del gruppo. Nel SELECT solo colonne del GROUP BY e funzioni aggregate.","Группа на каждый город, COUNT(*) считает магазины группы. В SELECT только столбцы из GROUP BY и агрегаты.");
task(2,"shop","Per ogni negozio (codice), il prezzo medio dei suoi prodotti","для каждого магазина (номер) — средняя цена его товаров","SELECT Negozio, AVG(Prezzo) FROM LISTINO GROUP BY Negozio",[
 ["SELECT Negozio, AVG(Prezzo) FROM LISTINO","manca GROUP BY: calcolerebbe una sola media di tutto","нет GROUP BY: получилось бы одно среднее по всему"],
 ["SELECT Negozio, AVG(Prezzo) FROM LISTINO GROUP BY Prodotto","raggruppa per prodotto: media per prodotto, non per negozio","группирует по товару: среднее по товару, а не по магазину"],
 ["SELECT Negozio, Prezzo FROM LISTINO ORDER BY Negozio","mostra i prezzi singoli, non la media","показывает отдельные цены, а не среднее"]],
 "«Per ogni negozio» → GROUP BY Negozio.","«Для каждого магазина» → GROUP BY Negozio.","GROUP BY Negozio crea un gruppo per negozio; AVG(Prezzo) fa la media dentro ogni gruppo.","GROUP BY Negozio делает группу на магазин; AVG(Prezzo) считает среднее внутри каждой группы.");
task(3,"shop","I nomi dei negozi che non vendono nessun prodotto","названия магазинов, которые не продают ни одного товара","SELECT Nome FROM NEGOZI WHERE IDNegozio NOT IN (SELECT Negozio FROM LISTINO)",[
 ["SELECT N.Nome FROM NEGOZI N, LISTINO L WHERE N.IDNegozio <> L.Negozio","basta una riga di un altro negozio per far uscire il nome: escono quasi tutti","достаточно строки другого магазина, чтобы название вышло: выйдут почти все"],
 ["SELECT Nome FROM NEGOZI WHERE COUNT(*) = 0","COUNT non si può usare in WHERE e non guarda LISTINO","COUNT нельзя в WHERE, и он не смотрит в LISTINO"],
 ["SELECT Negozio FROM LISTINO WHERE Prodotto IS NULL","un negozio senza prodotti non ha proprio righe in LISTINO","у магазина без товаров вообще нет строк в LISTINO"]],
 "«Che non…» → NOT IN o NOT EXISTS.","«Которые не…» → NOT IN или NOT EXISTS.","La sottoquery dà i negozi presenti nel listino; NOT IN tiene quelli che non ci sono mai.","Вложенный запрос даёт магазины из прайса; NOT IN оставляет тех, кого там нет.");
task(3,"shop","I codici dei prodotti che nessun negozio vende","коды товаров, которые не продаёт ни один магазин","SELECT CodProdotto FROM PRODOTTI WHERE CodProdotto NOT IN (SELECT Prodotto FROM LISTINO)",[
 ["SELECT Prodotto FROM LISTINO WHERE Negozio IS NULL","un prodotto non venduto non compare affatto in LISTINO","непроданного товара вообще нет в LISTINO"],
 ["SELECT CodProdotto FROM PRODOTTI WHERE CodProdotto IN (SELECT Prodotto FROM LISTINO)","IN dà proprio quelli venduti, il contrario","IN даёт как раз проданные — наоборот"],
 ["SELECT P.CodProdotto FROM PRODOTTI P, LISTINO L WHERE P.CodProdotto <> L.Prodotto","il confronto con una qualsiasi riga diversa fa uscire quasi tutti","сравнение с любой другой строкой пропустит почти всех"]],
 "«Che nessuno…» → NOT IN.","«Которые никто…» → NOT IN.","Si parte da PRODOTTI (tutti i prodotti) e si tolgono quelli che compaiono in LISTINO.","Берём все товары из PRODOTTI и убираем те, что есть в LISTINO.");
task(3,"shop","Per ogni negozio il nome e il numero di prodotti in listino, compresi i negozi con 0 prodotti","для каждого магазина название и число товаров в прайсе, включая магазины с 0 товаров","SELECT N.Nome, COUNT(L.Prodotto) FROM NEGOZI N LEFT JOIN LISTINO L ON N.IDNegozio = L.Negozio GROUP BY N.IDNegozio, N.Nome",[
 ["SELECT N.Nome, COUNT(L.Prodotto) FROM NEGOZI N JOIN LISTINO L ON N.IDNegozio = L.Negozio GROUP BY N.IDNegozio, N.Nome","il JOIN normale perde i negozi senza righe in LISTINO: non escono quelli con 0","обычный JOIN теряет магазины без строк в LISTINO: с нулём не выйдут"],
 ["SELECT N.Nome, COUNT(*) FROM NEGOZI N LEFT JOIN LISTINO L ON N.IDNegozio = L.Negozio GROUP BY N.IDNegozio, N.Nome","COUNT(*) conta anche la riga con NULL del LEFT JOIN: un negozio vuoto risulta 1","COUNT(*) считает и строку с NULL от LEFT JOIN: пустой магазин даст 1"],
 ["SELECT N.Nome, COUNT(L.Prodotto) FROM NEGOZI N LEFT JOIN LISTINO L ON N.IDNegozio = L.Negozio","manca GROUP BY: non dà un conteggio per negozio","нет GROUP BY: не будет подсчёта по каждому магазину"]],
 "«Compresi quelli con 0» → LEFT JOIN.","«Включая с нулём» → LEFT JOIN.","LEFT JOIN tiene tutti i negozi (con NULL se non hanno prodotti); COUNT(L.Prodotto) non conta i NULL → 0.","LEFT JOIN оставляет все магазины (с NULL, если товаров нет); COUNT(L.Prodotto) не считает NULL → 0.");
[50,100].forEach(v=>task(3,"shop",`Le marche con prezzo medio dei prodotti superiore a ${v}, in ordine decrescente di prezzo medio`,`марки, у которых средняя цена товаров больше ${v}, по убыванию средней цены`,`SELECT P.Marca, AVG(L.Prezzo) FROM PRODOTTI P, LISTINO L WHERE P.CodProdotto = L.Prodotto GROUP BY P.Marca HAVING AVG(L.Prezzo) > ${v} ORDER BY AVG(L.Prezzo) DESC`,[
 [`SELECT P.Marca, AVG(L.Prezzo) FROM PRODOTTI P, LISTINO L WHERE P.CodProdotto = L.Prodotto AND AVG(L.Prezzo) > ${v} GROUP BY P.Marca`,`AVG non si può usare in WHERE: la condizione sul gruppo va in HAVING`,`AVG нельзя в WHERE: условие на группу — в HAVING`],
 [`SELECT P.Marca, AVG(L.Prezzo) FROM PRODOTTI P, LISTINO L WHERE P.CodProdotto = L.Prodotto GROUP BY P.Marca HAVING AVG(L.Prezzo) > ${v} ORDER BY AVG(L.Prezzo)`,`senza DESC l'ordine è crescente`,`без DESC сортировка по возрастанию`],
 [`SELECT P.Marca, AVG(L.Prezzo) FROM PRODOTTI P, LISTINO L GROUP BY P.Marca HAVING AVG(L.Prezzo) > ${v} ORDER BY AVG(L.Prezzo) DESC`,`manca la condizione di collegamento: prodotto cartesiano, medie sbagliate`,`нет условия связи: декартово произведение, неверные средние`]],
 `Marca in PRODOTTI, prezzi in LISTINO; condizione sul gruppo → HAVING.`,`Марка — в PRODOTTI, цены — в LISTINO; условие на группу → HAVING.`,`Join PRODOTTI–LISTINO, gruppi per marca, HAVING filtra i gruppi con media > ${v}, ORDER BY … DESC dal più alto.`,`Join PRODOTTI–LISTINO, группы по марке, HAVING оставляет группы со средним > ${v}, ORDER BY … DESC — от большего.`));
task(3,"shop","Il prodotto (o i prodotti) con il prezzo più alto del listino","товар (или товары) с самой высокой ценой в прайсе","SELECT Prodotto FROM LISTINO WHERE Prezzo = (SELECT MAX(Prezzo) FROM LISTINO)",[
 ["SELECT Prodotto, MAX(Prezzo) FROM LISTINO","Prodotto accanto a MAX senza GROUP BY non ha senso (prodotto qualsiasi)","Prodotto рядом с MAX без GROUP BY бессмысленно (выйдет случайный товар)"],
 ["SELECT Prodotto FROM LISTINO WHERE Prezzo = MAX(Prezzo)","MAX non si può usare in WHERE","MAX нельзя в WHERE"],
 ["SELECT MAX(Prezzo) FROM LISTINO","dà il prezzo, non il prodotto","даёт цену, а не товар"]],
 "Si vuole l'oggetto che ha il massimo, non il numero.","Нужен объект с максимумом, а не само число.","Prima la sottoquery calcola il massimo, poi si prendono le righe con quel prezzo (anche più di una).","Сначала вложенный запрос считает максимум, потом берём строки с этой ценой (их может быть несколько).");
CITIES.slice(0,3).forEach(c=>task(2,"shop",`I codici dei prodotti venduti da negozi di ${c}, senza duplicati`,`коды товаров, которые продают магазины из ${c}, без повторов`,`SELECT DISTINCT L.Prodotto FROM NEGOZI N, LISTINO L WHERE N.IDNegozio = L.Negozio AND N.Citta = '${c}'`,[
 [`SELECT DISTINCT L.Prodotto FROM NEGOZI N, LISTINO L WHERE N.Citta = '${c}'`,`manca N.IDNegozio = L.Negozio: ogni negozio di ${c} viene combinato con tutto il listino`,`нет N.IDNegozio = L.Negozio: каждый магазин ${c} соединится со всем прайсом`],
 [`SELECT DISTINCT Prodotto FROM LISTINO WHERE Citta = '${c}'`,`LISTINO non ha la colonna Citta`,`в LISTINO нет столбца Citta`],
 [`SELECT L.Prodotto FROM NEGOZI N, LISTINO L WHERE N.IDNegozio = L.Negozio AND N.Citta = '${c}'`,`manca DISTINCT: un prodotto venduto da più negozi esce più volte`,`нет DISTINCT: товар из нескольких магазинов выйдет несколько раз`]],
 `Città in NEGOZI, prodotti in LISTINO → join con condizione di collegamento.`,`Город — в NEGOZI, товары — в LISTINO → join с условием связи.`,`Si collegano NEGOZI e LISTINO sul codice del negozio, si filtra la città, DISTINCT toglie i doppioni.`,`Связываем NEGOZI и LISTINO по номеру магазина, фильтруем город, DISTINCT убирает повторы.`));
// test «SQL di base» (persone / paternita)
task(1,"pers","Inserire in Vigili(Matricola, Cognome, Nome) la persona (1964, Gagliardi, Roberto)","добавить в Vigili(Matricola, Cognome, Nome) запись (1964, Gagliardi, Roberto)","INSERT INTO Vigili VALUES (1964, 'Gagliardi', 'Roberto')",[
 ["INSERT INTO Vigili VALUES (1964, Gagliardi, Roberto)","i testi vanno tra apici singoli","текст пишется в одинарных кавычках"],
 ["UPDATE Vigili SET Matricola = 1964, Cognome = 'Gagliardi', Nome = 'Roberto'","UPDATE modifica righe esistenti (qui tutte!), non ne aggiunge","UPDATE меняет существующие строки (здесь все!), а не добавляет"],
 ["INSERT Vigili (1964, 'Gagliardi', 'Roberto')","manca INTO … VALUES","нет INTO … VALUES"]],"Nuova riga → INSERT.","Новая строка → INSERT.","INSERT INTO tabella VALUES (…) con i valori nell'ordine delle colonne; i testi tra apici.","INSERT INTO таблица VALUES (…) — значения в порядке столбцов, текст в кавычках.");
task(1,"pers","Modificare Sergio in persone: Eta = 86 e Reddito = 40","изменить у Sergio в persone: Eta = 86 и Reddito = 40","UPDATE persone SET Eta = 86, Reddito = 40 WHERE Nome = 'Sergio'",[
 ["UPDATE persone SET Eta = 86, Reddito = 40","senza WHERE cambia TUTTE le persone","без WHERE меняет ВСЕХ людей"],
 ["UPDATE persone SET Eta = 86 AND Reddito = 40 WHERE Nome = 'Sergio'","in SET le colonne si separano con la virgola, non con AND","в SET столбцы разделяют запятой, а не AND"],
 ["INSERT INTO persone VALUES ('Sergio', 86, 40)","aggiunge un altro Sergio invece di modificare quello esistente","добавит ещё одного Sergio вместо изменения существующего"]],"Modificare → UPDATE … SET … WHERE.","Изменить → UPDATE … SET … WHERE.","UPDATE con SET colonna = valore, colonna = valore, e WHERE per scegliere solo Sergio.","UPDATE с SET столбец = значение, столбец = значение и WHERE, чтобы выбрать только Sergio.");
task(1,"pers","Aggiungere alla tabella Regione l'attributo Nome, stringa di al massimo 50 caratteri","добавить в таблицу Regione столбец Nome — строку до 50 символов","ALTER TABLE Regione ADD Nome VARCHAR(50)",[
 ["UPDATE Regione ADD Nome VARCHAR(50)","UPDATE cambia i dati, non la struttura","UPDATE меняет данные, а не структуру"],
 ["INSERT INTO Regione (Nome) VALUES (VARCHAR(50))","INSERT aggiunge righe, non colonne","INSERT добавляет строки, а не столбцы"],
 ["CREATE TABLE Regione (Nome VARCHAR(50))","crea una tabella nuova invece di modificare quella esistente","создаёт новую таблицу вместо изменения существующей"]],"Cambiare la struttura → ALTER TABLE.","Изменить структуру → ALTER TABLE.","ALTER TABLE … ADD aggiunge una colonna; VARCHAR(50) = testo fino a 50 caratteri.","ALTER TABLE … ADD добавляет столбец; VARCHAR(50) — текст до 50 символов.");
task(2,"pers","La media dei redditi dei figli di Franco (colonna Reddito_Medio)","средний доход детей Franco (столбец Reddito_Medio)","SELECT AVG(P.Reddito) AS Reddito_Medio FROM persone P, paternita F WHERE P.Nome = F.Figlio AND F.Padre = 'Franco'",[
 ["SELECT AVG(Reddito) AS Reddito_Medio FROM persone WHERE Nome = 'Franco'","calcola il reddito di Franco, non dei figli","считает доход самого Franco, а не детей"],
 ["SELECT AVG(P.Reddito) AS Reddito_Medio FROM persone P, paternita F WHERE F.Padre = 'Franco'","manca P.Nome = F.Figlio: media di tutte le persone","нет P.Nome = F.Figlio: среднее по всем людям"],
 ["SELECT AVG(P.Reddito) FROM persone P, paternita F WHERE P.Nome = F.Figlio AND F.Padre = 'Franco'","manca AS Reddito_Medio: nel test il nome della colonna deve coincidere","нет AS Reddito_Medio: в тесте имя столбца должно совпадать"]],"Figli in paternita, redditi in persone → join.","Дети — в paternita, доходы — в persone → join.","Si collega persone (P.Nome) con paternita (F.Figlio), si tiene Padre = 'Franco' e si fa la media; AS dà il nome richiesto.","Связываем persone (P.Nome) и paternita (F.Figlio), оставляем Padre = 'Franco' и считаем среднее; AS задаёт нужное имя.");
task(2,"pers","Le persone con il reddito massimo","люди с максимальным доходом","SELECT * FROM persone WHERE Reddito = (SELECT MAX(Reddito) FROM persone)",[
 ["SELECT MAX(Reddito) FROM persone","dà il valore massimo, non le persone","даёт максимальное значение, а не людей"],
 ["SELECT * FROM persone WHERE Reddito = MAX(Reddito)","MAX non si può usare in WHERE","MAX нельзя в WHERE"],
 ["SELECT * FROM persone ORDER BY Reddito DESC","dà tutte le persone, non solo quelle col massimo","даёт всех людей, а не только с максимумом"]],"Prima il massimo, poi chi lo ha.","Сначала максимум, потом у кого он.","La sottoquery calcola il massimo; la query esterna prende tutte le persone con quel reddito.","Вложенный запрос считает максимум; внешний берёт всех людей с таким доходом.");
[18,30,60].forEach(e=>task(1,"pers",`Nome ed età delle persone con più di ${e} anni`,`имя и возраст людей старше ${e} лет`,`SELECT Nome, Eta FROM persone WHERE Eta > ${e}`,[
 [`SELECT Nome, Eta FROM persone WHERE Eta >= ${e}`,`include anche chi ha esattamente ${e} anni`,`включает и тех, кому ровно ${e}`],
 [`SELECT * FROM persone WHERE Eta > ${e}`,`mostra anche Reddito: si chiedono solo nome ed età`,`выводит ещё и Reddito, а просили только имя и возраст`],
 [`SELECT Nome, Eta FROM persone HAVING Eta > ${e}`,`HAVING serve per i gruppi; qui è una condizione sulle righe → WHERE`,`HAVING — для групп; здесь условие на строки → WHERE`]],`«Più di» = > (strettamente).`,`«Больше чем» = > (строго).`,`WHERE Eta > ${e} tiene le righe giuste; SELECT elenca solo le colonne richieste.`,`WHERE Eta > ${e} оставляет нужные строки; SELECT перечисляет только нужные столбцы.`));
task(2,"pers","Le coppie nonno – nipote (padre del padre)","пары дед – внук (отец отца)","SELECT p1.Padre AS Nonno, p2.Figlio AS Nipote FROM paternita p1, paternita p2 WHERE p1.Figlio = p2.Padre",[
 ["SELECT Padre, Figlio FROM paternita","dà padre e figlio, non nonno e nipote","даёт отца и сына, а не деда и внука"],
 ["SELECT p1.Padre, p2.Figlio FROM paternita p1, paternita p2 WHERE p1.Padre = p2.Figlio","il collegamento è al contrario: si cerca il figlio di p1 che è padre in p2","связь наоборот: нужен сын из p1, который отец в p2"],
 ["SELECT p1.Padre, p2.Figlio FROM paternita p1, paternita p2","manca la condizione: tutte le combinazioni","нет условия: все комбинации"]],"La stessa tabella due volte con alias diversi.","Одна таблица дважды с разными псевдонимами.","Il figlio in p1 deve essere il padre in p2: p1.Padre è il nonno, p2.Figlio il nipote.","Сын из p1 должен быть отцом в p2: p1.Padre — дед, p2.Figlio — внук.");
task(1,"pers","Cancellare le persone con meno di 18 anni","удалить людей младше 18 лет","DELETE FROM persone WHERE Eta < 18",[
 ["DELETE FROM persone","senza WHERE cancella tutte le persone","без WHERE удалит всех"],
 ["DROP TABLE persone WHERE Eta < 18","DROP TABLE elimina la tabella intera, e non ha WHERE","DROP TABLE удаляет всю таблицу и не имеет WHERE"],
 ["DELETE FROM persone WHERE Eta <= 18","cancella anche chi ha 18 anni","удалит и тех, кому 18"]],"Cancellare righe → DELETE … WHERE.","Удалить строки → DELETE … WHERE.","DELETE FROM … WHERE cancella solo le righe che soddisfano la condizione.","DELETE FROM … WHERE удаляет только строки, подходящие под условие.");

// ================= Esercizio 1 style: small table, what does the query return? =================
function listino(nNeg=3,nProd=4,rows=int(6,9)){const all=[];for(let n=1;n<=nNeg;n++)for(const p of "ABCDE".slice(0,nProd))all.push([n,p]);
 return sh(all).slice(0,rows).map(([n,p])=>({Negozio:n,Prodotto:p,Prezzo:int(2,30)})).sort((a,b)=>a.Negozio-b.Negozio||a.Prodotto.localeCompare(b.Prodotto))}
const TL=L=>TB(["Negozio","Prodotto","Prezzo"],L.map(x=>[x.Negozio,x.Prodotto,x.Prezzo]));
const rowsTxt=(L,f)=>L.filter(f).map(x=>`(${x.Negozio}, ${x.Prodotto}, ${x.Prezzo})`).join(" ");
// question text: table LISTINO + query + the same request in plain words
const QL=(L,sql,it,ru)=>[`Tabella LISTINO (ogni riga: il negozio n° … vende il prodotto … a questo prezzo):\n${TL(L)}\nQuery: ${C(sql)}\nIn parole: ${it}`,`Таблица LISTINO (каждая строка: магазин № … продаёт товар … по такой цене):\n${TL(L)}\nЗапрос: ${C(sql)}\nПростыми словами: ${ru}`];
const OPW={">":["maggiore di","больше"],">=":["maggiore o uguale a","больше или равна"],"<":["minore di","меньше"],"<=":["minore o uguale a","меньше или равна"]};
times(20,t=>{const L=listino(),X=pick(L).Prezzo,op=pick([">",">=","<","<="]),f={">":x=>x.Prezzo>X,">=":x=>x.Prezzo>=X,"<":x=>x.Prezzo<X,"<=":x=>x.Prezzo<=X}[op],ok=L.filter(f).length;
 const strict=op===">"?L.filter(x=>x.Prezzo>=X).length:op===">="?L.filter(x=>x.Prezzo>X).length:op==="<"?L.filter(x=>x.Prezzo<=X).length:L.filter(x=>x.Prezzo<X).length;
 const [qi,qr]=QL(L,`SELECT COUNT(*) FROM LISTINO WHERE Prezzo ${op} ${X}`,`quante righe hanno un prezzo ${OPW[op][0]} ${X}?`,`сколько строк, где цена ${OPW[op][1]} ${X}?`);
 add(3,1,qi,qr,ok,num(ok,[strict,L.length,L.length-ok]),`Guarda la colonna Prezzo e conta.`,`Смотри на столбец Prezzo и считай.`,
  `Righe con Prezzo ${op} ${X}: ${rowsTxt(L,f)||"nessuna"}.\nCOUNT(*) le conta: ${ok}.${strict!==ok?` (Attenzione: con ${op} il valore ${X} è ${op.includes("=")?"incluso":"escluso"}.)`:""}`,
  `Строки с Prezzo ${op} ${X}: ${rowsTxt(L,f)||"нет"}.\nCOUNT(*) их считает: ${ok}.${strict!==ok?` (Внимание: при ${op} значение ${X} ${op.includes("=")?"включается":"не включается"}.)`:""}`)});
times(10,()=>{const L=listino(),a=int(3,12),b=a+int(4,12),f=x=>x.Prezzo>=a&&x.Prezzo<=b,ok=L.filter(f).length,excl=L.filter(x=>x.Prezzo>a&&x.Prezzo<b).length;
 const [qi,qr]=QL(L,`SELECT * FROM LISTINO WHERE Prezzo BETWEEN ${a} AND ${b}`,`quante righe hanno il prezzo da ${a} a ${b} (compresi)?`,`сколько строк с ценой от ${a} до ${b} (включительно)?`);
 add(3,1,qi,qr,ok,num(ok,[excl,L.length-ok]),`BETWEEN include gli estremi.`,`BETWEEN включает границы.`,
  `Prezzo da ${a} a ${b}, estremi inclusi: ${rowsTxt(L,f)||"nessuna"} → ${ok}.`,`Цена от ${a} до ${b}, границы включены: ${rowsTxt(L,f)||"нет"} → ${ok}.`)});
const FN={MAX:["il prezzo più alto","самая высокая цена"],MIN:["il prezzo più basso","самая низкая цена"],SUM:["la somma dei prezzi","сумма цен"],AVG:["il prezzo medio","средняя цена"]};
times(22,t=>{const L=listino(),n=pick(L).Negozio,fn=pick(["MAX","MIN","SUM","AVG"]),vals=L.filter(x=>x.Negozio===n).map(x=>x.Prezzo);
 const v={MAX:Math.max(...vals),MIN:Math.min(...vals),SUM:vals.reduce((a,b)=>a+b,0),AVG:vals.reduce((a,b)=>a+b,0)/vals.length}[fn],all=L.map(x=>x.Prezzo);
 const allV={MAX:Math.max(...all),MIN:Math.min(...all),SUM:all.reduce((a,b)=>a+b,0),AVG:all.reduce((a,b)=>a+b,0)/all.length}[fn];
 const [qi,qr]=QL(L,`SELECT ${fn}(Prezzo) FROM LISTINO WHERE Negozio = ${n}`,`${FN[fn][0]} tra i prodotti del negozio ${n}?`,`${FN[fn][1]} среди товаров магазина ${n}?`);
 add(3,t<8?1:2,qi,qr,fx(v),wrongs(fx(v),[fx(allV),fx(vals.length),fx(Math.max(...vals)),fx(Math.min(...vals)),fx(vals.reduce((a,b)=>a+b,0)),fx(v+1),fx(v+2),fx(v-1)]),
  `Prima solo le righe del negozio ${n}, poi ${fn}.`,`Сначала только строки магазина ${n}, потом ${fn}.`,
  `Righe del negozio ${n}: prezzi ${vals.join(", ")}.\n${fn} = ${fn==="AVG"?`(${vals.join(" + ")}) / ${vals.length} = `:""}${fx(v)}.\n(Su tutta la tabella sarebbe ${fx(allV)}: WHERE viene applicato prima.)`,
  `Строки магазина ${n}: цены ${vals.join(", ")}.\n${fn} = ${fn==="AVG"?`(${vals.join(" + ")}) / ${vals.length} = `:""}${fx(v)}.\n(По всей таблице было бы ${fx(allV)}: WHERE применяется раньше.)`)});
times(10,()=>{const L=listino(4,5),col=pick(["Negozio","Prodotto"]),ok=new Set(L.map(x=>x[col])).size;
 const [qi,qr]=QL(L,`SELECT COUNT(DISTINCT ${col}) FROM LISTINO`,`quanti ${col==="Negozio"?"negozi":"prodotti"} diversi ci sono nel listino?`,`сколько разных ${col==="Negozio"?"магазинов":"товаров"} в прайсе?`);
 add(3,2,qi,qr,ok,num(ok,[L.length,ok+1,ok-1],1),`Conta i valori diversi della colonna ${col}.`,`Посчитай разные значения столбца ${col}.`,
  `Valori di ${col}: ${L.map(x=>x[col]).join(", ")}. Diversi: ${[...new Set(L.map(x=>x[col]))].join(", ")} → ${ok}. (COUNT(*) darebbe ${L.length}.)`,
  `Значения ${col}: ${L.map(x=>x[col]).join(", ")}. Разные: ${[...new Set(L.map(x=>x[col]))].join(", ")} → ${ok}. (COUNT(*) дал бы ${L.length}.)`)});
times(22,t=>{const L=listino(4,5,int(7,11)),col=pick(["Negozio","Prodotto"]),k=pick([1,2,3]),op=pick(["=",">="]);
 const g={};L.forEach(x=>g[x[col]]=(g[x[col]]||0)+1);const keep=Object.entries(g).filter(([,c])=>op==="="?c===k:c>=k),ok=keep.length;
 const it=col==="Negozio"?`quanti negozi hanno ${op==="="?"esattamente":"almeno"} ${k} prodott${k===1?"o":"i"} nel listino?`:`quanti prodotti sono venduti in ${op==="="?"esattamente":"almeno"} ${k} negozi${k===1?"o":""}?`;
 const ru=col==="Negozio"?`сколько магазинов имеют в прайсе ${op==="="?"ровно":"не меньше"} ${k} товар(ов)?`:`сколько товаров продаются ${op==="="?"ровно":"не меньше чем"} в ${k} магазин(ах)?`;
 const [qi,qr]=QL(L,`SELECT ${col} FROM LISTINO GROUP BY ${col} HAVING COUNT(*) ${op} ${k}`,it,ru);
 add(3,t<8?2:3,qi,qr,ok,num(ok,[Object.keys(g).length,L.filter(x=>g[x[col]]>=k).length]),`Raggruppa per ${col}, conta le righe di ogni gruppo.`,`Сгруппируй по ${col}, посчитай строки в каждой группе.`,
  `Gruppi per ${col}: ${Object.entries(g).map(([v,c])=>`${v} → ${c} righe`).join("; ")}.\nHAVING COUNT(*) ${op} ${k} tiene: ${keep.map(([v])=>v).join(", ")||"nessuno"}.\nOgni gruppo dà UNA riga → ${ok}.`,
  `Группы по ${col}: ${Object.entries(g).map(([v,c])=>`${v} → ${c} строк`).join("; ")}.\nHAVING COUNT(*) ${op} ${k} оставляет: ${keep.map(([v])=>v).join(", ")||"ничего"}.\nКаждая группа даёт ОДНУ строку → ${ok}.`)});
times(10,()=>{const L=listino(3,5,int(7,10)),g={};L.forEach(x=>g[x.Negozio]=(g[x.Negozio]||0)+x.Prezzo);
 const best=Object.entries(g).sort((a,b)=>b[1]-a[1]);if(best[1]&&best[0][1]===best[1][1])return;const ok=`Negozio ${best[0][0]}`;
 const cnt={};L.forEach(x=>cnt[x.Negozio]=(cnt[x.Negozio]||0)+1);const mostRows=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0][0],maxP=L.reduce((a,b)=>b.Prezzo>a.Prezzo?b:a).Negozio;
 const [qi,qr]=QL(L,"SELECT Negozio, SUM(Prezzo) AS Tot FROM LISTINO GROUP BY Negozio ORDER BY Tot DESC","quale negozio ha la somma dei prezzi più alta (esce per primo)?","у какого магазина самая большая сумма цен (он будет первым)?");
 const wr=wrongs(ok,[`Negozio ${mostRows}`,`Negozio ${maxP}`,"Negozio 1","Negozio 2","Negozio 3","Negozio 4"]);
 add(3,2,qi,qr,ok,wr,`Somma per negozio, poi dal più grande.`,`Сумма по магазину, потом от большего.`,
  `Somme: ${Object.entries(g).map(([n,s])=>`negozio ${n} = ${s}`).join("; ")}.\nDESC mette prima il totale più grande: ${ok} (${best[0][1]}).`,
  `Суммы: ${Object.entries(g).map(([n,s])=>`магазин ${n} = ${s}`).join("; ")}.\nDESC ставит первым наибольший итог: ${ok} (${best[0][1]}).`,[ok,...wr].map(s=>s.replace("Negozio","Магазин")))});
// NULL: like the exam table Paternita(Padre, NumFigli)
const PADRI=["Angelo","Carlo","Fabio","Marco","Paolo","Luca","Sergio"];
times(14,t=>{const n=int(3,5),names=sh(PADRI).slice(0,n),vals=names.map(()=>r()<.35?null:int(0,5));if(vals.every(v=>v===null))vals[0]=3;
 const nn=vals.filter(v=>v!==null),tb=TB(["Padre","NumFigli"],names.map((p,i)=>[p,vals[i]===null?"NULL":vals[i]]));
 if(t%2===0){const ok=nn.length;
  add(1,2,`Tabella Paternita:\n${tb}\nQuery: ${C("SELECT COUNT(NumFigli) FROM Paternita")}\nIn parole: in quante righe NumFigli è indicato (non è NULL)?`,`Таблица Paternita:\n${tb}\nЗапрос: ${C("SELECT COUNT(NumFigli) FROM Paternita")}\nПростыми словами: в скольких строках NumFigli указано (не NULL)?`,ok,num(ok,[n,n-ok],0),
   `COUNT(colonna) salta i NULL.`,`COUNT(столбец) пропускает NULL.`,`COUNT(NumFigli) conta solo i valori non NULL: ${nn.join(", ")||"nessuno"} → ${ok}. COUNT(*) conterebbe tutte le ${n} righe.`,`COUNT(NumFigli) считает только не-NULL: ${nn.join(", ")||"нет"} → ${ok}. COUNT(*) посчитал бы все ${n} строк.`)}
 else{const s=nn.reduce((a,b)=>a+b,0),ok=s/nn.length;
  add(1,2,`Tabella Paternita:\n${tb}\nQuery: ${C("SELECT AVG(NumFigli) FROM Paternita")}\nIn parole: il numero medio di figli?`,`Таблица Paternita:\n${tb}\nЗапрос: ${C("SELECT AVG(NumFigli) FROM Paternita")}\nПростыми словами: среднее число детей?`,fx(ok),
   wrongs(fx(ok),[fx(s/n),"NULL",fx(s),fx(ok+1),fx(ok-1),fx(ok+0.5)]),`AVG ignora i NULL.`,`AVG игнорирует NULL.`,
   `Si usano solo i valori non NULL: ${nn.join(" + ")} = ${s}, diviso per ${nn.length} (non per ${n}) = ${fx(ok)}.`,`Берутся только не-NULL: ${nn.join(" + ")} = ${s}, делим на ${nn.length} (а не на ${n}) = ${fx(ok)}.`)}});
// join NEGOZI–LISTINO
times(16,()=>{const N=[1,2,3,4].map(i=>({ID:i,Citta:pick(CITIES.slice(0,4))})),L=listino(4,4,int(6,10)),c=pick(N).Citta;
 const ids=N.filter(x=>x.Citta===c).map(x=>x.ID),rows=L.filter(x=>ids.includes(x.Negozio)),ok=rows.length,tn=TB(["IDNegozio","Citta"],N.map(x=>[x.ID,x.Citta])),sql=`SELECT L.Prodotto FROM NEGOZI N, LISTINO L WHERE N.IDNegozio = L.Negozio AND N.Citta = '${c}'`;
 add(3,3,`Tabella NEGOZI:\n${tn}\nTabella LISTINO:\n${TL(L)}\nQuery: ${C(sql)}\nIn parole: quante righe del listino appartengono a negozi di ${c}? (senza DISTINCT)`,`Таблица NEGOZI:\n${tn}\nТаблица LISTINO:\n${TL(L)}\nЗапрос: ${C(sql)}\nПростыми словами: сколько строк прайса принадлежат магазинам из ${c}? (без DISTINCT)`,ok,
  num(ok,[ids.length,new Set(rows.map(x=>x.Prodotto)).size,N.length*L.length,L.length]),`Prima trova i negozi di ${c}, poi le loro righe in LISTINO.`,`Сначала найди магазины в ${c}, потом их строки в LISTINO.`,
  `Negozi di ${c}: ${ids.join(", ")}.\nRighe di LISTINO di quei negozi: ${rowsTxt(L,x=>ids.includes(x.Negozio))||"nessuna"} → ${ok}.`,`Магазины в ${c}: ${ids.join(", ")}.\nИх строки в LISTINO: ${rowsTxt(L,x=>ids.includes(x.Negozio))||"нет"} → ${ok}.`)});
times(10,()=>{const nN=int(4,6),L=listino(nN,3,int(3,6)),used=new Set(L.map(x=>x.Negozio)),ok=nN-used.size;
 const [qi,qr]=QL(L,"SELECT IDNegozio FROM NEGOZI WHERE IDNegozio NOT IN (SELECT Negozio FROM LISTINO)",`NEGOZI contiene i negozi 1…${nN}: quanti di loro non compaiono mai nel listino?`,`в NEGOZI магазины 1…${nN}: сколько из них ни разу не встречаются в прайсе?`);
 add(3,3,qi,qr,ok,num(ok,[used.size,nN,L.length]),`Quali numeri di negozio mancano nella tabella?`,`Каких номеров магазинов нет в таблице?`,
  `Nel listino compaiono i negozi ${[...used].sort().join(", ")}.\nMancano: ${Array.from({length:nN},(_,i)=>i+1).filter(i=>!used.has(i)).join(", ")||"nessuno"} → ${ok}.`,`В прайсе есть магазины ${[...used].sort().join(", ")}.\nНет: ${Array.from({length:nN},(_,i)=>i+1).filter(i=>!used.has(i)).join(", ")||"никого"} → ${ok}.`)});
times(14,()=>{const L=listino(3,5,int(5,8)),m=Math.max(...L.map(x=>x.Prezzo)),ok=L.filter(x=>x.Prezzo===m).length;
 const [qi,qr]=QL(L,"SELECT * FROM LISTINO WHERE Prezzo = (SELECT MAX(Prezzo) FROM LISTINO)","quante righe hanno il prezzo più alto della tabella?","у скольких строк самая высокая цена в таблице?");
 add(3,2,qi,qr,ok,num(ok,[1,L.length,ok+1],1),`Trova il massimo, poi conta chi lo ha.`,`Найди максимум, потом посчитай, у кого он.`,
  `MAX(Prezzo) = ${m}. Righe con Prezzo = ${m}: ${rowsTxt(L,x=>x.Prezzo===m)} → ${ok}. Se più righe hanno il massimo, escono tutte.`,`MAX(Prezzo) = ${m}. Строки с Prezzo = ${m}: ${rowsTxt(L,x=>x.Prezzo===m)} → ${ok}. Если максимум у нескольких строк, выйдут все.`)});
// LIKE on names, as in the exam (Padre LIKE '%a%o')
const likeRe=p=>new RegExp("^"+p.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/%/g,".*").replace(/_/g,".")+"$","i"); // SQLite (used in the course test): LIKE ignores case
const words=["Roma","Rovigo","Torino","Trento","Milano","Monza","Napoli","Novara","Bari","Bergamo","Parma","Padova","Pisa","Prato","Lecce","Lucca","Ancona","Arezzo","Siena","Savona","Como","Cremona","Genova","Gorizia","Verona","Venezia","Varese","Udine","Asti","Aosta"];
const pats=["R%","%a","%o","_o%","%an%","M%a","P_r%","%e%e%","__r%","A%","%na","T%o","_e%","%i","C%a","%a%o"];
const PW=p=>[[...p].map(c=>c==="%"?"[qualsiasi cosa]":c==="_"?"[1 lettera]":`«${c}»`).join(" "),[...p].map(c=>c==="%"?"[что угодно]":c==="_"?"[1 буква]":`«${c}»`).join(" ")];
times(40,t=>{const p=pick(pats),re=likeRe(p),yes=sh(words.filter(w=>re.test(w))),no=sh(words.filter(w=>!re.test(w)));if(!yes.length||no.length<3)return;const ok=yes[0];
 add(3,t<12?1:2,`Tabella CITTA con la colonna Nome.\nQuery: ${C(`SELECT Nome FROM CITTA WHERE Nome LIKE '${p}'`)}\nIn parole: quali nomi hanno la forma ${PW(p)[0]}?\nQuale di questi nomi viene restituito?`,`Таблица CITTA со столбцом Nome.\nЗапрос: ${C(`SELECT Nome FROM CITTA WHERE Nome LIKE '${p}'`)}\nПростыми словами: какие названия имеют вид ${PW(p)[1]}?\nКакое из этих названий попадёт в результат?`,ok,no.slice(0,3),
  `% = qualsiasi sequenza (anche vuota), _ = esattamente una lettera.`,`% — любая последовательность (даже пустая), _ — ровно одна буква.`,
  `'${p}' = ${PW(p)[0]}. «${ok}» ha questa forma; ${no.slice(0,3).join(", ")} no. (In SQLite, usato nel test, LIKE non distingue maiuscole e minuscole.)`,`'${p}' = ${PW(p)[1]}. «${ok}» подходит; ${no.slice(0,3).join(", ")} — нет. (В SQLite, который в тесте, LIKE не различает регистр.)`)});

// ---- cardinalities (Esercizio 1, statement A4)
times(8,()=>{const a=int(2,9),b=int(2,9),ok=a*b;
 add(2,1,`La tabella R ha ${a} righe, S ne ha ${b}. Quante righe ha il prodotto cartesiano ${C("SELECT * FROM R, S")} (senza WHERE)?`,`В таблице R ${a} строк, в S — ${b}. Сколько строк в декартовом произведении ${C("SELECT * FROM R, S")} (без WHERE)?`,ok,num(ok,[a+b,Math.max(a,b),a*b-1],1),
  `Ogni riga di R con ogni riga di S.`,`Каждая строка R с каждой строкой S.`,`${a} × ${b} = ${ok}.`,`${a} × ${b} = ${ok}.`)});
times(8,t=>{const a=int(3,20),b=int(3,20),kind=t%2;
 const ok=kind?`esattamente ${a}`:`da 0 a ${a}`,alts=[`da 0 a ${a*b}`,`esattamente ${b}`,`esattamente ${a*b}`,`da 0 a ${b}`,`esattamente ${a}`,`da 0 a ${a}`];
 add(1,3,`R1(A, B, C) ha ${a} righe, R2(D, E, F) ne ha ${b}; D è la chiave di R2${kind?" e C è chiave esterna verso R2, mai NULL":""}. Quante righe dà ${C("SELECT * FROM R1, R2 WHERE C = D")}?`,`R1(A, B, C) — ${a} строк, R2(D, E, F) — ${b}; D — ключ R2${kind?", а C — внешний ключ на R2, без NULL":""}. Сколько строк даст ${C("SELECT * FROM R1, R2 WHERE C = D")}?`,ok,
  wrongs(ok,alts),`D chiave → ogni riga di R1 trova al massimo una riga di R2.`,`D — ключ → каждой строке R1 подходит не больше одной строки R2.`,
  kind?`D chiave: al massimo una corrispondenza per riga di R1. C chiave esterna non nulla: la corrispondenza c'è sempre. Quindi esattamente ${a}.`:`D chiave: al massimo una corrispondenza per riga di R1 → al più ${a}. Ma un valore di C può non esistere in R2 → anche 0. Quindi da 0 a ${a}.`,
  kind?`D — ключ: не больше одной пары на строку R1. C — внешний ключ без NULL: пара есть всегда. Значит ровно ${a}.`:`D — ключ: не больше одной пары на строку R1 → максимум ${a}. Но значения C может не быть в R2 → возможно и 0. Итого от 0 до ${a}.`,
  [kind?`ровно ${a}`:`от 0 до ${a}`,...wrongs(ok,alts).map(s=>s.replace("esattamente","ровно").replace("da 0 a","от 0 до"))])});
// ---- keys on a small table
times(22,t=>{let T;for(let tries=0;tries<50;tries++){T=Array.from({length:int(4,5)},()=>({A:int(1,3),B:pick(["x","y","z"]),C:int(1,4)}));if(new Set(T.map(x=>JSON.stringify(x))).size===T.length)break}
 const unique=s=>new Set(T.map(x=>s.map(c=>x[c]).join("|"))).size===T.length;
 const sets=[["A"],["B"],["C"],["A","B"],["A","C"],["B","C"],["A","B","C"]],sup=sets.filter(unique),keys=sup.filter(s=>!sup.some(o=>o.length<s.length&&o.every(c=>s.includes(c))));
 const cand=keys.filter(s=>s.length<3);if(!cand.length)return;const ok=pick(cand),nm=s=>"{"+s.join(", ")+"}",notKeys=sets.filter(s=>!keys.some(k=>nm(k)===nm(s)));
 const why=s=>unique(s)?["superchiave ma non minima (una colonna è di troppo)","суперключ, но не минимальный (лишний столбец)"]:["due righe hanno gli stessi valori","у двух строк одинаковые значения"],tb=TB(["A","B","C"],T.map(x=>[x.A,x.B,x.C])),wr=sh(notKeys).slice(0,3);
 add(1,3,`Tabella T:\n${tb}\nQuale insieme di colonne è una chiave (in questi dati)?\nIn parole: quali colonne bastano per distinguere ogni riga, senza colonne inutili?`,`Таблица T:\n${tb}\nКакой набор столбцов — ключ (в этих данных)?\nПростыми словами: каких столбцов достаточно, чтобы различить все строки, без лишних?`,nm(ok),wr.map(nm),
  `Cerca colonne i cui valori (insieme) non si ripetono.`,`Ищи столбцы, значения которых (вместе) не повторяются.`,
  `${nm(ok)}: nessuna coppia di righe ha gli stessi valori → distingue tutte le righe; togliendo una colonna non basta più → chiave.\nGli altri: ${wr.map(s=>`${nm(s)} – ${why(s)[0]}`).join("; ")}.`,`${nm(ok)}: ни у каких двух строк значения не совпадают → различает все строки; убери столбец — уже не хватит → ключ.\nОстальные: ${wr.map(s=>`${nm(s)} – ${why(s)[1]}`).join("; ")}.`)});
// ---- relational algebra on the table
times(10,()=>{const L=listino(4,5),col=pick(["Negozio","Prodotto"]),ok=new Set(L.map(x=>x[col])).size;
 const [qi,qr]=QL(L,`π_${col}(LISTINO)  (= SELECT DISTINCT ${col} FROM LISTINO)`,`quanti valori diversi ha la colonna ${col}?`,`сколько разных значений в столбце ${col}?`);
 add(2,2,qi,qr,ok,num(ok,[L.length,ok+1,ok-1],1),`La proiezione tiene la colonna ed elimina i duplicati.`,`Проекция оставляет столбец и убирает повторы.`,
  `Colonna ${col}: ${L.map(x=>x[col]).join(", ")}. Le righe uguali si fondono: ${[...new Set(L.map(x=>x[col]))].join(", ")} → ${ok}.`,`Столбец ${col}: ${L.map(x=>x[col]).join(", ")}. Одинаковые строки сливаются: ${[...new Set(L.map(x=>x[col]))].join(", ")} → ${ok}.`)});
times(10,()=>{const L=listino(4,5),X=pick(L).Prezzo,f=x=>x.Prezzo>X,ok=new Set(L.filter(f).map(x=>x.Negozio)).size;
 const [qi,qr]=QL(L,`π_Negozio(σ_Prezzo>${X}(LISTINO))`,`quanti negozi diversi hanno almeno un prodotto con prezzo maggiore di ${X}?`,`сколько разных магазинов имеют хотя бы один товар дороже ${X}?`);
 add(2,3,qi,qr,ok,num(ok,[L.filter(f).length,new Set(L.map(x=>x.Negozio)).size]),`Prima σ (righe con Prezzo > ${X}), poi π (negozi senza doppioni).`,`Сначала σ (строки с Prezzo > ${X}), потом π (магазины без повторов).`,
  `σ: ${rowsTxt(L,f)||"nessuna riga"}.\nπ_Negozio: ${[...new Set(L.filter(f).map(x=>x.Negozio))].join(", ")||"—"} → ${ok}.`,`σ: ${rowsTxt(L,f)||"нет строк"}.\nπ_Negozio: ${[...new Set(L.filter(f).map(x=>x.Negozio))].join(", ")||"—"} → ${ok}.`)});

// ---- Targeted exam enhancements for thin sections (§4 E-R, §5 Logica, §6 Normalizzazione, §7 Transazioni)
const bdExtra=[
 [4,2,"Nel modello E-R, un'entità debole (weak entity) è un'entità che…","В модели E-R слабая сущность (weak entity) — это сущность, которая…",
  ["Non ha una chiave primaria propria e dipende da un'entità proprietaria tramite una relazione identificante","Non ha nessun attributo","Non può partecipare a relazioni","È sempre mappata in una vista"],
  "Ha bisogno della chiave di un'altra entità.","Нуждается в ключе другой сущности.",
  "Esempio classico: Stanza(Numero) dentro Edificio(Codice). Il numero di stanza da solo non è unico nell'intero database, ma insieme a CodiceEdificio identifica univocamente la stanza.",
  "Классический пример: Комната(Номер) внутри Здания(Код). Один лишь номер комнаты не уникален в БД, но вместе с КодомЗдания однозначно определяет комнату.",
  ["Не имеет собственного первичного ключа и зависит от сильной сущности через идентифицирующую связь","Не имеет атрибутов","Не участвует в связях","Всегда превращается в представление (VIEW)"]],
 [4,2,"Che cosa indica la cardinalità (0, N) su un'entità E partecipante a una relazione R?","Что означает кардинальность (0, N) у сущности E в связи R?",
  ["Un'istanza di E può non partecipare a R oppure partecipare fino a molte volte","Ogni istanza di E deve partecipare almeno 1 volta","Al massimo un'istanza di E può esistere nella tabella","La relazione R non ha attributi"],
  "Il primo numero è il minimo, il secondo il massimo.","Первое число — минимум, второе — максимум.",
  "min = 0 significa partecipazione opzionale; max = N significa molteplicità (più associazioni possibili per la stessa istanza di E).",
  "min = 0 означает необязательное участие; max = N — множественное участие (несколько связей для одного экземпляра E).",
  ["Экземпляр E может не участвовать в R или участвовать много раз","Каждый экземпляр E обязан участвовать минимум 1 раз","В таблице может быть максимум 1 экземпляр E","У связи R нет атрибутов"]],
 [5,2,"Come si traduce in tabelle relazionali una relazione binaria molti-a-molti (N:M) tra A e B?","Как переводится в реляционные таблицы связь многие-ко-многим (N:M) между A и B?",
  ["Si crea una nuova tabella R con le chiavi primarie di A e B come chiavi esterne (e insieme chiave primaria) + eventuali attributi di R","Si aggiunge la chiave di B dentro A","Si fondono sempre A e B in un'unica tabella","Si elimina la relazione"],
  "Una relazione N:M non sta dentro A o B senza duplicare righe.","Связь N:M нельзя уместить в A или B без дублирования строк.",
  "La tabella ponte (es. Iscrizione(Matricola, CodCorso, Data)) risolve la N:M: la chiave primaria è la coppia (PK_A, PK_B) e ciascuna colonna è chiave esterna verso A e B.",
  "Связующая таблица (напр. Запись(Matricola, CodCorso, Data)) реализует N:M: первичный ключ — пара (PK_A, PK_B), каждая из частей — внешний ключ.",
  ["Создаётся новая таблица R с внешними ключами к A и B (вместе они PK) + атрибуты связи R","Ключ B просто добавляется в таблицу A","A и B всегда сливаются в одну таблицу","Связь удаляется"]],
 [5,2,"Come si traduce una relazione 1:N (uno-a-molti) tra A (lato 1) e B (lato N)?","Как переводится связь один-ко-многим (1:N) между A (сторона 1) и B (сторона N)?",
  ["Si mette la chiave primaria di A come chiave esterna nella tabella B","Si mette la chiave primaria di B nella tabella A","Serve sempre una terza tabella obbligatoria","Si cancellano gli attributi di A"],
  "La FK va sempre dal lato «molti».","Внешний ключ ставится на стороне «многие».",
  "Ogni riga di B è legata a UNA sola riga di A, quindi basta aggiungere FK_A nella tabella B (e gli eventuali attributi della relazione).",
  "Каждая строка B связана ровно с одной строкой A, поэтому внешний ключ FK_A добавляют в таблицу B.",
  ["Первичный ключ A добавляется как внешний ключ в таблицу B","Первичный ключ B добавляется в таблицу A","Всегда нужна третья таблица","Атрибуты A удаляются"]],
 [6,2,"Una tabella con chiave primaria composta (A, B) ha un attributo C che dipende solo da A (A → C). Quale forma normale viola?","Таблица с составным ключом (A, B) содержит атрибут C, зависящий только от A (A → C). Какая нормальная форма нарушена?",
  ["2NF (dipendenza parziale dalla chiave)","1NF","Solo 5NF","Nessuna, è in BCNF"],
  "Dipendenza funzionale da una PARTE della chiave.","Функциональная зависимость от ЧАСТИ ключа.",
  "La 2NF vieta le dipendenze parziali di attributi non chiave da un sottoinsieme proprio della chiave candidata.",
  "2NF запрещает частичные зависимости неключевых атрибутов от части составного ключа.",
  ["2NF (частичная зависимость от ключа)","1NF","Только 5NF","Никакая, она в BCNF"]],
 [6,3,"Una tabella è in 3NF se per ogni dipendenza non banale X → Y vale…","Таблица находится в 3NF, если для каждой нетривиальной зависимости X → Y…",
  ["X è superchiave oppure Y è un attributo primo (appartiene a qualche chiave candidata)","X è sempre un attributo non chiave","Solo che non ci siano valori NULL","Solo che la chiave abbia 1 colonna"],
  "Rispetto alla BCNF, la 3NF ammette l'eccezione Y primo.","В отличие от BCNF, 3NF допускает исключение: Y входит в ключ.",
  "In BCNF si richiede che X sia SEMPRE superchiave. La 3NF accetta anche che ogni attributo di Y faccia parte di almeno una chiave candidata.",
  "В BCNF требуется, чтобы X всегда был суперключом. 3NF допускает, чтобы Y был первичным атрибутом.",
  ["X — суперключ либо Y — первичный атрибут (часть кандидатского ключа)","X всегда неключевой атрибут","Просто нет значений NULL","Ключ состоит из 1 столбца"]],
 [6,2,"In quale situazione una tabella viola la 1NF?","В каком случае таблица нарушает 1NF?",
  ["Quando una cella contiene un elenco/insieme di valori invece di un valore atomico","Quando ha una chiave esterna","Quando ha più di 10 colonne","Quando usa un indice B-tree"],
  "1NF = valori atomici in ogni cella.","1NF = атомарные значения в каждой ячейке.",
  "La prima forma normale impone che ogni dominio sia atomico (niente liste, array o gruppi ripetuti dentro una singola casella).",
  "Первая нормальная форма требует атомарности значений (никаких списков или массивов в одной ячейке).",
  ["Когда ячейка содержит список/множество значений вместо атомарного","Когда есть внешний ключ","Когда больше 10 столбцов","Когда используется индекс B-tree"]],
 [7,1,"Nell'acronimo ACID per le transazioni, cosa indica la lettera I (Isolation)?","В акрониме ACID для транзакций что означает буква I (Isolation)?",
  ["Transazioni eseguite in parallelo non devono interferire tra loro (effetto come esecuzione seriale)","I dati sono salvati su un solo disco","Ogni transazione fa sempre rollback","Solo un utente può collegarsi al DB"],
  "I = isolamento.","I = изолированность.",
  "A = Atomicità, C = Consistenza, I = Isolamento (niente anomalie tra transazioni concorrenti), D = Durabilità (dopo COMMIT i dati non si perdono).",
  "A = Атомарность, C = Согласованность, I = Изолированность, D = Долговечность.",
  ["Параллельные транзакции не мешают друг другу (эффект как при последовательном выполнении)","Данные хранятся на одном диске","Каждая транзакция всегда делает rollback","К БД может подключиться только 1 пользователь"]],
 [7,2,"Che cos'è l'anomalia di «dirty read» (lettura sporca)?","Что такое аномалия «грязного чтения» (dirty read)?",
  ["Una transazione T2 legge dati modificati da T1 che non ha ancora fatto COMMIT (e potrebbe fare ROLLBACK)","T1 legge due volte lo stesso dato e trova valori diversi","Due transazioni sovrascrivono lo stesso campo","Un indice viene cancellato"],
  "Leggere qualcosa che potrebbe «sparire».","Чтение данных, которые ещё могут откатиться.",
  "Se T1 scrive X=100, T2 legge X=100 e poi T1 fa ROLLBACK (tornando a X=50), T2 ha lavorato su un dato mai esistito realmente.",
  "Если T1 записала X=100, T2 прочитала 100, а потом T1 сделала ROLLBACK, T2 использовала несуществующие данные.",
  ["Транзакция T2 читает данные, изменённые T1 до её COMMIT (T1 может откатиться)","T1 дважды читает строку и видит разные значения","Две транзакции перезаписывают одно поле","Индекс удаляется"]],
 [7,2,"Uno schedule concorrente è conflict-serializable se e solo se…","Параллельное расписание conflict-serializable тогда и только тогда, когда…",
  ["Il suo grafo di precedenza (dei conflitti) è aciclico","Contiene solo operazioni di lettura","Tutte le transazioni fanno ROLLBACK","Ha al massimo due transazioni"],
  "Niente cicli = esiste un ordine seriale equivalente.","Нет циклов = существует эквивалентный последовательный порядок.",
  "Nel grafo dei conflitti si mette un arco Ti → Tj se Ti fa un'operazione in conflitto prima di Tj sullo stesso dato. L'assenza di cicli garantisce la conflict-serializability.",
  "В графе конфликтов проводят дугу Ti → Tj при конфликтующих операциях. Отсутствие циклов гарантирует conflict-serializability.",
  ["Его граф предшествования (конфликтов) не содержит циклов","Оно состоит только из чтений","Все транзакции делают ROLLBACK","В нём не более двух транзакций"]]
];
bdExtra.forEach(x=>q.push(x));

QUIZ.add({id:"bd",q});
})();
