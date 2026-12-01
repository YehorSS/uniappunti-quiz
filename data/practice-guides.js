// A worked example precedes each topic. Text is RU, then IT.
window.PRACTICE_GUIDES = {
  java: [
    ['System.out.print("Hi");\nSystem.out.println(2 + 3);', [
      ["Первая строка печатает Hi и остаётся на той же строке.", "La prima istruzione stampa Hi e resta sulla stessa riga."],
      ["Сначала считаем 2 + 3 = 5. println печатает 5 сразу после Hi.", "Prima calcoliamo 2 + 3 = 5. println stampa 5 subito dopo Hi."]
    ], "Hi5"],
    ['int x = 6;\nx += 4;\nSystem.out.println(x);', [
      ["Запиши x = 6. Знак += означает «прибавь к тому, что там уже есть».", "Scrivi x = 6. Il segno += aggiunge al valore già presente."],
      ["После второй строки x = 6 + 4 = 10. Последняя строка печатает x.", "Dopo la seconda riga x = 6 + 4 = 10. L’ultima riga stampa x."]
    ], "10"],
    ['int x = 5;\nif (x > 7) System.out.println("A");\nelse System.out.println("B");', [
      ["Подставь 5 вместо x. Вопрос «5 больше 7?» даёт false.", "Sostituisci x con 5. Alla domanda «5 è maggiore di 7?» rispondi no."],
      ["Пропусти ветку if и выполни только else.", "Salta il ramo if ed esegui solo else."]
    ], "B"],
    ['for (int i = 2; i < 5; i++) System.out.print(i);', [
      ["Начни с i = 2. Пока i меньше 5, сначала печатай i, потом прибавляй 1.", "Parti da i = 2. Finché i è minore di 5, stampa i e poi aggiungi 1."],
      ["Успеваем напечатать 2, 3 и 4. На i = 5 условие уже ложно. print не ставит пробелы.", "Stampiamo 2, 3 e 4. A i = 5 la condizione è falsa. print non mette spazi."]
    ], "234"],
    ['static int doppio(int x) { return x * 2; }\n// main\nint[] a = {3, 5, 7};\nSystem.out.println(doppio(a[1]));', [
      ["Индексы списка идут 0, 1, 2. Индекс 1 — второе число, 5.", "Gli indici sono 0, 1, 2. L’indice 1 è il secondo numero, 5."],
      ["Передай 5 в doppio вместо x. return отдаёт 5 × 2 = 10.", "Passa 5 a doppio al posto di x. return restituisce 5 × 2 = 10."]
    ], "10"]
  ],
  rust: [
    ['println!("{}-{}", 4, 6);', [
      ["Иди по фигурным скобкам слева направо. В первую подставь 4, во вторую 6.", "Leggi le graffe da sinistra a destra. Inserisci 4 nelle prime e 6 nelle seconde."],
      ["Дефис написан прямо в строке, поэтому останется между числами.", "Il trattino è nella stringa e rimane tra i due numeri."]
    ], "4-6"],
    ['let mut x = 6;\nx += 4;\nprintln!("{}", x);', [
      ["Начни с x = 6. Слово mut разрешает позже изменить x.", "Parti da x = 6. mut consente di modificare x in seguito."],
      ["x += 4 даёт 6 + 4 = 10. Подставь 10 в {}.", "x += 4 dà 6 + 4 = 10. Inserisci 10 in {}."]
    ], "10"],
    ['let x = if 5 > 7 { 10 } else { 20 };\nprintln!("{}", x);', [
      ["5 > 7 — ложь. Значит, фигурные скобки первой ветки пропускаем.", "5 > 7 è falso. Salta le graffe del primo ramo."],
      ["Число из else становится значением x. Теперь x = 20.", "Il numero in else diventa il valore di x. Ora x = 20."]
    ], "20"],
    ['for i in 2..5 { print!("{}", i); }', [
      ["Диапазон начинается с 2. Запись .. означает, что крайнее 5 не входит.", "L’intervallo parte da 2. Con .. il 5 finale è escluso."],
      ["Печатаем 2, 3, 4 подряд. С ..= последняя граница вошла бы тоже.", "Stampiamo 2, 3, 4 di seguito. Con ..= anche l’ultimo estremo sarebbe incluso."]
    ], "234"],
    ['fn mostra(s: &str) { println!("{}", s); }\n// main\nlet parola = String::from("ciao");\nmostra(&parola);\nprintln!("{}", parola);', [
      ["&parola — ссылка на строку. Функция читает её через ссылку и печатает ciao.", "&parola è un riferimento. La funzione legge la stringa e stampa ciao."],
      ["Владельцем остаётся parola. Поэтому после вызова её ещё можно напечатать.", "parola resta proprietaria. Dopo la chiamata la puoi ancora stampare."]
    ], "ciao\nciao"]
  ],
  cpp: [
    ['std::cout << "Hi" << 2 + 3;', [
      ["Первое << отправляет текст Hi в вывод.", "Il primo << manda il testo Hi in uscita."],
      ["2 + 3 считаем как 5. Второе << печатает 5 сразу после Hi.", "Calcola 2 + 3 come 5. Il secondo << stampa 5 subito dopo Hi."]
    ], "Hi5"],
    ['int x = 6;\nx += 4;\nstd::cout << x;', [
      ["Запиши x = 6. x += 4 значит x = x + 4.", "Scrivi x = 6. x += 4 significa x = x + 4."],
      ["Получаем 6 + 4 = 10. cout печатает новое значение.", "Otteniamo 6 + 4 = 10. cout stampa il nuovo valore."]
    ], "10"],
    ['int x = 5;\nif (x > 7) std::cout << "A";\nelse std::cout << "B";', [
      ["Сравни x с 7. Здесь 5 > 7 — ложь.", "Confronta x con 7. Qui 5 > 7 è falso."],
      ["Пропусти печать A и выполни печать B из else.", "Salta la stampa di A ed esegui la stampa di B nel ramo else."]
    ], "B"],
    ['for (int i = 2; i < 5; ++i) std::cout << i;', [
      ["Поставь i = 2. Каждый раз сначала сравни i с 5.", "Imposta i = 2. Prima di ogni giro confronta i con 5."],
      ["Печатаем 2, 3 и 4. После печати 4 счётчик станет 5, и цикл остановится.", "Stampiamo 2, 3 e 4. Dopo il 4 il contatore diventa 5 e il ciclo termina."]
    ], "234"],
    ['void aumenta(int& x) { x += 2; }\n// main\nstd::vector<int> a{3, 5, 7};\naumenta(a[1]);\nstd::cout << a[1];', [
      ["Индекс 1 — второй элемент. Сейчас там 5.", "L’indice 1 indica il secondo elemento. Ora vale 5."],
      ["int& означает ссылку на сам элемент. Функция меняет его с 5 на 7.", "int& è un riferimento all’elemento stesso. La funzione lo cambia da 5 a 7."]
    ], "7"]
  ]
};
