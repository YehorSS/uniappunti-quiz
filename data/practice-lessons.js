// Each lesson has a bilingual title and tip, followed by code exercises.
// Exercise format: kind, code, accepted answers, explanation RU, explanation IT.
window.PRACTICE_LESSONS = {
  java: [
    ["Вывод", "Stampa", "println печатает значение и переводит строку.", "println stampa un valore e va a capo.", [
      ["output", 'System.out.println("Ciao");', ["Ciao"], "Кавычки обозначают строку и сами не печатаются.", "Le virgolette delimitano la stringa e non vengono stampate."],
      ["fill", 'System.out.___("Ciao");', ["println"], "println печатает строку целиком и добавляет перенос.", "println stampa la stringa e aggiunge un a capo.", ["Напечатай Ciao и перейди на новую строку.", "Stampa Ciao e vai a capo."]],
      ["output", 'System.out.print("A");\nSystem.out.println("B");', ["AB"], "После print курсор остаётся на той же строке.", "Dopo print il cursore resta sulla stessa riga."]
    ]],
    ["Переменные и числа", "Variabili e numeri", "int хранит целое число. Знак = записывает значение в переменную.", "int contiene un intero. Il segno = assegna un valore.", [
      ["fill", "___ punti = 4;", ["int"], "Число 4 можно хранить в int.", "Il numero 4 si può memorizzare in un int."],
      ["output", "int punti = 4;\npunti += 3;\nSystem.out.println(punti);", ["7"], "К старому значению 4 прибавляем 3.", "Sommiamo 3 al valore precedente 4."],
      ["output", "System.out.println(9 / 2);", ["4"], "При делении двух int дробная часть отбрасывается.", "La divisione tra interi tronca la parte frazionaria."]
    ]],
    ["Условия", "Condizioni", "if выполняет первую ветку, когда условие истинно. Иначе выполняется else.", "if esegue il primo ramo quando la condizione è vera. Altrimenti esegue else.", [
      ["choice", "int eta = 18;\nboolean entra = eta ___ 18;", [">=", ">", "<"], "18 нужно включить, поэтому используем >=.", "Bisogna includere 18, quindi si usa >=."],
      ["output", 'int n = 7;\nif (n % 2 == 0) System.out.println("pari");\nelse System.out.println("dispari");', ["dispari"], "Остаток 7 % 2 равен 1, поэтому срабатывает else.", "Il resto 7 % 2 vale 1, quindi si esegue else."],
      ["fill", 'boolean zero = n ___ 0;', ["=="], "Двойное равно сравнивает два значения.", "Il doppio uguale confronta due valori."]
    ]],
    ["Циклы", "Cicli", "В for сначала выполняется старт, затем перед каждым кругом проверяется условие.", "Nel for si parte dall'inizializzazione e si controlla la condizione prima di ogni giro.", [
      ["output", "for (int i = 1; i < 4; i++) System.out.print(i);", ["123"], "Выводим 1, 2, 3. На 4 условие ложно.", "Stampiamo 1, 2, 3. A 4 la condizione è falsa."],
      ["fill", "for (int i = 0; i < 3; ___) { /* … */ }", ["i++", "++i", "i += 1", "i = i + 1"], "После каждого круга нужно прибавить к i единицу.", "Dopo ogni giro bisogna incrementare i di uno.", ["Увеличь i на 1 после каждого круга.", "Aumenta i di 1 dopo ogni giro."]],
      ["output", "int s = 0;\nfor (int i = 1; i <= 3; i++) s += i;\nSystem.out.println(s);", ["6"], "Сумма после каждого круга: 1, 3, 6.", "La somma dopo ogni giro è 1, 3, 6."]
    ]],
    ["Массивы и методы", "Array e metodi", "Первый индекс массива — 0. Метод принимает значения и может вернуть результат.", "Il primo indice di un array è 0. Un metodo riceve valori e può restituire un risultato.", [
      ["output", "int[] a = {4, 8, 12};\nSystem.out.println(a[1]);", ["8"], "Индекс 1 означает второй элемент.", "L'indice 1 indica il secondo elemento."],
      ["fill", "static int doppio(int x) {\n    ___ x * 2;\n}", ["return"], "return передаёт вычисленное число обратно вызывающему коду.", "return restituisce il numero calcolato al chiamante."],
      ["output", "static int somma(int[] a) {\n    int s = 0;\n    for (int n : a) s += n;\n    return s;\n}\n// Nel main\nSystem.out.println(somma(new int[]{3, 2, 5}));", ["10"], "Цикл получает 3, 2, 5. Метод возвращает их сумму.", "Il ciclo visita 3, 2, 5. Il metodo restituisce la loro somma."]
    ]]
  ],
  rust: [
    ["Вывод", "Stampa", "Макрос println! печатает строку. {} вставляет значение.", "La macro println! stampa una riga. {} inserisce un valore.", [
      ["output", 'println!("Ciao");', ["Ciao"], "На экране только текст внутри кавычек.", "Si stampa solo il testo fra virgolette."],
      ["fill", '___!("Ciao");', ["println"], "println! печатает текст и добавляет перенос строки.", "println! stampa il testo e aggiunge un a capo.", ["Напечатай Ciao и перейди на новую строку.", "Stampa Ciao e vai a capo."]],
      ["output", 'println!("{}{}", 2, 5);', ["25"], "Первое {} заменяется на 2, второе на 5. Между ними нет пробела.", "Il primo {} diventa 2 e il secondo 5. Non c’è spazio in mezzo."]
    ]],
    ["Переменные", "Variabili", "let создаёт переменную. mut разрешает изменить её значение.", "let dichiara una variabile. mut ne consente la modifica.", [
      ["fill", "___ punti = 4;", ["let"], "let создаёт переменную с начальным значением 4.", "let dichiara la variabile con valore iniziale 4."],
      ["choice", "let ___ x = 4;\nx += 3;", ["mut", "const", "ref"], "Без mut изменить переменную после объявления нельзя.", "Senza mut non si può modificare la variabile dopo la dichiarazione."],
      ["output", 'let mut x = 4;\nx += 3;\nprintln!("{}", x);', ["7"], "Прибавляем 3 к исходным 4.", "Sommiamo 3 al valore iniziale 4."]
    ]],
    ["Условия", "Condizioni", "Условие if должно быть true или false. Ветки записываются в фигурных скобках.", "La condizione di if deve valere true o false. I rami si scrivono tra graffe.", [
      ["choice", "let entra = eta ___ 18;", [">=", ">", "<"], "18 должно входить в разрешённый диапазон.", "Anche 18 deve rientrare nell'intervallo consentito."],
      ["output", 'let n = 7;\nif n % 2 == 0 { println!("pari"); }\nelse { println!("dispari"); }', ["dispari"], "Остаток равен 1, поэтому выбираем else.", "Il resto vale 1, quindi scegliamo else."],
      ["output", 'let x = if 3 < 5 { 10 } else { 20 };\nprintln!("{}", x);', ["10"], "3 < 5 истинно, поэтому выражение if даёт 10.", "3 < 5 è vero, quindi l'espressione if produce 10."]
    ]],
    ["Циклы и массивы", "Cicli e array", "Диапазон a..b заканчивается перед b. Для включения b используй a..=b.", "L'intervallo a..b esclude b. Per includerlo si usa a..=b.", [
      ["output", 'for i in 1..4 { print!("{}", i); }', ["123"], "Диапазон содержит 1, 2, 3, но не 4.", "L'intervallo contiene 1, 2, 3 ed esclude 4."],
      ["fill", 'for i in 1___3 { print!("{}", i); }\n// 123', ["..="], "Две точки и равно включают последнюю границу.", "I due punti e l'uguale includono l'estremo finale."],
      ["output", 'let mut s = 0;\nfor n in [3, 2, 5] { s += n; }\nprintln!("{}", s);', ["10"], "Складываем три элемента по очереди.", "Sommiamo i tre elementi in ordine."]
    ]],
    ["Функции и владение", "Funzioni e ownership", "Передача String по значению перемещает владение. & позволяет передать ссылку.", "Passare una String per valore trasferisce la proprietà. & consente di passare un riferimento.", [
      ["output", 'fn doppio(n: i32) -> i32 { n * 2 }\n// In main\nprintln!("{}", doppio(4));', ["8"], "Последнее выражение без точки с запятой становится результатом.", "L'ultima espressione senza punto e virgola è il risultato."],
      ["fill", "fn mostra(s: &str) { println!(\"{}\", s); }\n// In main\nlet parola = String::from(\"ciao\");\nmostra(___parola);", ["&"], "Ссылка &parola даёт функции посмотреть строку, сохраняя владельца.", "Il riferimento &parola permette alla funzione di leggere la stringa lasciandone invariato il proprietario."],
      ["choice", 'let a = String::from("ciao");\nlet b = ___;\nprintln!("{} {}", a, b);', ["&a", "a", "drop(a)"], "&a одалживает строку. Выражение a само по себе переместило бы её в b.", "&a prende in prestito la stringa. a da solo ne trasferirebbe la proprietà a b."]
    ]]
  ],
  cpp: [
    ["Вывод", "Stampa", "std::cout << передаёт значение в поток вывода.", "std::cout << invia un valore al flusso di uscita.", [
      ["output", 'std::cout << "Ciao";', ["Ciao"], "Печатается текст внутри кавычек.", "Viene stampato il testo fra virgolette."],
      ["fill", 'std::cout ___ "Ciao";', ["<<"], "Два знака меньше направляют значение в cout.", "I due segni minore inviano il valore a cout."],
      ["output", 'std::cout << "A" << "B";', ["AB"], "Второе значение сразу следует за первым.", "Il secondo valore segue subito il primo."]
    ]],
    ["Переменные и числа", "Variabili e numeri", "int хранит целые числа. Знак = записывает значение.", "int contiene interi. Il segno = assegna un valore.", [
      ["fill", "___ punti = 4;", ["int"], "int подходит для целого числа 4.", "int va bene per l'intero 4."],
      ["output", "int punti = 4;\npunti += 3;\nstd::cout << punti;", ["7"], "4 + 3 = 7.", "4 + 3 = 7."],
      ["output", "std::cout << 9 / 2;", ["4"], "Оба операнда целые, поэтому дробная часть отбрасывается.", "Entrambi gli operandi sono interi, quindi la parte frazionaria viene troncata."]
    ]],
    ["Условия", "Condizioni", "Сравнение даёт true или false. if выбирает ветку по этому значению.", "Un confronto produce true o false. if sceglie il ramo in base al valore.", [
      ["choice", "bool entra = eta ___ 18;", [">=", ">", "<"], "Сравнение >= включает ровно 18.", "Il confronto >= include esattamente 18."],
      ["output", 'int n = 7;\nif (n % 2 == 0) std::cout << "pari";\nelse std::cout << "dispari";', ["dispari"], "Остаток 1. Ветка if пропускается.", "Il resto è 1. Il ramo if viene saltato."],
      ["fill", "bool zero = n ___ 0;", ["=="], "Для сравнения нужно ==. Одиночное = присваивает.", "Per confrontare serve ==. Un solo = assegna."]
    ]],
    ["Циклы", "Cicli", "Перед каждым кругом for проверяет условие, после круга меняет счётчик.", "for controlla la condizione prima di ogni giro e poi aggiorna il contatore.", [
      ["output", "for (int i = 1; i < 4; i++) std::cout << i;", ["123"], "На i = 4 условие уже ложно.", "Quando i vale 4, la condizione è già falsa."],
      ["fill", "for (int i = 0; i < 3; ___) { /* … */ }", ["i++", "++i", "i += 1", "i = i + 1"], "Счётчик должен расти на 1 после каждого круга.", "Il contatore deve aumentare di 1 dopo ogni giro.", ["Увеличь i на 1 после каждого круга.", "Aumenta i di 1 dopo ogni giro."]],
      ["output", "int s = 0;\nfor (int i = 1; i <= 3; i++) s += i;\nstd::cout << s;", ["6"], "Последовательно прибавляем 1, 2 и 3.", "Sommiamo nell'ordine 1, 2 e 3."]
    ]],
    ["Векторы и ссылки", "Vector e riferimenti", "std::vector хранит элементы по порядку. Ссылка & позволяет функции менять исходную переменную.", "std::vector conserva gli elementi in ordine. Un riferimento & permette di modificare la variabile originale.", [
      ["output", "std::vector<int> a{4, 8, 12};\nstd::cout << a[1];", ["8"], "Отсчёт начинается с 0, поэтому a[1] — второе число.", "Gli indici partono da 0, quindi a[1] è il secondo numero."],
      ["choice", "void aumenta(int___ x) { ++x; }\n// Modifica la variabile originale", ["&", "", "*"], "int& — ссылка на исходную переменную. С int функция получила бы копию.", "int& è un riferimento alla variabile originale. Con int la funzione riceverebbe una copia."],
      ["output", "int somma(const std::vector<int>& a) {\n    int s = 0;\n    for (int n : a) s += n;\n    return s;\n}\n// In main\nstd::cout << somma({3, 2, 5});", ["10"], "Вектор передаётся по ссылке для чтения. Функция складывает 3 + 2 + 5.", "Il vector viene passato per riferimento in lettura. La funzione somma 3 + 2 + 5."]
    ]]
  ]
};
