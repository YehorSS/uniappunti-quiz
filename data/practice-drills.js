// Deterministic diverse exercises: mixes output, fill, and choice with step-by-step RU/IT traces.
// Stable order keeps practice sets reproducible and check.js verifies 500 unique code snippets per language.
(() => {
  const snippets = {
    java: {
      print: x => "System.out.println(" + x + ");",
      inline: x => "System.out.print(" + x + ");",
      variable: (n, x) => "int " + n + " = " + x + ";",
      loop: (start, end, body) => "for (int i = " + start + "; i < " + end + "; i++) {\n    " + body + "\n}",
      array: values => "int[] v = {" + values.join(", ") + "};"
    },
    rust: {
      print: x => 'println!("{}", ' + x + ");",
      inline: x => 'print!("{}", ' + x + ");",
      variable: (n, x, mut) => "let " + (mut ? "mut " : "") + n + " = " + x + ";",
      loop: (start, end, body) => "for i in " + start + ".." + end + " {\n    " + body + "\n}",
      array: values => "let v = [" + values.join(", ") + "];"
    },
    cpp: {
      print: x => "std::cout << (" + x + ") << '\\n';",
      inline: x => "std::cout << (" + x + ");",
      variable: (n, x) => "int " + n + " = " + x + ";",
      loop: (start, end, body) => "for (int i = " + start + "; i < " + end + "; ++i) {\n    " + body + "\n}",
      array: values => "std::vector<int> v{" + values.join(", ") + "};"
    }
  };

  const output = (code, answer, ru, it) => ["output", code, [String(answer)], ru, it];
  const fill = (code, answers, ru, it, goalRu, goalIt) => ["fill", code, answers, ru, it, [goalRu, goalIt]];
  const choice = (code, answers, ru, it, goalRu, goalIt) => ["choice", code, answers, ru, it, [goalRu, goalIt]];

  function topic0(id, n) {
    const { print, inline } = snippets[id];
    const a = n + 3;
    const b = (n % 7) + 2;
    const k = n % 10;
    const tags = ["code", "lab", "unit", "task", "step", "run", "out", "box", "msg", "row"];
    const tag = tags[n % tags.length];

    if (k === 0) {
      return output(
        print(JSON.stringify(tag + "-" + a)),
        tag + "-" + a,
        `1) Кавычки обозначают строковый литерал и сами не печатаются.\n2) На экран выведется ровно содержимое внутри кавычек: ${tag}-${a}.`,
        `1) Le virgolette delimitano la stringa e non vengono stampate.\n2) In uscita compare esattamente: ${tag}-${a}.`
      );
    }
    if (k === 1) {
      return output(
        inline(JSON.stringify(tag)) + "\n" + print(a),
        tag + a,
        `1) Первая команда печатает ${tag} БЕЗ переноса строки.\n2) Вторая печатает ${a} сразу вплотную на той же строке → ${tag}${a}.`,
        `1) La prima stampa scrive ${tag} SENZA andare a capo.\n2) La seconda stampa ${a} subito dopo sulla stessa riga → ${tag}${a}.`
      );
    }
    if (k === 2) {
      return output(
        print(JSON.stringify(tag)) + "\n" + print(a),
        tag + "\n" + a,
        `1) Первая команда печатает ${tag} и переводит курсор на новую строку.\n2) Вторая печатает ${a} уже на второй строке.`,
        `1) La prima stampa scrive ${tag} e va a capo.\n2) La seconda scrive ${a} sulla riga successiva.`
      );
    }
    if (k === 3) {
      return output(
        print(`${a} + ${b} * 2`),
        a + b * 2,
        `1) Сначала выполняется умножение (приоритет выше сложения): ${b} × 2 = ${b * 2}.\n2) Потом сложение: ${a} + ${b * 2} = ${a + b * 2}.`,
        `1) Prima la moltiplicazione (ha precedenza sulla somma): ${b} × 2 = ${b * 2}.\n2) Poi la somma: ${a} + ${b * 2} = ${a + b * 2}.`
      );
    }
    if (k === 4) {
      if (id === "java") {
        return output(
          `System.out.println("${tag}" + ${a} + ${b});`,
          `${tag}${a}${b}`,
          `1) В Java оператор + вычисляется слева направо.\n2) "${tag}" + ${a} становится строкой "${tag}${a}".\n3) "${tag}${a}" + ${b} склеивается в "${tag}${a}${b}" (числа не складываются!).`,
          `1) In Java + si valuta da sinistra a destra.\n2) "${tag}" + ${a} diventa la stringa "${tag}${a}".\n3) "${tag}${a}" + ${b} concatena in "${tag}${a}${b}" (i numeri non si sommano!).`
        );
      }
      if (id === "rust") {
        return output(
          `println!("{}:{}={}", "${tag}", ${a}, ${a + b});`,
          `${tag}:${a}=${a + b}`,
          `1) Подставляем аргументы в фигурные скобки {} слева направо: "${tag}", ${a}, ${a + b}.\n2) Двоеточие и знак = остаются на месте → ${tag}:${a}=${a + b}.`,
          `1) Sostituiamo gli argomenti nelle {} da sinistra a destra: "${tag}", ${a}, ${a + b}.\n2) Due punti e = restano nel testo → ${tag}:${a}=${a + b}.`
        );
      }
      return output(
        `std::cout << "${tag}=" << (${a} + ${b}) << "!";`,
        `${tag}=${a + b}!`,
        `1) Первый << печатает "${tag}=".\n2) Скобки (${a} + ${b}) дают ${a + b}.\n3) Последний << дописывает "!" без переноса → ${tag}=${a + b}!.`,
        `1) Il primo << stampa "${tag}=".\n2) (${a} + ${b}) vale ${a + b}.\n3) L'ultimo << aggiunge "!" → ${tag}=${a + b}!.`
      );
    }
    if (k === 5) {
      if (id === "java") {
        return output(
          `System.out.println(${a} + ${b} + "${tag}");`,
          `${a + b}${tag}`,
          `1) Слева стоят два числа: сначала выполняется сложение ${a} + ${b} = ${a + b}.\n2) Затем число ${a + b} склеивается со строкой "${tag}" → ${a + b}${tag}.`,
          `1) A sinistra ci sono due numeri: prima si somma ${a} + ${b} = ${a + b}.\n2) Poi ${a + b} si concatena con "${tag}" → ${a + b}${tag}.`
        );
      }
      if (id === "rust") {
        return output(
          `println!("{1}-{0}", ${a}, "${tag}");`,
          `${tag}-${a}`,
          `1) В Rust {0} — первый аргумент (${a}), а {1} — второй ("${tag}").\n2) Они переставлены местами, поэтому выведется ${tag}-${a}.`,
          `1) In Rust {0} è il primo argomento (${a}), {1} è il secondo ("${tag}").\n2) L'ordine è invertito, quindi stampa ${tag}-${a}.`
        );
      }
      return output(
        `std::cout << ${a} << "\\n" << ${b};`,
        `${a}\n${b}`,
        `1) Сначала печатается ${a}.\n2) Спецсимвол "\\n" переводит вывод на новую строку.\n3) На новой строке печатается ${b}.`,
        `1) Prima stampa ${a}.\n2) "\\n" manda a capo.\n3) Sulla riga nuova stampa ${b}.`
      );
    }
    if (k === 6) {
      const code = id === "java" ? `System.out.___("${tag}${a}");\nSystem.out.println(${b});`
        : id === "rust" ? `___!("${tag}${a}");\nprintln!("{}", ${b});`
        : `std::cout ___ "${tag}${a}" << ${b};`;
      const ans = id === "java" ? ["print"] : id === "rust" ? ["print"] : ["<<"];
      return fill(
        code,
        ans,
        id === "cpp"
          ? `В C++ оператор << направляет данные в поток std::cout.`
          : `Нужна команда print (без ln), чтобы после "${tag}${a}" НЕ было переноса строки.`,
        id === "cpp"
          ? `In C++ l'operatore << invia i dati al flusso std::cout.`
          : `Serve print (senza ln) per NON andare a capo dopo "${tag}${a}".`,
        id === "cpp" ? `Направь "${tag}${a}" в поток вывода.` : `Напечатай "${tag}${a}" и ${b} на ОДНОЙ строке.`,
        id === "cpp" ? `Invia "${tag}${a}" al flusso di uscita.` : `Stampa "${tag}${a}" e ${b} sulla STESSA riga.`
      );
    }
    if (k === 7) {
      const code = id === "java" ? `System.out.___("${tag}"); // ${a}\nSystem.out.println(${b});`
        : id === "rust" ? `___!("${tag}"); // ${a}\nprintln!("{}", ${b});`
        : `std::cout << "${tag}" << ___ << ${b}; // ${a}`;
      const opts = id === "java" ? ["println", "print", "read"]
        : id === "rust" ? ["println", "print", "format"]
        : ["'\\n'", "' '", "0"];
      return choice(
        code,
        opts,
        `Чтобы ${b} оказалось на новой строке, после "${tag}" нужен перевод строки (${opts[0]}).`,
        `Per stampare ${b} a capo serve un a capo dopo "${tag}" (${opts[0]}).`,
        `Сделай так, чтобы "${tag}" и ${b} вывелись на ДВУХ разных строках.`,
        `Fai in modo che "${tag}" e ${b} escano su DUE righe diverse.`
      );
    }
    if (k === 8) {
      return output(
        inline(a) + "\n" + inline(JSON.stringify("-")) + "\n" + print(b),
        `${a}-${b}`,
        `1) Первые две команды не переносят строку: выводится ${a}, затем "-".\n2) Третья дописывает ${b} в ту же строку → ${a}-${b}.`,
        `1) Le prime due stampe non vanno a capo: esce ${a}, poi "-".\n2) La terza aggiunge ${b} sulla stessa riga → ${a}-${b}.`
      );
    }
    return output(
      print(`(${a} + ${b}) * 2`),
      (a + b) * 2,
      `1) Скобки выполняются первыми: ${a} + ${b} = ${a + b}.\n2) Умножаем результат на 2: ${a + b} × 2 = ${(a + b) * 2}.`,
      `1) Le parentesi hanno precedenza: ${a} + ${b} = ${a + b}.\n2) Moltiplichiamo per 2: ${a + b} × 2 = ${(a + b) * 2}.`
    );
  }

  function topic1(id, n) {
    const { print, variable } = snippets[id];
    const a = n + 5;
    const b = (n % 6) + 2;
    const c = (n % 4) + 2;
    const k = n % 10;

    if (k === 0) {
      const op = ["+=", "-=", "*="][n % 3];
      const sym = ["+", "−", "×"][n % 3];
      const val = [a + b, a - b, a * b][n % 3];
      return output(
        `${variable("x", a, true)}\nx ${op} ${b};\n${print("x")}`,
        val,
        `1) Сначала x = ${a}.\n2) x ${op} ${b} — сокращение для x = x ${sym} ${b} → ${a} ${sym} ${b} = ${val}.\n3) Печатаем ${val}.`,
        `1) All'inizio x = ${a}.\n2) x ${op} ${b} equivale a x = x ${sym} ${b} → ${a} ${sym} ${b} = ${val}.\n3) Si stampa ${val}.`
      );
    }
    if (k === 1) {
      const q = Math.trunc(a / b);
      return output(
        `${variable("a", a)}\n${variable("b", b)}\n${print("a / b")}`,
        q,
        `1) Оба числа a = ${a} и b = ${b} — целые.\n2) При целочисленном делении ${a} / ${b} = ${(a / b).toFixed(2)} дробная часть отбрасывается (без округления вверх!) → ${q}.`,
        `1) Sia a = ${a} sia b = ${b} sono interi.\n2) La divisione intera ${a} / ${b} = ${(a / b).toFixed(2)} tronca la parte decimale → ${q}.`
      );
    }
    if (k === 2) {
      const rem = a % b;
      return output(
        `${variable("a", a)}\n${variable("b", b)}\n${print("a % b")}`,
        rem,
        `1) Оператор % возвращает ОСТАТОК от деления.\n2) ${a} = ${b} × ${Math.trunc(a / b)} + ${rem}, значит остаток равен ${rem}.`,
        `1) L'operatore % calcola il RESTO della divisione.\n2) ${a} = ${b} × ${Math.trunc(a / b)} + ${rem}, quindi il resto è ${rem}.`
      );
    }
    if (k === 3) {
      const x1 = a;
      const y1 = x1 + b;
      const x2 = y1 - c;
      return output(
        `${variable("x", x1, true)}\n${variable("y", `x + ${b}`)}\nx = y - ${c};\n${print("x")}`,
        x2,
        `1) x = ${x1}.\n2) y = x + ${b} = ${x1} + ${b} = ${y1}.\n3) x перезаписывается: x = y − ${c} = ${y1} − ${c} = ${x2}.`,
        `1) x = ${x1}.\n2) y = x + ${b} = ${x1} + ${b} = ${y1}.\n3) x viene aggiornato: x = y − ${c} = ${y1} − ${c} = ${x2}.`
      );
    }
    if (k === 4) {
      const res = a + b * c;
      return output(
        `${variable("x", `${a} + ${b} * ${c}`)}\n${print("x")}`,
        res,
        `1) Умножение выполняется раньше сложения: ${b} × ${c} = ${b * c}.\n2) Складываем: ${a} + ${b * c} = ${res}.`,
        `1) La moltiplicazione viene prima della somma: ${b} × ${c} = ${b * c}.\n2) Sommiamo: ${a} + ${b * c} = ${res}.`
      );
    }
    if (k === 5) {
      if (id === "rust") {
        const fin = a * 2 + b;
        return output(
          `let x = ${a};\nlet x = x * 2;\nlet x = x + ${b};\nprintln!("{}", x);`,
          fin,
          `1) В Rust повторный let (shadowing) создаёт новую переменную с тем же именем даже без mut.\n2) x: ${a} → ${a * 2} → ${fin}.`,
          `1) In Rust un nuovo let (shadowing) crea una nuova variabile con lo stesso nome anche senza mut.\n2) x: ${a} → ${a * 2} → ${fin}.`
        );
      }
      const fin = a + 1;
      const code = `${variable("x", a)}\nint y = x++;\n${print("y")}\n${print("x")}`;
      return output(
        code,
        `${a}\n${fin}`,
        `1) Постфиксный x++ СНАЧАЛА отдаёт старое значение x (${a}) в переменную y, и только ПОТОМ увеличивает x до ${fin}.\n2) Поэтому печатается ${a}, а затем ${fin}.`,
        `1) x++ postfisso PRIMA assegna a y il vecchio valore (${a}), POI incrementa x a ${fin}.\n2) Quindi stampa ${a} e poi ${fin}.`
      );
    }
    if (k === 6) {
      if (id === "rust") {
        return choice(
          `let ___ score = ${a};\nscore += ${b};`,
          ["mut", "const", "val"],
          `В Rust переменные по умолчанию неизменяемы. Чтобы менять score через +=, нужно ключевое слово mut.`,
          `In Rust le variabili sono immutabili di default. Per modificare score con += serve mut.`,
          `Разреши изменять переменную score после создания.`,
          `Consenti di modificare la variabile score.`
        );
      }
      const typeName = id === "java" ? "boolean" : "bool";
      const wrongType = id === "java" ? "bool" : "boolean";
      return choice(
        `___ ok = (${a} > ${b});`,
        [typeName, "int", wrongType],
        `Сравнение ${a} > ${b} даёт логическое значение true/false — для него в ${id === "java" ? "Java" : "C++"} используется тип ${typeName}.`,
        `Il confronto ${a} > ${b} produce true/false: in ${id === "java" ? "Java" : "C++"} il tipo è ${typeName}.`,
        `Выбери правильный тип для хранения true/false.`,
        `Scegli il tipo corretto per un valore vero/falso.`
      );
    }
    if (k === 7) {
      const target = a + b;
      return fill(
        `${variable("n", a, true)}\nn ___ ${b};\n// n == ${target}`,
        ["+="],
        `Чтобы увеличить n с ${a} до ${target} (прибавив ${b}), нужен оператор +=.`,
        `Per aumentare n da ${a} a ${target} (aggiungendo ${b}) serve l'operatore +=.`,
        `Впиши составной оператор, чтобы прибавить ${b} к n.`,
        `Inserisci l'operatore composto per aggiungere ${b} a n.`
      );
    }
    if (k === 8) {
      const code = `${variable("a", a, true)}\n${variable("b", b, true)}\n${variable("t", "a")}\na = b;\nb = t;\n${print("a")}\n${print("b")}`;
      return output(
        code,
        `${b}\n${a}`,
        `1) Это классический обмен (swap) через временную переменную t.\n2) t сохраняет ${a}, затем a получает ${b}, а b получает t (${a}).\n3) Вывод: сначала ${b}, потом ${a}.`,
        `1) È lo scambio classico (swap) tramite variabile temporanea t.\n2) t salva ${a}, poi a prende ${b} e b prende t (${a}).\n3) Stampa ${b}, poi ${a}.`
      );
    }
    const q = Math.trunc(a / b);
    const r = a % b;
    return output(
      `${variable("q", `${a} / ${b}`)}\n${variable("r", `${a} % ${b}`)}\n${print("q + r")}`,
      q + r,
      `1) Целая часть деления: q = ${a} / ${b} = ${q}.\n2) Остаток от деления: r = ${a} % ${b} = ${r}.\n3) Сумма: q + r = ${q} + ${r} = ${q + r}.`,
      `1) Quoziente intero: q = ${a} / ${b} = ${q}.\n2) Resto: r = ${a} % ${b} = ${r}.\n3) Somma: q + r = ${q} + ${r} = ${q + r}.`
    );
  }

  function topic2(id, n) {
    const { print, variable } = snippets[id];
    const x = n + 4;
    const lo = x - (n % 3);
    const hi = lo + 4;
    const k = n % 10;
    const ifWrap = cond => (id === "rust" ? `if ${cond}` : `if (${cond})`);

    if (k === 0) {
      const res = x < 12 ? "S" : x < 24 ? "M" : "L";
      const code = `${variable("x", x)}\n${ifWrap("x < 12")} {\n    ${print('"S"')}\n} else ${ifWrap("x < 24")} {\n    ${print('"M"')}\n} else {\n    ${print('"L"')}\n}`;
      return output(
        code,
        res,
        `1) Подставляем x = ${x}.\n2) Проверяем сверху вниз: x < 12 (${x < 12}), ${x < 12 ? "сразу срабатывает первая ветка" : `идём дальше: x < 24 (${x < 24})`} → печатаем ${res}.`,
        `1) Sostituiamo x = ${x}.\n2) Controlliamo dall'alto: x < 12 (${x < 12}), ${x < 12 ? "entra nel primo ramo" : `poi x < 24 (${x < 24})`} → stampa ${res}.`
      );
    }
    if (k === 1) {
      const ok = x >= lo && x <= hi;
      const code = `${variable("x", x)}\n${ifWrap(`x >= ${lo} && x <= ${hi}`)} {\n    ${print('"IN"')}\n} else {\n    ${print('"OUT"')}\n}`;
      return output(
        code,
        ok ? "IN" : "OUT",
        `1) Оператор && (И) истинен, только когда ОБЕ части истинны.\n2) ${x} >= ${lo} (${x >= lo}) и ${x} <= ${hi} (${x <= hi}) → ${ok ? "оба истинны → IN" : "есть ложь → OUT"}.`,
        `1) && (AND) è vero solo se ENTRAMBE le parti sono vere.\n2) ${x} >= ${lo} (${x >= lo}) e ${x} <= ${hi} (${x <= hi}) → ${ok ? "vero → IN" : "falso → OUT"}.`
      );
    }
    if (k === 2) {
      const ok = x % 2 === 0 || x % 5 === 0;
      const code = `${variable("x", x)}\n${ifWrap("x % 2 == 0 || x % 5 == 0")} {\n    ${print('"OK"')}\n} else {\n    ${print('"NO"')}\n}`;
      return output(
        code,
        ok ? "OK" : "NO",
        `1) Оператор || (ИЛИ) истинен, если верна ХОТЯ БЫ ОДНА часть.\n2) ${x} % 2 == 0 (${x % 2 === 0}), ${x} % 5 == 0 (${x % 5 === 0}) → итог ${ok} → ${ok ? "OK" : "NO"}.`,
        `1) || (OR) è vero se ALMENO UNA parte è vera.\n2) ${x} % 2 == 0 (${x % 2 === 0}), ${x} % 5 == 0 (${x % 5 === 0}) → ${ok} → ${ok ? "OK" : "NO"}.`
      );
    }
    if (k === 3) {
      const ok = !(x % 3 === 0);
      const code = `${variable("x", x)}\n${ifWrap("!(x % 3 == 0)")} {\n    ${print('"A"')}\n} else {\n    ${print('"B"')}\n}`;
      return output(
        code,
        ok ? "A" : "B",
        `1) Сначала считаем внутри скобок: ${x} % 3 = ${x % 3}, значит (x % 3 == 0) равно ${!ok}.\n2) Оператор ! переворачивает значение на противоположное → ${ok} → печатаем ${ok ? "A" : "B"}.`,
        `1) Prima calcoliamo le parentesi: ${x} % 3 = ${x % 3}, quindi (x % 3 == 0) vale ${!ok}.\n2) ! inverte il risultato → ${ok} → stampa ${ok ? "A" : "B"}.`
      );
    }
    if (k === 4) {
      const v1 = x + 1, v2 = x - 1, cond = x % 2 === 0;
      const ans = cond ? v1 : v2;
      const code = id === "rust"
        ? `let x = ${x};\nlet r = if x % 2 == 0 { ${v1} } else { ${v2} };\nprintln!("{}", r);`
        : `${variable("x", x)}\nint r = (x % 2 == 0) ? ${v1} : ${v2};\n${print("r")}`;
      return output(
        code,
        ans,
        `1) ${id === "rust" ? "Выражение if/else" : "Тернарный оператор (условие ? да : нет)"} выбирает одно из двух значений.\n2) ${x} % 2 == 0 — ${cond ? "истина, берём первое" : "ложь, берём второе"} → ${ans}.`,
        `1) ${id === "rust" ? "L'espressione if/else" : "L'operatore ternario (cond ? sì : no)"} sceglie tra due valori.\n2) ${x} % 2 == 0 è ${cond ? "vero → primo valore" : "falso → secondo valore"} → ${ans}.`
      );
    }
    if (k === 5) {
      const code = id === "rust"
        ? `let x = ${x};\nlet ok = x >= 10 ___ x <= 20;`
        : `${variable("x", x)}\n${id === "java" ? "boolean" : "bool"} ok = x >= 10 ___ x <= 20;`;
      return choice(
        code,
        ["&&", "||", "=="],
        `Чтобы число попало внутрь диапазона [10, 20], должны выполняться ОБА условия одновременно → оператор && (И).`,
        `Perché x sia nell'intervallo [10, 20] devono valere ENTRAMBE le condizioni → && (AND).`,
        `Выбери оператор, чтобы проверить: x от 10 до 20 включительно.`,
        `Scegli l'operatore per verificare che x sia tra 10 e 20 inclusi.`
      );
    }
    if (k === 6) {
      const code = id === "rust"
        ? `let x = ${x};\nif x ___ 0 { println!("non-zero"); }`
        : `${variable("x", x)}\nif (x ___ 0) ${print('"non-zero"')}`;
      return fill(
        code,
        ["!="],
        `Оператор «не равно» записывается как !=.`,
        `L'operatore «diverso da» si scrive !=.`,
        `Впиши оператор сравнения «не равно».`,
        `Inserisci l'operatore di confronto «diverso da».`
      );
    }
    if (k === 7) {
      const d = x % 3;
      const ans = d === 0 ? "zero" : d === 1 ? "uno" : "altro";
      const code = id === "rust"
        ? `let d = ${x} % 3;\nlet s = match d {\n    0 => "zero",\n    1 => "uno",\n    _ => "altro",\n};\nprintln!("{}", s);`
        : `${variable("d", `${x} % 3`)}\nswitch (d) {\n    case 0: ${print('"zero"')} break;\n    case 1: ${print('"uno"')} break;\n    default: ${print('"altro"')}\n}`;
      return output(
        code,
        ans,
        `1) Считаем остаток: d = ${x} % 3 = ${d}.\n2) Ищем ветку для ${d} (${d === 2 ? "совпадений нет → ветка по умолчанию" : "точное совпадение"}) → печатаем ${ans}.`,
        `1) Calcoliamo il resto: d = ${x} % 3 = ${d}.\n2) Cerchiamo il ramo per ${d} (${d === 2 ? "nessun caso → default/_" : "corrispondenza esatta"}) → stampa ${ans}.`
      );
    }
    if (k === 8) {
      const t = x + (n % 2 === 0 ? -2 : 2);
      const ans = x > t ? (x % 2 === 0 ? "P" : "D") : "N";
      const code = `${variable("x", x)}\n${ifWrap(`x > ${t}`)} {\n    ${ifWrap("x % 2 == 0")} { ${print('"P"')} } else { ${print('"D"')} }\n} else {\n    ${print('"N"')}\n}`;
      return output(
        code,
        ans,
        `1) Внешнее условие: ${x} > ${t} — ${x > t ? "истина, заходим внутрь" : "ложь, сразу идём в внешний else → N"}.${x > t ? `\n2) Внутреннее условие: ${x} % 2 == 0 — ${x % 2 === 0 ? "истина → P" : "ложь → D"}.` : ""}`,
        `1) Condizione esterna: ${x} > ${t} è ${x > t ? "vera, entriamo" : "falsa, andiamo nell'else esterno → N"}.${x > t ? `\n2) Condizione interna: ${x} % 2 == 0 è ${x % 2 === 0 ? "vera → P" : "falsa → D"}.` : ""}`
      );
    }
    const code = id === "rust"
      ? `let x = ${x};\nlet ok = x < 0 ___ x > 100;`
      : `${variable("x", x)}\n${id === "java" ? "boolean" : "bool"} ok = x < 0 ___ x > 100;`;
    return choice(
      code,
      ["||", "&&", "!="],
      `Число не может быть одновременно < 0 и > 100, поэтому для проверки «вне диапазона» нужно ИЛИ (||).`,
      `Un numero non può essere insieme < 0 e > 100: per verificare «fuori intervallo» serve OR (||).`,
      `Выбери оператор, чтобы поймать значение вне [0, 100].`,
      `Scegli l'operatore per rilevare un valore fuori da [0, 100].`
    );
  }

  function topic3(id, n) {
    const { print, inline, variable, loop } = snippets[id];
    const step = Math.floor(n / 10);
    const a = step + 1;
    const len = (step % 3) + 3;
    const k = n % 10;

    if (k === 0) {
      const vals = Array.from({ length: len }, (_, i) => a + i);
      return output(
        loop(a, a + len, inline("i")),
        vals.join(""),
        `1) Цикл идёт от ${a} до ${a + len} (правая граница ${a + len} не включается).\n2) Значения i: ${vals.join(", ")}.\n3) Печать без переноса склеивает их: ${vals.join("")}.`,
        `1) Il ciclo va da ${a} a ${a + len} escluso.\n2) Valori di i: ${vals.join(", ")}.\n3) Stampa continua: ${vals.join("")}.`
      );
    }
    if (k === 1) {
      const vals = Array.from({ length: len }, (_, i) => a + i);
      let s = 0;
      const trace = vals.map(i => { const p = s; s += i; return `i=${i} → s=${p}+${i}=${s}`; }).join("; ");
      return output(
        `${variable("s", 0, true)}\n${loop(a, a + len, "s += i;")}\n${print("s")}`,
        s,
        `1) В начале s = 0.\n2) Шаги цикла: ${trace}.\n3) Итог: ${s}.`,
        `1) All'inizio s = 0.\n2) Passi: ${trace}.\n3) Risultato: ${s}.`
      );
    }
    if (k === 2) {
      // countdown loop
      const start = a + len;
      const vals = Array.from({ length: len }, (_, i) => start - i);
      const code = id === "rust"
        ? `for i in (${a + 1}..=${start}).rev() {\n    print!("{}", i);\n}`
        : `for (int i = ${start}; i > ${a}; i--) {\n    ${inline("i")}\n}`;
      return output(
        code,
        vals.join(""),
        `1) Цикл идёт В ОБРАТНУЮ сторону от ${start} вниз до ${a + 1}.\n2) По шагам: ${vals.join(", ")} → ${vals.join("")}.`,
        `1) Il ciclo conta ALL'INDIETRO da ${start} fino a ${a + 1}.\n2) Passi: ${vals.join(", ")} → ${vals.join("")}.`
      );
    }
    if (k === 3) {
      // step by 2
      const end = a + len * 2;
      const vals = [];
      for (let i = a; i < end; i += 2) vals.push(i);
      const sum = vals.reduce((acc, v) => acc + v, 0);
      const code = id === "rust"
        ? `let mut s = 0;\nfor i in (${a}..${end}).step_by(2) {\n    s += i;\n}\nprintln!("{}", s);`
        : `${variable("s", 0, true)}\nfor (int i = ${a}; i < ${end}; i += 2) {\n    s += i;\n}\n${print("s")}`;
      return output(
        code,
        sum,
        `1) Шаг цикла равен 2, поэтому i принимает значения: ${vals.join(", ")}.\n2) Складываем: ${vals.join(" + ")} = ${sum}.`,
        `1) Il passo è 2, quindi i assume i valori: ${vals.join(", ")}.\n2) Somma: ${vals.join(" + ")} = ${sum}.`
      );
    }
    if (k === 4) {
      // while doubling
      const limit = step * 3 + 10;
      let x = (step % 3) + 1;
      const steps = [x];
      while (x < limit) { x *= 2; steps.push(x); }
      const code = `${variable("x", steps[0], true)}\n${id === "rust" ? `while x < ${limit}` : `while (x < ${limit})`} {\n    x *= 2;\n}\n${print("x")}`;
      return output(
        code,
        x,
        `1) Пока x < ${limit}, удваиваем x.\n2) Значения x: ${steps.join(" → ")}.\n3) На ${x} условие ${x} < ${limit} ложно — выходим из цикла и печатаем ${x}.`,
        `1) Finché x < ${limit}, raddoppiamo x.\n2) Sequenza: ${steps.join(" → ")}.\n3) A ${x} la condizione è falsa: usciamo e stampiamo ${x}.`
      );
    }
    if (k === 5) {
      // break early
      const stop = a + 2;
      const vals = [];
      for (let i = a; i < a + len + 2; i++) { if (i === stop) break; vals.push(i); }
      const body = `${id === "rust" ? `if i == ${stop} { break; }` : `if (i == ${stop}) break;`}\n    ${inline("i")}`;
      return output(
        loop(a, a + len + 2, body),
        vals.join(""),
        `1) break немедленно завершает весь цикл при i = ${stop}.\n2) До остановки успевают напечататься: ${vals.join(", ")} → ${vals.join("")}.`,
        `1) break interrompe subito l'intero ciclo quando i = ${stop}.\n2) Prima dell'uscita vengono stampati: ${vals.join(", ")} → ${vals.join("")}.`
      );
    }
    if (k === 6) {
      // continue skipping even
      const vals = [];
      const kept = [];
      for (let i = a; i < a + len + 1; i++) { vals.push(i); if (i % 2 !== 0) kept.push(i); }
      const body = `${id === "rust" ? `if i % 2 == 0 { continue; }` : `if (i % 2 == 0) continue;`}\n    ${inline("i")}`;
      return output(
        loop(a, a + len + 1, body),
        kept.join(""),
        `1) continue пропускает печать на текущем шаге и переходит к следующему i.\n2) Из [${vals.join(", ")}] чётные пропускаются, остаются нечётные: ${kept.join(", ")} → ${kept.join("")}.`,
        `1) continue salta la stampa del giro corrente e passa al prossimo i.\n2) Tra [${vals.join(", ")}] saltiamo i pari, restano i dispari: ${kept.join(", ")} → ${kept.join("")}.`
      );
    }
    if (k === 7) {
      // nested loop iteration counter
      const rows = step + 2;
      const cols = (step % 3) + 2;
      const code = id === "rust"
        ? `let mut c = 0;\nfor _ in 0..${rows} {\n    for _ in 0..${cols} {\n        c += 1;\n    }\n}\nprintln!("{}", c);`
        : `${variable("c", 0, true)}\nfor (int i = 0; i < ${rows}; i++) {\n    for (int j = 0; j < ${cols}; j++) {\n        c++;\n    }\n}\n${print("c")}`;
      return output(
        code,
        rows * cols,
        `1) Внешний цикл крутится ${rows} раз(а).\n2) На каждый его шаг внутренний цикл выполняется ${cols} раз(а).\n3) Всего c увеличится ${rows} × ${cols} = ${rows * cols} раз.`,
        `1) Il ciclo esterno fa ${rows} giri.\n2) Per ciascuno, il ciclo interno fa ${cols} giri.\n3) In totale c cresce ${rows} × ${cols} = ${rows * cols} volte.`
      );
    }
    if (k === 8) {
      // choice off-by-one
      const hi = a + 3;
      const code = id === "rust"
        ? `for i in ${a}___${hi} { print!("{}", i); } // ${a}..${hi}`
        : `for (int i = ${a}; i ___ ${hi}; i++) ${inline("i")} // ${a}..${hi}`;
      const opts = id === "rust" ? ["..=", "..", "=="] : ["<=", "<", "=="];
      return choice(
        code,
        opts,
        `Чтобы включить правую границу ${hi}, нужен знак ${opts[0]} (без него цикл остановится на ${hi - 1}).`,
        `Per includere anche ${hi} serve ${opts[0]} (altrimenti il ciclo si ferma a ${hi - 1}).`,
        `Выбери знак, чтобы напечатать числа от ${a} до ${hi} ВКЛЮЧИТЕЛЬНО.`,
        `Scegli il simbolo per stampare da ${a} a ${hi} INCLUSO.`
      );
    }
    // fill loop break/continue
    const stop = a + 2;
    const code = id === "rust"
      ? `for i in ${a}..${a + 5} {\n    if i == ${stop} { ___; }\n    print!("{}", i);\n}`
      : `for (int i = ${a}; i < ${a + 5}; i++) {\n    if (i == ${stop}) ___;\n    ${inline("i")}\n}`;
    return fill(
      code,
      ["break"],
      `Оператор break полностью выходит из цикла, как только i доходит до ${stop}.`,
      `break esce subito dal ciclo non appena i arriva a ${stop}.`,
      `Останови цикл полностью, когда i станет равно ${stop}.`,
      `Interrompi del tutto il ciclo quando i diventa ${stop}.`
    );
  }

  function topic4(id, n) {
    const { print, array } = snippets[id];
    const step = Math.floor(n / 10);
    const a = step + 2;
    const b = (step % 4) + 2;
    const vals = [a, a + b, a + b * 2, a + b * 3];
    const idx = step % 4;
    const k = n % 10;
    const idxMap = vals.map((v, i) => `v[${i}]=${v}`).join(", ");

    if (k === 0) {
      return output(
        `${array(vals)}\n${print(`v[${idx}]`)}`,
        vals[idx],
        `1) Индексы массива всегда начинаются с 0: ${idxMap}.\n2) Поэтому v[${idx}] = ${vals[idx]}.`,
        `1) Gli indici partono sempre da 0: ${idxMap}.\n2) Quindi v[${idx}] = ${vals[idx]}.`
      );
    }
    if (k === 1) {
      // last element via length - 1
      const lenExpr = id === "java" ? "v.length - 1" : id === "rust" ? "v.len() - 1" : "v.size() - 1";
      return output(
        `${array(vals)}\n${print(`v[${lenExpr}]`)}`,
        vals[vals.length - 1],
        `1) В массиве ${vals.length} элемента (индексы 0..${vals.length - 1}): ${idxMap}.\n2) ${lenExpr} = ${vals.length - 1} — это последний элемент: ${vals[vals.length - 1]}.`,
        `1) L'array ha ${vals.length} elementi (indici 0..${vals.length - 1}): ${idxMap}.\n2) ${lenExpr} = ${vals.length - 1} è l'ultimo elemento: ${vals[vals.length - 1]}.`
      );
    }
    if (k === 2) {
      // mutate an array element and sum
      const nv = vals.slice();
      nv[idx] += b;
      const ans = nv[0] + nv[idx];
      const decl = id === "rust" ? `let mut v = [${vals.join(", ")}];` : array(vals);
      return output(
        `${decl}\nv[${idx}] += ${b};\n${print(`v[0] + v[${idx}]`)}`,
        ans,
        `1) Исходно: ${idxMap}.\n2) Меняем v[${idx}]: ${vals[idx]} + ${b} = ${nv[idx]}.\n3) Складываем v[0] + v[${idx}] = ${nv[0]} + ${nv[idx]} = ${ans}.`,
        `1) All'inizio: ${idxMap}.\n2) Aggiorniamo v[${idx}]: ${vals[idx]} + ${b} = ${nv[idx]}.\n3) Sommiamo v[0] + v[${idx}] = ${nv[0]} + ${nv[idx]} = ${ans}.`
      );
    }
    if (k === 3) {
      // nested indexing v[v[0]]
      const arr = [(n % 3) + 1, a + 3, a + 7, a + 11];
      const inner = arr[0];
      const ans = arr[inner];
      return output(
        `${array(arr)}\n${print("v[v[0]]")}`,
        ans,
        `1) Считаем изнутри наружу.\n2) Сначала v[0] = ${inner}.\n3) Подставляем внутрь: v[${inner}] = ${ans}.`,
        `1) Valutiamo dall'interno verso l'esterno.\n2) Prima v[0] = ${inner}.\n3) Poi v[${inner}] = ${ans}.`
      );
    }
    if (k === 4) {
      // 2-param function
      const fn = id === "rust"
        ? `fn mix(x: i32, y: i32) -> i32 { x * 2 + y }`
        : `${id === "java" ? "static " : ""}int mix(int x, int y) { return x * 2 + y; }`;
      const ans = a * 2 + b;
      return output(
        `${fn}\n// main\n${print(`mix(${a}, ${b})`)}`,
        ans,
        `1) Передаём аргументы по порядку: x = ${a}, y = ${b}.\n2) Вычисляем тело функции: ${a} × 2 + ${b} = ${a * 2} + ${b} = ${ans}.`,
        `1) Passiamo gli argomenti in ordine: x = ${a}, y = ${b}.\n2) Calcoliamo: ${a} × 2 + ${b} = ${a * 2} + ${b} = ${ans}.`
      );
    }
    if (k === 5) {
      // recursion: sum 1..m or 2*(1..m)
      const m = (step % 5) + 2;
      const mult = step < 5 ? 1 : 2;
      const ans = mult * (m * (m + 1)) / 2;
      const term = mult === 1 ? "n" : "2 * n";
      const chain = Array.from({ length: m }, (_, i) => mult * (m - i)).join(" + ") + " + 0";
      const fn = id === "rust"
        ? `fn f(n: i32) -> i32 {\n    if n == 0 { 0 } else { ${term} + f(n - 1) }\n}`
        : `${id === "java" ? "static " : ""}int f(int n) {\n    if (n == 0) return 0;\n    return ${term} + f(n - 1);\n}`;
      return output(
        `${fn}\n// main\n${print(`f(${m})`)}`,
        ans,
        `1) Рекурсия раскрывается до базового случая f(0) = 0.\n2) f(${m}) = ${chain} = ${ans}.`,
        `1) La ricorsione si espande fino al caso base f(0) = 0.\n2) f(${m}) = ${chain} = ${ans}.`
      );
    }
    if (k === 6) {
      // pass by value vs reference / ownership
      if (id === "rust") {
        return output(
          `fn add(x: &mut i32) { *x += ${b}; }\n// main\nlet mut n = ${a};\nadd(&mut n);\nprintln!("{}", n);`,
          a + b,
          `1) &mut n передаёт изменяемую ссылку на саму переменную n.\n2) *x += ${b} меняет оригинал: ${a} + ${b} = ${a + b}.`,
          `1) &mut n passa un riferimento mutabile alla variabile n.\n2) *x += ${b} modifica l'originale: ${a} + ${b} = ${a + b}.`
        );
      }
      if (id === "cpp") {
        return output(
          `void cambia(int& x) { x += ${b}; }\n// main\n${array(vals)}\ncambia(v[${idx}]);\n${print(`v[${idx}]`)}`,
          vals[idx] + b,
          `1) Индексы с нуля: ${idxMap} → v[${idx}] = ${vals[idx]}.\n2) int& x — ссылка на сам элемент (не копия!), поэтому x += ${b} меняет v[${idx}] на ${vals[idx] + b}.`,
          `1) Indici da 0: ${idxMap} → v[${idx}] = ${vals[idx]}.\n2) int& x è un riferimento all'elemento originale, quindi v[${idx}] diventa ${vals[idx] + b}.`
        );
      }
      // java: primitive copy does NOT change caller
      return output(
        `static void tenta(int x) { x += ${b}; }\n// main\nint n = ${a};\ntenta(n);\nSystem.out.println(n);`,
        a,
        `1) В Java примитив int передаётся ПО ЗНАЧЕНИЮ (копией).\n2) Внутри tenta меняется только копия x, а исходная переменная n остаётся ${a}.`,
        `1) In Java un int è passato PER VALORE (copia).\n2) Dentro tenta cambia solo la copia x; n nel main resta ${a}.`
      );
    }
    if (k === 7) {
      // find max in array
      const arr = [a, a + b + 3, a - 1, a + b];
      const mx = Math.max(...arr);
      const code = id === "rust"
        ? `let v = [${arr.join(", ")}];\nlet mut m = v[0];\nfor x in v { if x > m { m = x; } }\nprintln!("{}", m);`
        : `${array(arr)}\nint m = v[0];\nfor (int x : v) { if (x > m) m = x; }\n${print("m")}`;
      return output(
        code,
        mx,
        `1) Начинаем с m = v[0] = ${arr[0]}.\n2) Проходим по [${arr.join(", ")}] и обновляем m, когда встречаем большее число.\n3) Максимум: ${mx}.`,
        `1) Partiamo da m = v[0] = ${arr[0]}.\n2) Scorriamo [${arr.join(", ")}] aggiornando m se troviamo un valore maggiore.\n3) Massimo: ${mx}.`
      );
    }
    if (k === 8) {
      // choice: reference / return / borrow
      if (id === "rust") {
        return choice(
          `let s = String::from("ok${a}");\nlet r = ___;\nprintln!("{} {}", s, r);`,
          ["&s", "s", "drop(s)"],
          `&s создаёт ссылку (заимствование), поэтому s остаётся доступной для println!. Просто s переместило бы владение.`,
          `&s prende in prestito la stringa, quindi s resta valida per println!. Scrivere s ne sposterebbe la proprietà.`,
          `Выбери выражение, чтобы после присваивания r можно было напечатать и s, и r.`,
          `Scegli l'espressione che permette di stampare sia s sia r.`
        );
      }
      if (id === "cpp") {
        return choice(
          `void inc(int___ x) { x += ${a}; } // modifica l'originale`,
          ["&", "", "*"],
          `int& передаёт переменную по ссылке — изменения внутри функции отражаются на оригинале.`,
          `int& passa per riferimento: le modifiche cambiano la variabile originale.`,
          `Сделай так, чтобы функция inc меняла переданную переменную.`,
          `Fai in modo che inc modifichi la variabile passata.`
        );
      }
      return choice(
        `static int triplo(int x) {\n    ___ x * 3;\n} // ${a}`,
        ["return", "print", "break"],
        `Ключевое слово return возвращает вычисленное значение вызывающему коду.`,
        `return restituisce il valore calcolato al chiamante.`,
        `Выбери ключевое слово для возврата результата из метода.`,
        `Scegli la parola chiave per restituire il risultato dal metodo.`
      );
    }
    // fill: function call / array length
    const fn = id === "rust"
      ? `fn calcola(x: i32) -> i32 { x + ${b} }\n// main\n${array(vals)}\nprintln!("{}", calcola(v[___])); // ${vals[idx] + b}`
      : `${id === "java" ? "static " : ""}int calcola(int x) { return x + ${b}; }\n// main\n${array(vals)}\n${print(`calcola(v[___])`)} // ${vals[idx] + b}`;
    return fill(
      fn,
      [String(idx)],
      `1) Чтобы calcola вернула ${vals[idx] + b}, ей нужно передать ${vals[idx]} (так как ${vals[idx]} + ${b} = ${vals[idx] + b}).\n2) В массиве [${vals.join(", ")}] число ${vals[idx]} стоит на индексе ${idx}.`,
      `1) Perché calcola restituisca ${vals[idx] + b}, serve passare ${vals[idx]} (${vals[idx]} + ${b} = ${vals[idx] + b}).\n2) In [${vals.join(", ")}] il valore ${vals[idx]} ha indice ${idx}.`,
      `Впиши индекс элемента массива, чтобы программа напечатала ${vals[idx] + b}.`,
      `Inserisci l'indice dell'array per stampare ${vals[idx] + b}.`
    );
  }

  const generators = [topic0, topic1, topic2, topic3, topic4];

  // Extra diverse exam-style patterns mixed into every topic so drills don't just repeat 10 templates.
  function extraDrills(id, topic, k) {
    const a = (k % 9) + 3;
    const b = (k % 5) + 2;
    const { print, array } = snippets[id];
    const ifWrap = c => (id === "rust" ? `if ${c}` : `if (${c})`);

    if (topic === 0) {
      if (k % 4 === 0) {
        const w = ["ciao", "java", "rust", "code", "dati", "heap", "node", "algo", "loop"][k % 9];
        const code = id === "java" ? `System.out.println("${w}".length());`
          : id === "rust" ? `println!("{}", "${w}".len());`
          : `std::cout << std::string("${w}").size();`;
        return output(code, w.length,
          `Строка "${w}" содержит ${w.length} символов.`,
          `La stringa "${w}" contiene ${w.length} caratteri.`);
      }
      if (k % 4 === 1) {
        const w = ["alfabeto", "sistema", "memoria", "matrice", "vettore", "binario"][k % 6];
        const idx = (k % 4) + 1;
        const ch = w[idx];
        const code = id === "java" ? `System.out.println("${w}".charAt(${idx}));`
          : id === "rust" ? `println!("{}", "${w}".chars().nth(${idx}).unwrap());`
          : `std::cout << std::string("${w}")[${idx}];`;
        return output(code, ch,
          `Индексация символов начинается с 0: символ на позиции ${idx} в "${w}" — '${ch}'.`,
          `Gli indici partono da 0: il carattere in posizione ${idx} di "${w}" è '${ch}'.`);
      }
      if (k % 4 === 2) {
        const w = ["uni", "lab", "sql", "tcp", "cpu", "ram"][k % 6];
        const code = id === "java" ? `System.out.println("${w}".toUpperCase());`
          : id === "rust" ? `println!("{}", "${w}".to_uppercase());`
          : `std::cout << "${w}" << ":" << (${a} * ${b});`;
        const ans = id === "cpp" ? `${w}:${a * b}` : w.toUpperCase();
        return output(code, ans,
          id === "cpp" ? `Сначала печатается "${w}:", затем произведение ${a} × ${b} = ${a * b}.` : `Метод переводит все буквы "${w}" в верхний регистр → ${ans}.`,
          id === "cpp" ? `Prima stampa "${w}:", poi il prodotto ${a} × ${b} = ${a * b}.` : `Converte "${w}" in maiuscolo → ${ans}.`);
      }
      const code = id === "java" ? `System.out.printf("%d-%d", ${a}, ${b});`
        : id === "rust" ? `println!("{}-{}", ${a}, ${b});`
        : `std::cout << ${a} << "-" << ${b};`;
      return output(code, `${a}-${b}`,
        `Форматированный вывод подставляет ${a} и ${b} с дефисом между ними → ${a}-${b}.`,
        `La stampa formattata inserisce ${a} e ${b} separati da un trattino → ${a}-${b}.`);
    }

    if (topic === 1) {
      if (k % 4 === 0) {
        // Bitwise XOR / AND / OR
        const ops = [
          ["&", (x, y) => x & y, "побитовое И (AND)", "AND bit a bit"],
          ["|", (x, y) => x | y, "побитовое ИЛИ (OR)", "OR bit a bit"],
          ["^", (x, y) => x ^ y, "побитовое исключающее ИЛИ (XOR)", "XOR bit a bit"]
        ];
        const [sym, fn, descRu, descIt] = ops[k % 3];
        const ans = fn(a, b);
        const code = id === "rust" ? `let r = ${a} ${sym} ${b};\nprintln!("{}", r);` : `int r = ${a} ${sym} ${b};\n${print("r")}`;
        return output(code, ans,
          `${a} (${a.toString(2)}) ${sym} ${b} (${b.toString(2)}) — ${descRu} → ${ans} (${ans.toString(2)}).`,
          `${a} (${a.toString(2)}) ${sym} ${b} (${b.toString(2)}) — ${descIt} → ${ans} (${ans.toString(2)}).`);
      }
      if (k % 4 === 1) {
        // Bit shift
        const sh = (k % 2) + 1;
        const left = k % 8 < 4;
        const ans = left ? (a << sh) : (a >> sh);
        const sym = left ? "<<" : ">>";
        const code = id === "rust" ? `let x = ${a} ${sym} ${sh};\nprintln!("{}", x);` : `int x = ${a} ${sym} ${sh};\n${print("x")}`;
        return output(code, ans,
          left ? `Сдвиг влево на ${sh} эквивалентен умножению на ${2 ** sh}: ${a} × ${2 ** sh} = ${ans}.`
               : `Сдвиг вправо на ${sh} эквивалентен целочисленному делению на ${2 ** sh}: ⌊${a} / ${2 ** sh}⌋ = ${ans}.`,
          left ? `Shift a sinistra di ${sh} equivale a moltiplicare per ${2 ** sh}: ${a} × ${2 ** sh} = ${ans}.`
               : `Shift a destra di ${sh} equivale alla divisione intera per ${2 ** sh}: ⌊${a} / ${2 ** sh}⌋ = ${ans}.`);
      }
      if (k % 4 === 2 && id !== "rust") {
        // Prefix ++x vs postfix x++
        const code = `int x = ${a};\nint y = ++x + ${b};\n${print("y")}`;
        const ans = (a + 1) + b;
        return output(code, ans,
          `Префиксный ++x СНАЧАЛА увеличивает x (${a} → ${a + 1}), а потом прибавляет ${b} → ${ans}.`,
          `++x prefisso PRIMA incrementa x (${a} → ${a + 1}), POI somma ${b} → ${ans}.`);
      }
      // Clock / modulo wrap
      const h = (a * 3 + k) % 24;
      const add = (b * 5) % 18 + 3;
      const ans = (h + add) % 24;
      const code = id === "rust"
        ? `let h = (${h} + ${add}) % 24;\nprintln!("{}", h);`
        : `int h = (${h} + ${add}) % 24;\n${print("h")}`;
      return output(code, ans,
        `Сложение по модулю 24: ${h} + ${add} = ${h + add}, остаток от деления на 24 равен ${ans}.`,
        `Aritmetica modulo 24: ${h} + ${add} = ${h + add}, resto diviso 24 = ${ans}.`);
    }

    if (topic === 2) {
      if (k % 4 === 0) {
        // Ternary / if-expression
        const ans = a > b * 2 ? a - b : a + b;
        const code = id === "rust"
          ? `let v = if ${a} > ${b * 2} { ${a} - ${b} } else { ${a} + ${b} };\nprintln!("{}", v);`
          : `int v = (${a} > ${b * 2}) ? (${a} - ${b}) : (${a} + ${b});\n${print("v")}`;
        return output(code, ans,
          `Условие ${a} > ${b * 2} равно ${a > b * 2}: выбираем ${a > b * 2 ? `${a} - ${b}` : `${a} + ${b}`} = ${ans}.`,
          `La condizione ${a} > ${b * 2} è ${a > b * 2}: scegliamo ${a > b * 2 ? `${a} - ${b}` : `${a} + ${b}`} = ${ans}.`);
      }
      if (k % 4 === 1) {
        // De Morgan / negated AND
        const c1 = a % 2 === 0;
        const c2 = b % 2 === 0;
        const res = !(c1 && c2);
        const code = id === "rust"
          ? `let ok = !(${a} % 2 == 0 && ${b} % 2 == 0);\nprintln!("{}", ok);`
          : `${id === "java" ? "boolean" : "bool"} ok = !(${a} % 2 == 0 && ${b} % 2 == 0);\n${print(id === "cpp" ? 'ok ? "true" : "false"' : "ok")}`;
        return output(code, String(res),
          `1) ${a} чётное? ${c1}. ${b} чётное? ${c2}.\n2) И: ${c1 && c2}. Отрицание !(${c1 && c2}) = ${res}.`,
          `1) ${a} pari? ${c1}. ${b} pari? ${c2}.\n2) AND: ${c1 && c2}. Negazione !(${c1 && c2}) = ${res}.`);
      }
      if (k % 4 === 2) {
        // switch / match
        const d = (k % 3) + 1;
        const ans = d === 1 ? "uno" : d === 2 ? "due" : "altro";
        const code = id === "rust"
          ? `match ${d} {\n    1 => println!("uno"),\n    2 => println!("due"),\n    _ => println!("altro"),\n}`
          : `switch (${d}) {\n    case 1: ${print('"uno"')} break;\n    case 2: ${print('"due"')} break;\n    default: ${print('"altro"')}\n}`;
        return output(code, ans,
          `Значение ${d} совпадает с веткой → печатается "${ans}".`,
          `Il valore ${d} seleziona il ramo → stampa "${ans}".`);
      }
      // Min of 3
      const x = a, y = b + 2, z = (a + b) % 7 + 1;
      const ans = Math.min(x, y, z);
      const code = id === "rust"
        ? `let mut m = ${x};\nif ${y} < m { m = ${y}; }\nif ${z} < m { m = ${z}; }\nprintln!("{}", m);`
        : `int m = ${x};\n${ifWrap(`${y} < m`)} m = ${y};\n${ifWrap(`${z} < m`)} m = ${z};\n${print("m")}`;
      return output(code, ans,
        `Последовательно сравниваем с текущим минимумом m: ${x}, ${y}, ${z} → минимум ${ans}.`,
        `Confrontiamo in sequenza con m: ${x}, ${y}, ${z} → minimo ${ans}.`);
    }

    if (topic === 3) {
      if (k % 4 === 0) {
        // O(log n) doubling while loop
        let x = 1, steps = 0;
        const limit = (k % 4 + 2) * 10;
        while (x < limit) { x *= 2; steps++; }
        const code = id === "rust"
          ? `let mut x = 1;\nwhile x < ${limit} { x *= 2; }\nprintln!("{}", x);`
          : `int x = 1;\nwhile (x < ${limit}) { x *= 2; }\n${print("x")}`;
        return output(code, x,
          `x удваивается ${steps} раз, пока не станет ≥ ${limit} → выход при x = ${x}.`,
          `x raddoppia ${steps} volte finché diventa ≥ ${limit} → esce con x = ${x}.`);
      }
      if (k % 4 === 1) {
        // Nested loop triangular count
        const n = (k % 4) + 3;
        const ans = (n * (n + 1)) / 2;
        const code = id === "rust"
          ? `let mut c = 0;\nfor i in 0..${n} {\n    for _j in i..${n} { c += 1; }\n}\nprintln!("{}", c);`
          : `int c = 0;\nfor (int i = 0; i < ${n}; i++) {\n    for (int j = i; j < ${n}; j++) c++;\n}\n${print("c")}`;
        return output(code, ans,
          `Внутренний цикл выполняется ${Array.from({ length: n }, (_, i) => n - i).join(" + ")} = ${ans} раз.`,
          `Il ciclo interno gira ${Array.from({ length: n }, (_, i) => n - i).join(" + ")} = ${ans} volte.`);
      }
      if (k % 4 === 2) {
        // continue skips even numbers
        const n = (k % 4) + 5;
        let s = 0;
        for (let i = 1; i <= n; i++) { if (i % 2 === 0) continue; s += i; }
        const code = id === "rust"
          ? `let mut s = 0;\nfor i in 1..=${n} {\n    if i % 2 == 0 { continue; }\n    s += i;\n}\nprintln!("{}", s);`
          : `int s = 0;\nfor (int i = 1; i <= ${n}; i++) {\n    if (i % 2 == 0) continue;\n    s += i;\n}\n${print("s")}`;
        return output(code, s,
          `continue пропускает чётные числа, складываем только нечётные от 1 до ${n} → ${s}.`,
          `continue salta i pari, sommiamo solo i dispari da 1 a ${n} → ${s}.`);
      }
      // Reverse loop step -2
      const start = (k % 4) * 2 + 8;
      let out = "";
      for (let i = start; i > 0; i -= 2) out += i;
      const code = id === "rust"
        ? `let mut i = ${start};\nwhile i > 0 { print!("{}", i); i -= 2; }`
        : `for (int i = ${start}; i > 0; i -= 2) ${snippets[id].inline("i")}`;
      return output(code, out,
        `Счётчик уменьшается на 2 пока i > 0 → подряд печатается ${out}.`,
        `Il contatore scende di 2 finché i > 0 → stampa di seguito ${out}.`);
    }

    // topic 4: data structures, lambdas/streams, Option, pointers, algorithms
    if (k % 4 === 0) {
      // Fibonacci recursion
      const n = (k % 4) + 4;
      const fib = x => x <= 1 ? x : fib(x - 1) + fib(x - 2);
      const ans = fib(n);
      const code = id === "rust"
        ? `fn fib(n: i32) -> i32 {\n    if n <= 1 { n } else { fib(n - 1) + fib(n - 2) }\n}\nprintln!("{}", fib(${n}));`
        : `${id === "java" ? "static " : ""}int fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}\n${print(`fib(${n})`)}`;
      return output(code, ans,
        `Числа Фибоначчи: 0, 1, 1, 2, 3, 5, 8, 13… → fib(${n}) = ${ans}.`,
        `Numeri di Fibonacci: 0, 1, 1, 2, 3, 5, 8, 13… → fib(${n}) = ${ans}.`);
    }
    if (k % 4 === 1) {
      const vals = [a, a + 2, a + 5, a + 9, a + 12];
      const thresh = a + 4;
      const count = vals.filter(v => v > thresh).length;
      if (id === "java") {
        return output(
          `var list = List.of(${vals.join(", ")});\nlong c = list.stream().filter(x -> x > ${thresh}).count();\nSystem.out.println(c);`,
          count,
          `Stream оставляет только элементы > ${thresh} из [${vals.join(", ")}] → их ${count}.`,
          `Lo Stream tiene solo gli elementi > ${thresh} in [${vals.join(", ")}] → sono ${count}.`
        );
      }
      if (id === "rust") {
        return output(
          `let v = vec![${vals.join(", ")}];\nlet c = v.iter().filter(|&&x| x > ${thresh}).count();\nprintln!("{}", c);`,
          count,
          `Итератор отбирает элементы > ${thresh} из [${vals.join(", ")}] → их ${count}.`,
          `L'iteratore filtra gli elementi > ${thresh} in [${vals.join(", ")}] → sono ${count}.`
        );
      }
      return output(
        `std::vector<int> v{${vals.join(", ")}};\nint c = 0;\nfor (int x : v) if (x > ${thresh}) ++c;\nstd::cout << c;`,
        count,
        `Цикл считает элементы строго больше ${thresh} в [${vals.join(", ")}] → ${count}.`,
        `Il ciclo conta gli elementi > ${thresh} in [${vals.join(", ")}] → ${count}.`
      );
    }
    if (k % 4 === 2) {
      if (id === "rust") {
        const def = a + b;
        return output(
          `let opt: Option<i32> = None;\nprintln!("{}", opt.unwrap_or(${def}));`,
          def,
          `opt равно None, поэтому unwrap_or(${def}) возвращает значение по умолчанию ${def}.`,
          `opt vale None, quindi unwrap_or(${def}) restituisce il valore di default ${def}.`
        );
      }
      if (id === "java") {
        return output(
          `Map<String, Integer> m = new HashMap<>();\nm.put("a", ${a});\nSystem.out.println(m.getOrDefault("b", ${b}));`,
          b,
          `Ключа "b" нет в карте, поэтому getOrDefault возвращает запасное значение ${b}.`,
          `La chiave "b" non è presente nella mappa: getOrDefault restituisce ${b}.`
        );
      }
      return output(
        `int x = ${a};\nint* p = &x;\n*p += ${b};\nstd::cout << x;`,
        a + b,
        `Указатель p указывает на x; *p += ${b} меняет само значение x → ${a + b}.`,
        `Il puntatore p punta a x; *p += ${b} modifica x stesso → ${a + b}.`
      );
    }
    // Array reverse access / last element
    const vals = [a, a + b, a * 2, a + 1];
    const code = `${array(vals)}\n${print(`v[${vals.length - 1}] - v[0]`)}`;
    return output(code, vals[vals.length - 1] - vals[0],
      `Последний элемент v[${vals.length - 1}] = ${vals[vals.length - 1]}, первый v[0] = ${vals[0]} → разность ${vals[vals.length - 1] - vals[0]}.`,
      `Ultimo elemento v[${vals.length - 1}] = ${vals[vals.length - 1]}, primo v[0] = ${vals[0]} → differenza ${vals[vals.length - 1] - vals[0]}.`);
  }

  for (const [id, lessons] of Object.entries(window.PRACTICE_LESSONS)) {
    lessons.forEach((lesson, topic) => {
      const seen = new Set(lesson[4].map(ex => ex[1]));
      // First inject diverse exam-style patterns (~20 per topic)
      for (let k = 0; k < 24 && lesson[4].length < 100; k++) {
        const ex = extraDrills(id, topic, k);
        if (!seen.has(ex[1])) {
          seen.add(ex[1]);
          lesson[4].push(ex);
        }
      }
      // Then fill the rest deterministically with the core topic generator
      for (let n = 0; lesson[4].length < 100 && n < 500; n++) {
        const ex = generators[topic](id, n);
        if (!seen.has(ex[1])) {
          seen.add(ex[1]);
          lesson[4].push(ex);
        }
      }
    });
  }
})();
