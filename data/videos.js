// Curated YouTube video tutorials and targeted topic searches (RU / IT).
// Direct watch?v= links are verified; yt() builds a targeted YouTube search that never 404s.
(() => {
  const yt = q => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
  globalThis.QUIZ_VIDEOS = {
    onlycamUrl: "https://onlycam.it/en/degree-programs/1-informatica",
    subjects: {
      arch: {
        general: [
          ["Архитектура ЭВМ и процессора — курс лекций", "Architettura degli elaboratori — lezioni", yt("архитектура компьютера процессор кэш конвейер лекции")],
          ["Neso Academy: Computer Organization & Architecture", "Neso Academy: Computer Organization & Architecture", yt("Neso Academy Computer Organization and Architecture")]
        ],
        sections: {
          5: [["Кэш-память: прямое и ассоциативное отображение (задачи)", "Cache diretta e associativa — esercizi svolti", yt("кэш память прямое ассоциативное отображение разбор задач")]],
          7: [
            ["3Blue1Brown: Коды Хэмминга (часть 1, наглядно)", "3Blue1Brown: Hamming codes part 1", "https://www.youtube.com/watch?v=X8jsijhllIA"],
            ["3Blue1Brown: Коды Хэмминга (часть 2)", "3Blue1Brown: Hamming codes part 2", "https://www.youtube.com/watch?v=b3NxrZOu_CE"]
          ],
          12: [["Конвейер команд (Pipeline) и конфликты — разбор", "Pipeline e hazard — architettura elaboratori", yt("конвейер инструкций pipeline процессор разбор")]]
        }
      },
      asd: {
        general: [
          ["Ulbi TV: Алгоритмы и структуры данных (от А до Я)", "Algoritmi e Strutture Dati — corso completo", yt("Ulbi TV алгоритмы и структуры данных курс")],
          ["CS Center / ИТМО: лекции по алгоритмам", "Abdul Bari: Algorithms playlist", yt("Computer Science Center алгоритмы и структуры данных лекции")]
        ],
        sections: {
          1: [["О-большое и асимптотика простыми словами", "Notazione O-grande e complessità", yt("асимптотика O большое сложность алгоритмов простыми словами")]],
          3: [["Сортировки (MergeSort, QuickSort, HeapSort) визуально", "Algoritmi di ordinamento spiegati", yt("алгоритмы сортировки quicksort mergesort heapsort разбор")]],
          5: [["AVL-деревья и повороты по шагам", "Alberi AVL e rotazioni passo per passo", yt("AVL дерево балансировка повороты пример")]],
          7: [["Графы: BFS, DFS, Дейкстра, Краскал, Прим", "Grafi: BFS, DFS, Dijkstra, MST", yt("алгоритм дейкстры bfs dfs краскал прим разбор")]]
        }
      },
      bd: {
        general: [
          ["SQL с нуля: JOIN, GROUP BY, HAVING, подзапросы", "SQL da zero: JOIN, GROUP BY, HAVING", yt("SQL JOIN GROUP BY HAVING подзапросы урок с нуля")],
          ["Нормализация баз данных (1NF, 2NF, 3NF, BCNF)", "Normalizzazione database (1NF, 2NF, 3NF, BCNF)", yt("нормализация баз данных 1NF 2NF 3NF простыми словами")]
        ],
        sections: {
          2: [["Реляционная алгебра: выборка, проекция, join", "Algebra relazionale — esercizi svolti", yt("реляционная алгебра базы данных примеры")]],
          4: [["ER-диаграммы (модель Сущность-Связь) — разбор", "Modello Entità-Relazione (E-R) esercizi", yt("ER диаграмма модель сущность связь базы данных")]],
          6: [["Функциональные зависимости и нормальные формы", "Dipendenze funzionali e forme normali", yt("функциональные зависимости BCNF 3NF нормализация")]]
        }
      },
      fi: {
        general: [
          ["Теория автоматов, регулярки и машина Тьюринга", "Automi, grammatiche e Macchina di Turing", yt("конечные автоматы DFA регулярные выражения машина Тьюринга")],
          ["Neso Academy: Theory of Computation", "Neso Academy: Theory of Computation", yt("Neso Academy Theory of Computation DFA Turing Machine")]
        ],
        sections: {
          2: [["Машина Тьюринга — как работает и примеры задач", "Macchina di Turing — esercizi svolti", yt("машина Тьюринга объяснение примеры задач")]],
          3: [["Вычислимость, теорема Райса, r.e. множества", "Calcolabilità, teorema di Rice, insiemi r.e.", yt("теорема Райса перечислимые разрешимые множества")]],
          4: [["Конечные автоматы (DFA/NFA) и грамматики Хомского", "Automi DFA e grammatiche di Chomsky", yt("DFA конечные автоматы грамматики Хомского разбор")]]
        }
      },
      mp: {
        general: [
          ["Java Core & ООП, SOLID, паттерны — разбор", "Java OOP, SOLID, Stream e Design Pattern", yt("Java ООП полиморфизм Stream API SOLID уроки")],
          ["Java Stream API и лямбда-выражения на примерах", "Java Lambda e Stream API spiegati", yt("Java Stream API lambda выражения примеры")]
        ],
        sections: {
          4: [["Принципы SOLID на понятных примерах", "Principi SOLID spiegati con esempi", yt("принципы SOLID на простых примерах Java")]],
          6: [["Java Generics (wildcard, extends, super)", "Java Generics spiegati semplice", yt("Java Generics wildcards extends super объяснение")]],
          8: [["Java Stream API: filter, map, reduce, collect", "Java Stream API tutorial", yt("Java Stream API filter map reduce collect урок")]]
        }
      },
      ps: {
        general: [
          ["StatQuest: статистика и вероятность наглядно", "StatQuest: probabilità e statistica", yt("StatQuest probability statistics clearly explained")],
          ["Теория вероятностей и статистика — разбор задач", "Probabilità e Statistica — esercizi svolti", yt("теория вероятностей статистика разбор задач с нуля")]
        ],
        sections: {
          2: [["Комбинаторика: перестановки, размещения, сочетания", "Calcolo combinatorio: permutazioni e combinazioni", yt("комбинаторика перестановки размещения сочетания как отличить")]],
          3: [
            ["3Blue1Brown: Теорема Байеса (визуально)", "3Blue1Brown: Bayes theorem", "https://www.youtube.com/watch?v=HZGCoVF3YvM"],
            ["Формула полной вероятности и Байеса — задачи", "Teorema di Bayes — esercizi", yt("формула полной вероятности и Байеса разбор задач")]
          ],
          4: [["Биномиальное, Пуассона и нормальное распределение", "Distribuzione binomiale, Poisson e normale", yt("биномиальное распределение Пуассона нормальное распределение задачи")]],
          5: [["Доверительные интервалы — пошаговый разбор", "Intervalli di confidenza — esercizi svolti", yt("доверительный интервал статистика разбор задач")]],
          6: [["Проверка статистических гипотез и p-value", "Test di ipotesi e p-value spiegati", yt("проверка гипотез p-value статистика простыми словами")]]
        }
      },
      reti: {
        general: [
          ["Андрей Созыкин: курс «Компьютерные сети»", "Reti di calcolatori — corso completo", yt("Андрей Созыкин Компьютерные сети")],
          ["Введение в сетевые технологии: OSI, TCP/IP, устройства", "Introduzione alle reti: OSI e TCP/IP", "https://www.youtube.com/watch?v=sOugUcc9UvY"]
        ],
        sections: {
          2: [
            ["Андрей Созыкин: Модель OSI (все 7 уровней)", "Modello OSI spiegato (7 livelli)", "https://www.youtube.com/watch?v=9g02v7X05hw"],
            ["Сетевые модели OSI и TCP/IP — отличия", "Modelli OSI e TCP/IP a confronto", "https://www.youtube.com/watch?v=F3X7wFwQz9U"]
          ],
          5: [["Расчёт подсетей IPv4 (Subnetting и VLSM) по шагам", "Subnetting IPv4 e VLSM — esercizi svolti", yt("расчет подсетей IPv4 маска подсети VLSM разбор")]],
          7: [["TCP vs UDP, рукопожатие, порты — объяснение", "TCP vs UDP e porte di rete", yt("TCP и UDP разница тройное рукопожатие порты")]]
        }
      },
      ro: {
        general: [
          ["Наталия Назаренко: Симплекс-метод и ЛП по шагам", "Ricerca Operativa: metodo del simplesso", yt("Наталия Назаренко симплекс метод линейное программирование")],
          ["Линейное программирование: графический метод и двойственность", "Programmazione lineare: metodo grafico e dualità", yt("линейное программирование графический метод двойственная задача")]
        ],
        sections: {
          1: [["Графический метод решения задач ЛП", "Metodo grafico programmazione lineare", yt("графический метод линейного программирования пример решения")]],
          4: [["Симплекс-метод: пошаговый разбор таблицы", "Metodo del simplesso esercizio svolto", yt("симплекс метод пошаговый разбор задачи таблица")]],
          6: [["Двойственность в ЛП и теорема дополняющей нежёсткости", "Dualità e scarti complementari ricerca operativa", yt("двойственная задача линейного программирования разбор")]]
        }
      },
      so: {
        general: [
          ["Операционные системы: процессы, планирование, память", "Sistemi Operativi — lezioni ed esercizi", yt("операционные системы планирование процессов виртуальная память deadlock")],
          ["Neso Academy: Operating Systems", "Neso Academy: Operating Systems", yt("Neso Academy Operating Systems")]
        ],
        sections: {
          3: [["Планирование CPU: FCFS, SJF, SRTF, Round Robin", "Scheduling CPU: FCFS, SJF, SRTF, Round Robin", yt("планирование процессов FCFS SJF SRTF Round Robin Гант")]],
          4: [["Семафоры, мьютексы, синхронизация потоков", "Semafori e sincronizzazione processi", yt("семафоры мьютексы синхронизация процессов ОС")]],
          5: [["Deadlock и алгоритм банкира — разбор примера", "Deadlock e algoritmo del banchiere esercizi", yt("алгоритм банкира deadlock разбор задачи")]],
          6: [["Виртуальная память, страницы, FIFO / LRU / OPT", "Paginazione, FIFO, LRU, OPT esercizi", yt("замещение страниц FIFO LRU OPT виртуальная память задачи")]]
        }
      },
      prog: {
        general: [
          ["Основы программирования: циклы, массивы, рекурсия", "Programmazione di base: cicli, array, ricorsione", yt("основы программирования циклы массивы функции рекурсия с нуля")]
        ]
      },
      sw: {
        general: [
          ["Инженерия ПО: требования, тестирование, CI/CD", "Ingegneria del Software: requisiti, testing, CI", yt("тестирование классы эквивалентности граничные значения CI CD")]
        ]
      },
      lc: {
        general: [
          ["Компиляторы: лексер, парсер, AST, семантика", "Compilatori: lexer, parser, AST", yt("как работают компиляторы лексер парсер AST")]
        ]
      },
      pap: {
        general: [
          ["Функциональное программирование: map, filter, fold", "Programmazione funzionale: map, filter, fold", yt("функциональное программирование чистые функции map filter reduce")]
        ]
      }
    },
    practice: {
      java: {
        general: [
          ["Java с нуля — полный курс для начинающих", "Java da zero — corso per principianti", yt("Java с нуля полный курс для начинающих")]
        ],
        topics: {
          0: [["Java: вывод в консоль (print vs println)", "Java: System.out.print e println", yt("Java System.out.println print урок")]],
          1: [["Java: переменные, типы данных и арифметика", "Java: variabili e tipi primitivi", yt("Java переменные типы данных int деление урок")]],
          2: [["Java: условия if / else и операторы сравнения", "Java: if else condizioni", yt("Java if else условия операторы урок")]],
          3: [["Java: циклы for и while на примерах", "Java: cicli for e while", yt("Java цикл for while разбор примеров")]],
          4: [["Java: массивы и методы (return)", "Java: array e metodi", yt("Java массивы и методы return урок")]]
        }
      },
      rust: {
        general: [
          ["Rust с нуля — курс для начинающих", "Rust da zero — corso per principianti", yt("Rust с нуля курс для начинающих")]
        ],
        topics: {
          0: [["Rust: println! и форматирование строк", "Rust: macro println! e formattazione", yt("Rust println форматирование урок")]],
          1: [["Rust: переменные let и mut", "Rust: variabili let e mut", yt("Rust переменные let mut урок")]],
          2: [["Rust: условия if / else как выражения", "Rust: espressioni if else", yt("Rust условия if else урок")]],
          3: [["Rust: циклы for и диапазоны .. / ..=", "Rust: cicli for e intervalli", yt("Rust циклы for диапазоны массивы урок")]],
          4: [["Rust: Ownership (владение) и ссылки & простыми словами", "Rust: ownership e borrowing spiegati", yt("Rust ownership borrowing ссылки владение простыми словами")]]
        }
      },
      cpp: {
        general: [
          ["C++ с нуля — структурированный курс (Selfedu и др.)", "C++ da zero — corso per principianti", yt("C++ с нуля полный курс для начинающих")]
        ],
        topics: {
          0: [["C++: std::cout и вывод текста", "C++: std::cout e output", yt("C++ cout ввод вывод урок")]],
          1: [["C++: переменные, int и целочисленное деление", "C++: variabili e divisione intera", yt("C++ переменные арифметика деление урок")]],
          2: [["C++: условия if / else и логические операторы", "C++: condizioni if else", yt("C++ if else условия урок")]],
          3: [["C++: циклы for и while на примерах", "C++: cicli for e while", yt("C++ цикл for while урок")]],
          4: [["C++: std::vector и ссылки (int&)", "C++: std::vector e riferimenti int&", yt("C++ vector и ссылки передача по ссылке урок")]]
        }
      }
    }
  };
})();
