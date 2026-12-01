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
      const value = [a + b, a - b, a * b, Math.trunc(a / b)][flavor];
      return output(variable("x", a, true) + "\nx " + op + " " + b + ";\n" + print("x"), value,
        "Начни с x = " + a + ". Примени " + op + " к числу " + b + ". Получится " + value + ". При делении целых дробная часть отбрасывается.",
        "Parti da x = " + a + ". Applica " + op + " a " + b + ". Ottieni " + value + ". La divisione intera tronca la parte frazionaria.");
    }
    if (topic === 2) {
      const threshold = a + (Math.floor(n / 4) % 3) - 1;
      const test = [a % 3 === 0, a > threshold, a === threshold, a <= threshold][flavor];
      const cond = ["x % 3 == 0", "x > " + threshold, "x == " + threshold, "x <= " + threshold][flavor];
      const code = variable("x", a) + "\n" + (id === "rust" ? "if " + cond : "if (" + cond + ")") +
        ' {\n    ' + print('"A"') + '\n} else {\n    ' + print('"B"') + "\n}";
      return output(code, test ? "A" : "B",
        "В условии " + cond + " подставь x = " + a + ". " + (test ? "Условие истинно: печатаем A." : "Условие ложно: печатаем B."),
        "In " + cond + " sostituisci x = " + a + ". " + (test ? "Vero: stampa A." : "Falso: stampa B."));
    }
    if (topic === 3) {
      const length = n % 5 + 2;
      const values = Array.from({ length }, (_, i) => a + i);
      if (flavor === 0) return output(loop(a, a + length, inline("i")), values.join(""),
        "Цикл берёт значения " + values.join(", ") + ". Печать идёт подряд.", "Il ciclo visita " + values.join(", ") + ". La stampa è continua.");
      const update = ["", "s += i;", "s += 1;", "s += i % 2;"][flavor];
      const added = values.map(i => flavor === 1 ? i : flavor === 2 ? 1 : i % 2);
      return output(variable("s", 0, true) + "\n" + loop(a, a + length, update) + "\n" + print("s"),
        added.reduce((sum, i) => sum + i, 0), "s начинает с 0. По кругам прибавляем " + added.join(", ") + ".",
        "s parte da 0. A ogni giro aggiungiamo " + added.join(", ") + ".");
    }
    const index = Math.floor(n / 4) % 3;
    const values = [a, a + b, a + b * 2];
    if (flavor === 0) return output(array(values) + "\n" + print("v[" + index + "]"), values[index],
      "Отсчёт начинается с 0. Индекс " + index + " — это элемент номер " + (index + 1) + ".", "L'indice " + index + " indica l'elemento numero " + (index + 1) + ".");
    if (id === "rust" && flavor === 3) return output(
      'fn conta(s: &str) -> usize { s.len() }\n// main\nlet parola = String::from("rs' + a + '");\n' +
      print("conta(&parola)") + "\n" + print("parola"), String("rs" + a).length + "\nrs" + a,
      "& даёт функции прочитать ASCII-строку. len считает байты. После вызова владельцем остаётся parola.",
      "& permette alla funzione di leggere la stringa ASCII. len conta i byte. Dopo la chiamata parola è ancora utilizzabile.");
    if (id === "cpp" && flavor === 3) return output(
      "void cambia(int& x) { x += " + b + "; }\n// main\n" + array(values) + "\ncambia(v[" + index + "]);\n" + print("v[" + index + "]"),
      values[index] + b, "Ссылка меняет сам элемент: " + values[index] + " + " + b + ".", "Il riferimento modifica l'elemento: " + values[index] + " + " + b + ".");
    const expression = flavor === 1 ? "x * " + b : flavor === 2 ? "x + " + b : "x - " + b;
    const fn = id === "rust" ? "fn calcola(x: i32) -> i32 { " + expression + " }" :
      (id === "java" ? "static " : "") + "int calcola(int x) { return " + expression + "; }";
    return output(fn + "\n// main\n" + array(values) + "\n" + print("calcola(v[" + index + "])"),
      flavor === 1 ? values[index] * b : flavor === 2 ? values[index] + b : values[index] - b,
      "Индекс даёт " + values[index] + ". Подставь это число вместо x в " + expression + ".",
      "L'indice dà " + values[index] + ". Sostituiscilo a x in " + expression + ".");
  }

  for (const [id, lessons] of Object.entries(window.PRACTICE_LESSONS)) {
    lessons.forEach((lesson, topic) => {
      for (let n = 0; lesson[4].length < 100; n++) lesson[4].push(exercise(id, topic, n));
    });
  }
})();
