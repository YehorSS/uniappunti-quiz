// Deterministic variants. A stable order keeps practice sets on the same exercises.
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

  function exercise(id, topic, n) {
    const { print, inline, variable, loop, array } = snippets[id];
    const a = n + 4;
    const b = n % 8 + 2;
    const flavor = n % 4;
    if (topic === 0) {
      const tags = ["item", "test", "box", "line"];
      const label = tags[flavor];
      if (flavor === 0) return output(print(JSON.stringify(label + "-" + a)), label + "-" + a,
        "Перепиши текст внутри кавычек.", "Copia il testo fra virgolette.");
      if (flavor === 1) return output(inline(JSON.stringify(label)) + "\n" + print(a), label + a,
        "Первая команда не переносит строку. Число стоит сразу после слова.", "La prima stampa non va a capo. Il numero segue subito la parola.");
      if (flavor === 2) return output(print(JSON.stringify(label)) + "\n" + print(a), label + "\n" + a,
        "Две команды с переносом дают две строки.", "Due stampe con a capo producono due righe.");
      return output(inline(a) + "\n" + inline(JSON.stringify(":")) + "\n" + print(b), a + ":" + b,
        "До последнего вывода переноса нет. Порядок: число, двоеточие, число.", "Prima dell'ultima stampa non ci sono a capo. Ordine: numero, due punti, numero.");
    }
    if (topic === 1) {
      const op = ["+=", "-=", "*=", "/="][flavor];
      const sym = ["+", "−", "×", "/"][flavor];
      const value = [a + b, a - b, a * b, Math.trunc(a / b)][flavor];
      const divRu = flavor === 3 ? ` (целочисленное деление: ${a} / ${b} = ${(a / b).toFixed(2)}, дробную часть просто отбрасываем → ${value})` : "";
      const divIt = flavor === 3 ? ` (divisione tra interi: ${a} / ${b} = ${(a / b).toFixed(2)}, la parte decimale si tronca → ${value})` : "";
      return output(variable("x", a, true) + "\nx " + op + " " + b + ";\n" + print("x"), value,
        "1) Сначала в переменной x лежит " + a + ".\n2) Запись x " + op + " " + b + " означает x = x " + sym + " " + b + " → " + a + " " + sym + " " + b + " = " + value + divRu + ".\n3) В конце печатаем новое значение x: " + value + ".",
        "1) All'inizio x vale " + a + ".\n2) x " + op + " " + b + " significa x = x " + sym + " " + b + " → " + a + " " + sym + " " + b + " = " + value + divIt + ".\n3) Alla fine si stampa il nuovo x: " + value + ".");
    }
    if (topic === 2) {
      const threshold = a + (Math.floor(n / 4) % 3) - 1;
      const test = [a % 3 === 0, a > threshold, a === threshold, a <= threshold][flavor];
      const cond = ["x % 3 == 0", "x > " + threshold, "x == " + threshold, "x <= " + threshold][flavor];
      const evalRu = flavor === 0 ? `Остаток ${a} % 3 = ${a % 3} (${test ? "равен 0 → истина" : "не равен 0 → ложь"})` : `${a} ${["", ">", "==", "<="][flavor]} ${threshold} — это ${test ? "истина" : "ложь"}`;
      const evalIt = flavor === 0 ? `Resto ${a} % 3 = ${a % 3} (${test ? "uguale a 0 → vero" : "diverso da 0 → falso"})` : `${a} ${["", ">", "==", "<="][flavor]} ${threshold} è ${test ? "vero" : "falso"}`;
      const code = variable("x", a) + "\n" + (id === "rust" ? "if " + cond : "if (" + cond + ")") +
        ' {\n    ' + print('"A"') + '\n} else {\n    ' + print('"B"') + "\n}";
      return output(code, test ? "A" : "B",
        "1) Подставляем x = " + a + " в условие " + cond + ".\n2) " + evalRu + ".\n3) " + (test ? "Условие истинно → выполняется ветка if, печатаем A." : "Условие ложно → пропускаем if и идём в else, печатаем B."),
        "1) Sostituiamo x = " + a + " in " + cond + ".\n2) " + evalIt + ".\n3) " + (test ? "Vero → eseguiamo il ramo if e stampiamo A." : "Falso → saltiamo if, entriamo in else e stampiamo B."));
    }
    if (topic === 3) {
      const length = n % 5 + 2;
      const values = Array.from({ length }, (_, i) => a + i);
      if (flavor === 0) return output(loop(a, a + length, inline("i")), values.join(""),
        "1) Цикл идёт от " + a + " до " + (a + length) + " (правая граница " + (a + length) + " НЕ включается).\n2) Значения i по шагам: " + values.join(", ") + ".\n3) Печать без переноса строки и пробелов склеивает их подряд: " + values.join("") + ".",
        "1) Il ciclo va da " + a + " fino a " + (a + length) + " escluso.\n2) Valori di i passo per passo: " + values.join(", ") + ".\n3) La stampa senza a capo li unisce di seguito: " + values.join("") + ".");
      const update = ["", "s += i;", "s += 1;", "s += i % 2;"][flavor];
      const added = values.map(i => flavor === 1 ? i : flavor === 2 ? 1 : i % 2);
      let acc = 0;
      const trace = values.map((v, idx) => { const prev = acc; acc += added[idx]; return `i=${v}: s = ${prev} + ${added[idx]} = ${acc}`; }).join("; ");
      return output(variable("s", 0, true) + "\n" + loop(a, a + length, update) + "\n" + print("s"),
        acc,
        "1) В начале s = 0, цикл перебирает i = " + values.join(", ") + ".\n2) По шагам (" + update + "): " + trace + ".\n3) После цикла печатаем s = " + acc + ".",
        "1) All'inizio s = 0, il ciclo visita i = " + values.join(", ") + ".\n2) Passo per passo (" + update + "): " + trace + ".\n3) Alla fine si stampa s = " + acc + ".");
    }
    const index = Math.floor(n / 4) % 3;
    const values = [a, a + b, a + b * 2];
    const idxMap = values.map((v, i) => `v[${i}]=${v}`).join(", ");
    if (flavor === 0) return output(array(values) + "\n" + print("v[" + index + "]"), values[index],
      "Индексы в массиве всегда начинаются с 0: " + idxMap + ".\nПоэтому v[" + index + "] = " + values[index] + ".",
      "Gli indici partono sempre da 0: " + idxMap + ".\nQuindi v[" + index + "] = " + values[index] + ".");
    if (id === "rust" && flavor === 3) return output(
      'fn conta(s: &str) -> usize { s.len() }\n// main\nlet parola = String::from("rs' + a + '");\n' +
      print("conta(&parola)") + "\n" + print("parola"), String("rs" + a).length + "\nrs" + a,
      "1) &parola передаёт ссылку (заимствование) без передачи владения.\n2) s.len() считает длину строки \"rs" + a + "\" = " + String("rs" + a).length + " и печатает это число.\n3) Так как владение осталось у parola, вторая строка спокойно печатает rs" + a + ".",
      "1) &parola passa un riferimento (prestito) senza spostare la proprietà.\n2) s.len() conta i caratteri di \"rs" + a + "\" = " + String("rs" + a).length + ".\n3) parola è ancora valida, quindi la seconda riga stampa rs" + a + ".");
    if (id === "cpp" && flavor === 3) return output(
      "void cambia(int& x) { x += " + b + "; }\n// main\n" + array(values) + "\ncambia(v[" + index + "]);\n" + print("v[" + index + "]"),
      values[index] + b,
      "1) Индексы с нуля: " + idxMap + " → v[" + index + "] = " + values[index] + ".\n2) Параметр int& x — ссылка на сам элемент (не копия!), поэтому x += " + b + " меняет v[" + index + "] на " + values[index] + " + " + b + " = " + (values[index] + b) + ".",
      "1) Indici da 0: " + idxMap + " → v[" + index + "] = " + values[index] + ".\n2) int& x è un riferimento all'elemento originale, quindi x += " + b + " lo cambia in " + values[index] + " + " + b + " = " + (values[index] + b) + ".");
    const expression = flavor === 1 ? "x * " + b : flavor === 2 ? "x + " + b : "x - " + b;
    const resVal = flavor === 1 ? values[index] * b : flavor === 2 ? values[index] + b : values[index] - b;
    const fn = id === "rust" ? "fn calcola(x: i32) -> i32 { " + expression + " }" :
      (id === "java" ? "static " : "") + "int calcola(int x) { return " + expression + "; }";
    return output(fn + "\n// main\n" + array(values) + "\n" + print("calcola(v[" + index + "])"),
      resVal,
      "1) Индексы с нуля: " + idxMap + " → v[" + index + "] = " + values[index] + ".\n2) Передаём " + values[index] + " в функцию calcola вместо x.\n3) Считаем " + expression.replace("x", String(values[index])) + " = " + resVal + ".",
      "1) Indici da 0: " + idxMap + " → v[" + index + "] = " + values[index] + ".\n2) Passiamo " + values[index] + " a calcola al posto di x.\n3) Calcoliamo " + expression.replace("x", String(values[index])) + " = " + resVal + ".");
  }

  for (const [id, lessons] of Object.entries(window.PRACTICE_LESSONS)) {
    lessons.forEach((lesson, topic) => {
      for (let n = 0; lesson[4].length < 100; n++) lesson[4].push(exercise(id, topic, n));
    });
  }
})();
