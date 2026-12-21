// Metodologie di Programmazione — generated exercises with computed answers and explanations.
(()=>{
const {r,int,pick,distinct,wrongs}=QUIZ.gen(2025),q=[];
const seen=new Set,add=(sec,lv,qi,qr,ok,wr,hi,hr,ei,er,oru)=>{if(seen.has(qi))return;seen.add(qi);q.push([sec,lv,qi,qr,[ok,...wr].map(String),hi,hr,ei,er,oru])}; // random draws can repeat
const times=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const num=(ok,c,min=-99)=>wrongs(ok,[...c,ok+1,ok-1,ok+2,ok-2,ok+3,ok+5].filter(x=>x>=min));
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const L=a=>"["+a.join(", ")+"]";
const C=s=>"`"+s+"`";

// ---- Stream pipelines
const OPS=[
 ()=>{const k=pick([2,3]);return{src:`filter(x -> x % ${k} == 0)`,f:a=>a.filter(x=>x%k===0),it:`tiene i multipli di ${k}`,ru:`оставляет кратные ${k}`}},
 ()=>{const k=int(2,7);return{src:`filter(x -> x > ${k})`,f:a=>a.filter(x=>x>k),it:`tiene i > ${k}`,ru:`оставляет > ${k}`}},
 ()=>{const k=pick([2,3,10]);return{src:`map(x -> x * ${k})`,f:a=>a.map(x=>x*k),it:`moltiplica per ${k}`,ru:`умножает на ${k}`}},
 ()=>{const k=int(1,5);return{src:`map(x -> x + ${k})`,f:a=>a.map(x=>x+k),it:`aggiunge ${k}`,ru:`прибавляет ${k}`}},
 ()=>({src:"distinct()",f:a=>[...new Set(a)],it:"toglie i duplicati",ru:"убирает повторы"}),
 ()=>({src:"sorted()",f:a=>a.slice().sort((x,y)=>x-y),it:"ordina crescente",ru:"сортирует по возрастанию"}),
 ()=>{const k=int(2,4);return{src:`limit(${k})`,f:a=>a.slice(0,k),it:`tiene i primi ${k}`,ru:`оставляет первые ${k}`}}];
const TERM=[
 ()=>({src:"count()",f:a=>a.length,it:"conta",ru:"считает"}),
 ()=>({src:"reduce(0, Integer::sum)",f:a=>a.reduce((x,y)=>x+y,0),it:"somma partendo da 0",ru:"суммирует, начиная с 0"}),
 ()=>({src:"toList()",f:a=>L(a),it:"raccoglie in una lista",ru:"собирает в список"}),
 ()=>{const k=int(3,9);return{src:`anyMatch(x -> x > ${k})`,f:a=>a.some(x=>x>k),it:`c'è almeno un elemento > ${k}?`,ru:`есть ли хоть один > ${k}?`}},
 ()=>{const k=int(0,4);return{src:`allMatch(x -> x > ${k})`,f:a=>a.every(x=>x>k),it:`tutti > ${k}?`,ru:`все > ${k}?`}}];
times(75,t=>{const src=Array.from({length:int(5,7)},()=>int(1,9)),nOps=t<20?1:t<50?2:3,ops=Array.from({length:nOps},()=>pick(OPS)()),term=pick(TERM)();
 let cur=src;const st=[[`Sorgente: ${L(src)}`,`Источник: ${L(src)}`]];
 for(const o of ops){cur=o.f(cur);st.push([`.${o.src} → ${o.it}: ${L(cur)}`,`.${o.src} → ${o.ru}: ${L(cur)}`])}
 const res=term.f(cur),ok=String(res);
 const alt=[term.f(src),term.f(ops.slice(0,-1).reduce((a,o)=>o.f(a),src))].map(String);
 let wr;if(typeof res==="boolean")wr=[String(!res),"Errore di compilazione","Optional.empty"];
 else if(typeof res==="number")wr=num(res,alt.map(Number).filter(x=>x!==res),0);
 else{const arr=cur.slice();wr=wrongs(ok,[...alt,L(arr.slice().reverse()),L(src),L(arr.slice(1)),L(arr.concat(arr[0]??0)),L(sh(arr)),L(sh(src))])}
 const code=`List.of(${src.join(", ")}).stream()${ops.map(o=>"."+o.src).join("")}.${term.src}`;
 add(8,nOps,`Risultato di ${C(code)}?`,`Результат ${C(code)}?`,ok,wr,
  `Applica le operazioni una alla volta, poi la terminale.`,`Применяй операции по одной, потом завершающую.`,
  `${st.map(s=>s[0]).join("\n")}\n.${term.src} → ${term.it}: ${ok}.`,`${st.map(s=>s[1]).join("\n")}\n.${term.src} → ${term.ru}: ${ok}.`,
  typeof res==="boolean"?[ok,String(!res),"Ошибка компиляции","Optional.empty"]:undefined)});

// ---- overloading resolution
const OVL=[["5","f(int)",["5 è un int: corrispondenza esatta.","5 — int: точное совпадение."]],["5.0","f(double)",["5.0 è un double: esatto.","5.0 — double: точное совпадение."]],
 ["'a'","f(int)",["char non ha un metodo suo: si allarga (widening) a int, che è più specifico di double.","Для char нет своего метода: расширяется (widening) до int, он конкретнее double."]],
 ["5L","f(double)",["long non può diventare int; si allarga a double (widening) → f(double).","long нельзя превратить в int; расширяется до double (widening) → f(double)."]],
 ["5.0f","f(double)",["float si allarga a double → f(double).","float расширяется до double → f(double)."]],
 ["\"ciao\"","f(Object)",["String non è int né double; è un Object (sottotipo) → f(Object).","String — не int и не double; это Object (подтип) → f(Object)."]],
 ["Integer.valueOf(5)","f(Object)",["Nella prima fase Java non fa unboxing: Integer è sottotipo di Object → f(Object).","На первом этапе Java не делает распаковку: Integer — подтип Object → f(Object)."]],
 ["(short) 3","f(int)",["short si allarga a int → f(int) (più specifico di double).","short расширяется до int → f(int) (конкретнее double)."]],
 ["new int[]{1}","f(Object)",["Un array è un Object → f(Object).","Массив — это Object → f(Object)."]],
 ["3 + 2.0","f(double)",["int + double = double → f(double).","int + double = double → f(double)."]]];
OVL.forEach(([arg,ok,ex])=>add(2,ok==="f(Object)"&&arg.includes("Integer")?3:2,`Una classe ha i metodi f(int), f(double), f(Object). Quale viene chiamato da f(${arg})?`,`В классе есть методы f(int), f(double), f(Object). Какой вызовется для f(${arg})?`,ok,
 ["f(int)","f(double)","f(Object)","Errore: ambiguo"].filter(x=>x!==ok).slice(0,3),`Il compilatore sceglie in base al tipo statico dell'argomento.`,`Компилятор выбирает по статическому типу аргумента.`,
 `${ex[0]} (L'overloading si risolve in compilazione.)`,`${ex[1]} (Overloading решается при компиляции.)`,[ok,...["f(int)","f(double)","f(Object)","Ошибка: неоднозначно"].filter(x=>x!==ok).slice(0,3)]));

// ---- polymorphism / static / fields
const POLY=[
 ["Animale a = new Cane(); a.verso()","\"Bau\"",["Metodo d'istanza ridefinito: decide il tipo reale (Cane).","Переопределённый метод экземпляра: решает реальный тип (Cane)."]],
 ["Animale a = new Animale(); a.verso()","\"...\"",["L'oggetto è proprio un Animale.","Объект — именно Animale."]],
 ["Cane c = new Cane(); c.verso()","\"Bau\"",["Tipo reale Cane.","Реальный тип Cane."]],
 ["Animale a = new Cane(); a.nome","\"animale\"",["I campi NON sono polimorfici: conta il tipo dichiarato della variabile (Animale).","Поля НЕ полиморфны: важен объявленный тип переменной (Animale)."]],
 ["Cane c = new Cane(); c.nome","\"cane\"",["Variabile di tipo Cane → campo di Cane.","Переменная типа Cane → поле Cane."]],
 ["Animale a = new Cane(); a.tipo()  // tipo() è static","\"animale\"",["I metodi static non si ridefiniscono (si nascondono): conta il tipo dichiarato.","static-методы не переопределяются (скрываются): важен объявленный тип."]],
 ["Cane c = new Cane(); ((Animale) c).verso()","\"Bau\"",["Il cast cambia il tipo dichiarato, non l'oggetto: il metodo è comunque quello di Cane.","Приведение меняет объявленный тип, а не объект: метод всё равно из Cane."]],
 ["Animale a = new Cane(); a.descrivi()  // descrivi() non ridefinito chiama verso()","\"Bau\"",["descrivi() è di Animale ma chiama verso(), che è polimorfico: dentro this è un Cane.","descrivi() из Animale, но вызывает verso(), а он полиморфен: внутри this — Cane."]]];
POLY.forEach(([code,ok,ex],t)=>add(1,t<3?1:3,`class Animale { String nome = "animale"; String verso() { return "..."; } static String tipo() { return "animale"; } String descrivi() { return verso(); } }\nclass Cane extends Animale { String nome = "cane"; @Override String verso() { return "Bau"; } static String tipo() { return "cane"; } }\nValore di ${C(code.split("  //")[0])}${code.includes("//")?" ("+code.split("// ")[1]+")":""}?`,
 `class Animale { String nome = "animale"; String verso() { return "..."; } static String tipo() { return "animale"; } String descrivi() { return verso(); } }\nclass Cane extends Animale { String nome = "cane"; @Override String verso() { return "Bau"; } static String tipo() { return "cane"; } }\nЗначение ${C(code.split("  //")[0])}?`,
 ok,['"Bau"','"..."','"animale"','"cane"',"Errore di compilazione"].filter(x=>x!==ok).slice(0,3),`Metodi d'istanza: tipo reale. Campi e static: tipo dichiarato.`,`Методы экземпляра: реальный тип. Поля и static: объявленный тип.`,ex[0],ex[1]));

// ---- HashSet size
times(14,t=>{const pts=Array.from({length:int(4,6)},()=>[int(1,3),int(1,2)]),kind=t%3;const distinctN=new Set(pts.map(p=>p.join(","))).size;
 const ok=kind===1?pts.length:distinctN;const descr=[["record Punto(int x, int y)","record (equals e hashCode generati)","record (equals и hashCode создаются)"],["class Punto senza equals/hashCode","classe senza equals/hashCode (identità)","класс без equals/hashCode (сравнение по ссылке)"],["class Punto con equals e hashCode su x e y","equals e hashCode ridefiniti su x, y","equals и hashCode переопределены по x, y"]][kind];
 add(3,kind===1?3:2,`${descr[0]}. Si fa set.add(new Punto(…)) per ${pts.map(p=>`(${p})`).join(", ")} in un HashSet vuoto. set.size()?`,`${descr[0]}. В пустой HashSet делают set.add(new Punto(…)) для ${pts.map(p=>`(${p})`).join(", ")}. set.size()?`,ok,
  num(ok,[pts.length,distinctN].filter(x=>x!==ok),0),`Come decide l'HashSet se due oggetti sono uguali?`,`Как HashSet решает, что два объекта равны?`,
  kind===1?`Senza equals/hashCode vale l'identità: ogni new crea un oggetto diverso, quindi tutti i ${pts.length} vengono inseriti, anche quelli con le stesse coordinate.`:`${descr[1]}: punti con le stesse coordinate sono uguali e il set li tiene una volta. Coordinate diverse: ${[...new Set(pts.map(p=>`(${p})`))].join(", ")} → ${ok}.`,
  kind===1?`Без equals/hashCode сравнение по ссылке: каждый new — новый объект, поэтому все ${pts.length} добавятся, даже с одинаковыми координатами.`:`${descr[2]}: точки с одинаковыми координатами равны, set хранит их один раз. Разные координаты: ${[...new Set(pts.map(p=>`(${p})`))].join(", ")} → ${ok}.`)});

// ---- lambda → functional interface
const LAM=[["x -> x * x","Function<Integer, Integer>"],["s -> s.length()","Function<String, Integer>"],["x -> x % 2 == 0","Predicate<Integer>"],["s -> s.isEmpty()","Predicate<String>"],["x -> System.out.println(x)","Consumer<Object>"],["() -> new ArrayList<String>()","Supplier<List<String>>"],["() -> 42","Supplier<Integer>"],["(a, b) -> a + b","BinaryOperator<Integer>"],["(a, b) -> a.compareTo(b)","Comparator<String>"],["() -> System.out.println(\"ciao\")","Runnable"],["(a, b) -> Math.max(a, b)","BinaryOperator<Integer>"],["p -> p.eta() >= 18","Predicate<Persona>"],["p -> p.nome()","Function<Persona, String>"],["s -> System.err.println(s)","Consumer<String>"]];
const KIND=t=>t.split("<")[0];
const IF=["Function","Predicate","Consumer","Supplier","BinaryOperator","Comparator","Runnable"];
const WHY={Function:["prende un valore e ne restituisce un altro (R apply(T))","принимает значение и возвращает другое (R apply(T))"],Predicate:["prende un valore e restituisce boolean (boolean test(T))","принимает значение и возвращает boolean (boolean test(T))"],Consumer:["prende un valore e non restituisce niente (void accept(T))","принимает значение и ничего не возвращает (void accept(T))"],Supplier:["non prende niente e restituisce un valore (T get())","ничего не принимает и возвращает значение (T get())"],BinaryOperator:["prende due valori dello stesso tipo e ne restituisce uno dello stesso tipo","принимает два значения одного типа и возвращает такого же типа"],Comparator:["prende due valori e restituisce un int (int compare(T, T))","принимает два значения и возвращает int (int compare(T, T))"],Runnable:["non prende niente e non restituisce niente (void run())","ничего не принимает и ничего не возвращает (void run())"]};
LAM.forEach(([l,ok],t)=>{const k=KIND(ok),wr=sh(IF.filter(x=>x!==k&&!(k==="BinaryOperator"&&x==="Comparator"&&false))).slice(0,3);
 add(7,t<7?1:2,`A quale interfaccia funzionale si può assegnare la lambda ${C(l)}?`,`Какому функциональному интерфейсу можно присвоить lambda ${C(l)}?`,ok,wr,`Quanti parametri? Cosa restituisce?`,`Сколько параметров? Что возвращает?`,
  `${C(l)} ${WHY[k][0]} → ${ok}.`,`${C(l)} ${WHY[k][1]} → ${ok}.`)});

// ---- method reference ↔ lambda
const MR=[["Integer::parseInt","s -> Integer.parseInt(s)",["metodo statico","статический метод"]],["System.out::println","x -> System.out.println(x)",["metodo di un oggetto preciso (System.out)","метод конкретного объекта (System.out)"]],["String::length","s -> s.length()",["metodo dell'oggetto che arriva come parametro","метод объекта, пришедшего параметром"]],["ArrayList::new","() -> new ArrayList<>()",["costruttore","конструктор"]],["String::toUpperCase","s -> s.toUpperCase()",["metodo dell'oggetto che arriva","метод пришедшего объекта"]],["Integer::sum","(a, b) -> Integer.sum(a, b)",["metodo statico con due parametri","статический метод с двумя параметрами"]],["Persona::nome","p -> p.nome()",["accessor del record, sull'oggetto che arriva","метод-аксессор record у пришедшего объекта"]],["Math::abs","x -> Math.abs(x)",["metodo statico","статический метод"]],["String::compareTo","(a, b) -> a.compareTo(b)",["metodo del primo parametro, con il secondo come argomento","метод первого параметра, второй — аргумент"]]];
MR.forEach(([m,l,k],t)=>{const wr=sh(MR.filter(x=>x[0]!==m).map(x=>x[1])).slice(0,3);
 add(7,t<4?2:3,`Quale lambda è equivalente al method reference ${C(m)}?`,`Какая lambda эквивалентна method reference ${C(m)}?`,l,wr,`Il method reference chiama solo quel metodo.`,`Method reference только вызывает этот метод.`,
  `${C(m)} è un riferimento a ${k[0]}: equivale a ${C(l)}.`,`${C(m)} — ссылка на ${k[1]}: равна ${C(l)}.`)});

// ---- concept matching from tables
const SMELL=[["Codice duplicato","Extract Method"],["Metodo lungo","Extract Method"],["God Class","Extract Class"],["Lista di parametri lunga","Raggruppare i parametri in un oggetto"],["Catene di if/switch su instanceof","Polimorfismo"],["Feature Envy","Move Method"],["Magic Numbers","Costante con nome"],["Primitive Obsession","Piccola classe o record dedicato"],["Codice morto","Eliminarlo"]];
const CURE_RU={"Extract Method":"Extract Method","Extract Class":"Extract Class","Raggruppare i parametri in un oggetto":"Объединить параметры в объект","Polimorfismo":"Полиморфизм","Move Method":"Move Method","Costante con nome":"Именованная константа","Piccola classe o record dedicato":"Маленький класс или record","Eliminarlo":"Удалить"};
SMELL.forEach(([s,c])=>{const wr=sh([...new Set(SMELL.map(x=>x[1]).filter(x=>x!==c))]).slice(0,3);
 add(5,1,`Code smell «${s}»: refactoring tipico?`,`Code smell «${s}»: типичный рефакторинг?`,c,wr,`Guarda la tabella dei code smells.`,`Вспомни таблицу code smells.`,
  `«${s}» → ${c}. Il refactoring cambia la struttura senza cambiare il comportamento.`,`«${s}» → ${CURE_RU[c]}. Рефакторинг меняет структуру, не меняя поведения.`,[CURE_RU[c],...wr.map(x=>CURE_RU[x])])});
const SOL=[["Fattura calcola il totale, si salva nel database e stampa il PDF.","S – Single Responsibility",["Tre motivi diversi per cambiare nella stessa classe.","Три разные причины для изменения в одном классе."]],
 ["Per ogni nuova forma bisogna aggiungere un if in area(Object f).","O – Open/Closed",["Si modifica codice esistente invece di estenderlo.","Правят существующий код вместо расширения."]],
 ["Quadrato extends Rettangolo e setBase cambia anche l'altezza.","L – Liskov Substitution",["Il figlio non si comporta come il padre.","Потомок ведёт себя не как родитель."]],
 ["StampanteSemplice deve implementare scansiona() e inviaFax() vuoti.","I – Interface Segregation",["Interfaccia troppo grande.","Слишком большой интерфейс."]],
 ["ServizioOrdini fa new MySqlDatabase() nel proprio campo.","D – Dependency Inversion",["Dipende da una classe concreta invece che da un'interfaccia.","Зависит от конкретного класса, а не от интерфейса."]],
 ["ContoVincolato.preleva() lancia UnsupportedOperationException.","L – Liskov Substitution",["Il figlio rompe la promessa del padre.","Потомок нарушает обещание родителя."]],
 ["La classe Report legge dati, li formatta in HTML e li invia per email.","S – Single Responsibility",["Troppe responsabilità.","Слишком много ответственностей."]],
 ["Un'interfaccia Animale con vola(), nuota(), corri() implementata da Cane.","I – Interface Segregation",["Cane è costretto a implementare vola().","Cane вынужден реализовать vola()."]],
 ["Il controller crea direttamente new EmailSmtpSender() per mandare notifiche.","D – Dependency Inversion",["Legato all'implementazione concreta.","Привязан к конкретной реализации."]],
 ["switch (tipoPagamento) da modificare per ogni nuovo metodo di pagamento.","O – Open/Closed",["Nuovo tipo = modifica del codice vecchio.","Новый тип = правка старого кода."]]];
const PR=["S – Single Responsibility","O – Open/Closed","L – Liskov Substitution","I – Interface Segregation","D – Dependency Inversion"];
SOL.forEach(([d,ok,ex])=>add(4,2,`Quale principio SOLID viene violato? ${d}`,`Какой принцип SOLID нарушен? ${d}`,ok,sh(PR.filter(x=>x!==ok)).slice(0,3),`Una responsabilità? Estensione? Sostituibilità? Interfacce piccole? Astrazioni?`,`Одна ответственность? Расширение? Подстановка? Маленькие интерфейсы? Абстракции?`,`${ex[0]} → ${ok}.`,`${ex[1]} → ${ok}.`));
const PAT=[["Avvisare tutti gli iscritti quando lo stato di un oggetto cambia.","Observer"],["Scegliere a runtime tra algoritmi intercambiabili dietro un'interfaccia.","Strategy"],["Garantire che esista una sola istanza di una classe.","Singleton"],["Aggiungere comportamento a un oggetto avvolgendolo in un altro.","Decorator"],["Trattare in modo uniforme un albero di parti e intero.","Composite"],["Creare oggetti tramite un metodo senza legarsi alla classe concreta.","Factory Method"],["Separare dati, visualizzazione e gestione degli input.","MVC"],["Nascondere il modo di salvare i dati dietro un'interfaccia.","DAO / Repository"]];
const PATRU=["Оповещать всех подписчиков при изменении состояния объекта.","Выбирать во время работы между взаимозаменяемыми алгоритмами за интерфейсом.","Гарантировать единственный экземпляр класса.","Добавить поведение объекту, обернув его другим.","Единообразно работать с деревом частей и целого.","Создавать объекты методом, не привязываясь к конкретному классу.","Разделить данные, отображение и обработку ввода.","Спрятать способ сохранения данных за интерфейсом."];
PAT.forEach(([d,ok],i)=>add(14,2,`Quale pattern? ${d}`,`Какой паттерн? ${PATRU[i]}`,ok,sh(PAT.map(x=>x[1]).filter(x=>x!==ok)).slice(0,3),`Ricorda la tabella dei pattern.`,`Вспомни таблицу паттернов.`,`${ok}: ${d} Serve a risolvere esattamente questo problema senza duplicare codice.`,`${ok}: ${PATRU[i]} Этот паттерн решает именно эту задачу без жёсткой привязки и дублирования.`));
const LAY=[["in colonna, dall'alto in basso","в столбик, сверху вниз","VBox"],["in riga, da sinistra a destra","в строку, слева направо","HBox"],["cinque zone: top, bottom, left, right, center","пять зон: top, bottom, left, right, center","BorderPane"],["tabella di righe e colonne","таблица из строк и столбцов","GridPane"],["uno sopra l'altro","один поверх другого","StackPane"],["in fila andando a capo quando finisce lo spazio","по порядку с переносом на новую строку","FlowPane"],["ancorati ai bordi a distanze fisse","привязаны к краям на заданных расстояниях","AnchorPane"]];
LAY.forEach(([it,ru,ok])=>add(13,1,`Quale Layout Pane dispone i nodi ${it}?`,`Какой Layout Pane расставляет узлы ${ru}?`,ok,sh(LAY.map(x=>x[2]).filter(x=>x!==ok)).slice(0,3),`Pensa al nome.`,`Подумай о названии.`,`${ok} è il contenitore JavaFX che dispone i nodi ${it}.`,`${ok} — это контейнер JavaFX, который расставляет элементы ${ru}.`));
const EXC=[["IOException","checked"],["FileNotFoundException","checked"],["SQLException","checked"],["InterruptedException","checked"],["NullPointerException","unchecked"],["IllegalArgumentException","unchecked"],["ArithmeticException","unchecked"],["ArrayIndexOutOfBoundsException","unchecked"],["NumberFormatException","unchecked"],["IllegalStateException","unchecked"],["ClassCastException","unchecked"],["UnsupportedOperationException","unchecked"]];
EXC.forEach(([e,k])=>add(10,2,`${e} è checked o unchecked?`,`${e} — checked или unchecked?`,k==="checked"?"Checked: va catturata o dichiarata con throws":"Unchecked (RuntimeException): dichiararla non è obbligatorio",
 k==="checked"?["Unchecked (RuntimeException): dichiararla non è obbligatorio","È un Error della JVM","Non è un'eccezione"]:["Checked: va catturata o dichiarata con throws","È un Error della JVM","Non è un'eccezione"],
 `Situazione esterna o errore del programma?`,`Внешняя ситуация или ошибка программы?`,
 k==="checked"?`${e} descrive un problema esterno al programma (I/O, database, interruzione): il compilatore obbliga a gestirla.`:`${e} estende RuntimeException: indica un errore del programma, il compilatore non obbliga a dichiararla.`,
 k==="checked"?`${e} описывает внешнюю проблему (ввод-вывод, база, прерывание): компилятор требует обработать.`:`${e} наследует RuntimeException: ошибка программы, объявлять не обязательно.`,
 k==="checked"?["Checked: поймать или объявить через throws","Unchecked (RuntimeException): объявлять не обязательно","Error JVM","Не исключение"]:["Unchecked (RuntimeException): объявлять не обязательно","Checked: поймать или объявить через throws","Error JVM","Не исключение"]));

// ---- Expr trees
function expr(d){if(d===0||r()<.3)return r()<.6?{t:"Num",v:int(1,9)}:{t:"Var",v:pick(["x","y"])};return{t:pick(["Add","Mul"]),l:expr(d-1),rr:expr(d-1)}}
const show=e=>e.t==="Num"?`new Num(${e.v})`:e.t==="Var"?`new Var("${e.v}")`:`new ${e.t}(${show(e.l)}, ${show(e.rr)})`;
const math=e=>e.t==="Num"?String(e.v):e.t==="Var"?e.v:`(${math(e.l)} ${e.t==="Add"?"+":"·"} ${math(e.rr)})`;
const ev=(e,env)=>e.t==="Num"?e.v:e.t==="Var"?env[e.v]:e.t==="Add"?ev(e.l,env)+ev(e.rr,env):ev(e.l,env)*ev(e.rr,env);
times(22,t=>{const e=expr(t<8?2:3);if(e.t==="Num"||e.t==="Var")return;const env={x:int(1,5),y:int(1,5)},ok=ev(e,env);
 const swapped=JSON.parse(JSON.stringify(e),(k,v)=>v&&v.t==="Add"?{...v,t:"Mul"}:v&&v.t==="Mul"?{...v,t:"Add"}:v);
 add(9,t<8?2:3,`Con il NumericEvaluator del corso, env = {x=${env.x}, y=${env.y}}: quanto vale evaluate(${show(e)})?`,`NumericEvaluator из курса, env = {x=${env.x}, y=${env.y}}: чему равно evaluate(${show(e)})?`,ok+".0",
  num(ok,[ev(swapped,env),ev(e,{x:env.y,y:env.x})],0).map(x=>x+".0"),`Scrivi l'espressione matematica e calcola dall'interno.`,`Запиши математическое выражение и считай изнутри.`,
  `L'albero corrisponde a ${math(e)}. evaluate è ricorsivo: Num → valore, Var → env, Add → somma dei figli, Mul → prodotto.\nCon x = ${env.x}, y = ${env.y}: ${ok}.0.`,
  `Дерево соответствует ${math(e)}. evaluate рекурсивный: Num → значение, Var → env, Add → сумма детей, Mul → произведение.\nПри x = ${env.x}, y = ${env.y}: ${ok}.0.`)});

// ---- signatures
const SIG=[["public static int somma(int a, int b)","somma(int, int)"],["void stampa(String testo)","stampa(String)"],["private double media(int[] v, boolean pesata)","media(int[], boolean)"],["String nome()","nome()"],["protected List<String> cerca(String chiave, int max)","cerca(String, int)"],["boolean equals(Object o)","equals(Object)"],["void put(K key, V value)","put(K, V)"],["static <T> T primo(List<T> lista)","primo(List<T>)"]];
SIG.forEach(([d,ok])=>{const name=ok.split("(")[0],params=ok.slice(name.length);const ret=d.replace(/^(public |private |protected )?(static )?(<T> )?/,"").split(" ")[0];
 add(2,1,`Signature del metodo ${C(d)}?`,`Signature метода ${C(d)}?`,ok,wrongs(ok,[`${ret} ${ok}`,d.replace(/^(public |private |protected )?(static )?(<T> )?/,"").replace(/ \w+\)/,")").replace(/ \w+,/g,","),name+"()",`${name}${params.replace(/[A-Za-z<>\[\]]+/g,"x")}`,`${name}(${d.match(/\(([^)]*)\)/)[1]})`,`${name}(int)`,`${name}(Object)`,`${ret} ${name}`]),
  `Nome + tipi dei parametri.`,`Имя + типы параметров.`,`Signature = nome + tipi dei parametri in ordine: ${ok}. Non contano ${ret==="void"?"il tipo di ritorno void":`il tipo di ritorno ${ret}`}, i modificatori e i nomi dei parametri.`,
  `Signature = имя + типы параметров по порядку: ${ok}. Не входят тип возврата (${ret}), модификаторы и имена параметров.`)});

// ---- Targeted exam enhancements for thin sections (§6 Generics, §11 Concorrenza, §12 XML/DOM/SAX, §14 Design pattern, §15 Testing)
const mpExtra=[
 [6,2,"In Java, che cosa indica il wildcard limitato `List<? extends Number>` (PECS)?","В Java что означает ограниченный wildcard `List<? extends Number>` (PECS)?",
  ["Una lista da cui si possono LEGGERE elementi come Number (producer), ma non aggiungere nuovi oggetti arbitrari","Una lista in cui si può inserire qualsiasi String","Una lista vuota permanente","Un sinonimo di List<Object>"],
  "Producer Extends, Consumer Super.","Producer Extends, Consumer Super.",
  "Con `? extends Number` la lista è un produttore: sai che ogni elemento letto è almeno un Number, ma non puoi aggiungervi un Double perché potrebbe essere una List<Integer>.",
  "С `? extends Number` список — продюсер: читать можно как Number, но нельзя добавлять элементы (неизвестен точный подтип).",
  ["Список для ЧТЕНИЯ как Number (producer), куда нельзя добавлять произвольные объекты","Список, куда можно добавить любую String","Постоянно пустой список","Синоним List<Object>"]],
 [6,2,"Che cos'è la type erasure nei generics di Java?","Что такое type erasure (стирание типов) в generics Java?",
  ["Il compilatore controlla i tipi generici a compile-time e li rimuove nel bytecode (sostituendoli con Object o il bound)","Java cancella le variabili locali a runtime","I generics esistono solo in JavaScript","Rende tutti i numeri float"],
  "A runtime `List<String>` e `List<Integer>` hanno la stessa classe.","Во время выполнения `List<String>` и `List<Integer>` имеют один класс.",
  "Per retrocompatibilità, i parametri di tipo vengono verificati dal compilatore ma eliminati nel bytecode: per questo non si può scrivere `new T()` o `x instanceof List<String>`.",
  "Для обратной совместимости параметры типов проверяются компилятором и стираются в байткоде, поэтому нельзя написать `new T()`.",
  ["Компилятор проверяет типы и стирает их в байткоде (Object или bound)","Java удаляет локальные переменные","Generics есть только в JS","Все числа становятся float"]],
 [11,2,"In Java, quale problema risolve `synchronized` su un metodo o blocco critico?","В Java какую проблему решает `synchronized` на методе или блоке?",
  ["Garantisce mutua esclusione (solo un thread alla volta acquisisce il monitor) e visibilità delle modifiche","Rende il codice 10 volte più veloce","Elimina la possibilità di deadlock","Crea automaticamente nuovi thread"],
  "Monitor intrinseco sull'oggetto.","Встроенный монитор объекта.",
  "Solo un thread alla volta può entrare in una sezione sincronizzata sullo stesso oggetto (monitor), evitando race condition su dati condivisi.",
  "Только один поток одновременно может войти в синхронизированный блок на одном объекте, предотвращая состояние гонки.",
  ["Гарантирует взаимное исключение (монитор) и видимость изменений","Ускоряет код в 10 раз","Исключает deadlock","Автоматически создаёт потоки"]],
 [11,2,"Che cosa fa `executor.submit(task)` in `java.util.concurrent`?","Что делает `executor.submit(task)` в `java.util.concurrent`?",
  ["Invia il task a un pool di thread e restituisce un `Future` per ottenere il risultato","Esegue sempre il task nel thread main bloccando tutto","Cancella i thread esistenti","Scrive il task su file XML"],
  "Permette di riutilizzare thread e raccogliere il risultato in modo asincrono.","Позволяет переиспользовать потоки и получить результат асинхронно.",
  "Un `ExecutorService` gestisce un pool di thread riutilizzabili; `submit` restituisce un `Future<T>` su cui chiamare `.get()`.",
  "`ExecutorService` управляет пулом потоков, а `submit` возвращает `Future<T>` для получения результата через `.get()`.",
  ["Отправляет задачу в пул потоков и возвращает `Future`","Всегда выполняет задачу в main","Удаляет потоки","Пишет задачу в XML"]],
 [12,2,"Qual è la differenza principale tra un parser XML DOM e uno SAX?","В чём главное отличие XML-парсера DOM от SAX?",
  ["DOM carica l'intero documento come albero in RAM; SAX è basato su eventi (streaming) e usa pochissima memoria","SAX permette di modificare facilmente l'albero XML in RAM","DOM è sempre più veloce su file da 10 GB","Non c'è alcuna differenza"],
  "Albero in memoria vs lettura a eventi.","Дерево в памяти против потоковых событий.",
  "DOM è comodo per navigare e modificare file piccoli/medi ma occupa molta RAM. SAX legge il file sequenzialmente emettendo eventi (startElement, endElement) ed è ideale per file molto grandi.",
  "DOM строит всё дерево в памяти (удобно менять, но дорого по RAM). SAX читает потоково с событиями (идеально для больших файлов).",
  ["DOM грузит весь документ деревом в RAM; SAX читает потоково через события","SAX легко редактирует дерево","DOM быстрее на 10 ГБ","Разницы нет"]],
 [14,2,"Quale design pattern GoF permette di aggiungere nuove operazioni a una gerarchia di classi senza modificare le classi stesse?","Какой паттерн GoF позволяет добавлять новые операции к иерархии классов, не меняя сами классы?",
  ["Visitor","Singleton","Factory Method","Facade"],
  "Usa il double dispatch (`accept` / `visit`).","Использует двойную диспетчеризацию (`accept` / `visit`).",
  "Il pattern Visitor separa gli algoritmi dalla struttura degli oggetti su cui operano: aggiungere una nuova operazione richiede solo una nuova classe Visitor.",
  "Visitor отделяет операции от структуры объектов: чтобы добавить операцию, достаточно написать новый класс Visitor."],
 [14,1,"Quale design pattern garantisce che una classe abbia una sola istanza e fornisce un punto di accesso globale?","Какой паттерн гарантирует наличие единственного экземпляра класса и глобальную точку доступа к нему?",
  ["Singleton","Observer","Strategy","Adapter"],
  "Costruttore privato + metodo statico `getInstance()`.","Приватный конструктор + статический метод `getInstance()`.",
  "Singleton limita l'istanziazione a un solo oggetto. È utile per configurazioni/logger, ma va usato con cautela perché introduce stato globale e complica i test.",
  "Singleton ограничивает число экземпляров до одного; применять осторожно из-за глобального состояния и сложности тестирования."],
 [15,1,"In JUnit 5, quale annotazione marca un metodo che deve essere eseguito PRIMA di ogni singolo metodo `@Test`?","В JUnit 5 какая аннотация помечает метод, выполняемый ПЕРЕД каждым `@Test`?",
  ["@BeforeEach","@BeforeAll","@AfterEach","@Disabled"],
  "Serve a preparare uno stato pulito per ciascun test.","Нужна, чтобы готовить чистое состояние перед каждым тестом.",
  "`@BeforeEach` gira prima di ogni test (isolando i test tra loro). `@BeforeAll` (statico) gira una sola volta prima di tutti i test della classe.",
  "`@BeforeEach` запускается перед каждым тестом для изоляции; `@BeforeAll` — один раз перед всеми тестами класса."],
 [15,2,"In JUnit 5, come si verifica che una chiamata `calc.div(1, 0)` lanci `ArithmeticException`?","В JUnit 5 как проверить, что вызов `calc.div(1, 0)` выбрасывает `ArithmeticException`?",
  ["assertThrows(ArithmeticException.class, () -> calc.div(1, 0))","assertEquals(ArithmeticException, calc.div(1, 0))","assertTrue(calc.div(1, 0))","assertNull(calc.div(1, 0))"],
  "Passi la classe dell'eccezione e una lambda.","Передаётся класс исключения и лямбда.",
  "`assertThrows` esegue la lambda e supera il test solo se viene lanciata l'eccezione attesa (o una sua sottoclasse).",
  "`assertThrows` выполняет лямбду и засчитывает тест, только если выброшено ожидаемое исключение."]
];
mpExtra.forEach(x=>q.push(x));

QUIZ.add({id:"mp",q});
})();
