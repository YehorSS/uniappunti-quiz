(() => {
  const courses = window.PRACTICE_LESSONS;
  const names = { java: "Java", rust: "Rust", cpp: "C++" };
  const panel = document.getElementById("practice");
  const language = document.getElementById("language");
  const words = {
    ru: {
      title: "Практика программирования", intro: "Выбери язык. Каждый урок открывает следующий.",
      completed: "Уроки пройдены", done: "Пройден", open: "Начать", locked: "Откроется после предыдущего урока",
      back: "К урокам", output: "Что напечатает этот код?", fill: "Что вписать вместо ___?",
      choice: "Выбери, что поставить вместо ___", compare: "Включи в условие возраст 18 лет.",
      answer: "Твой ответ", check: "Проверить", next: "Дальше", retry: "Попробовать ещё раз",
      correct: "Верно!", wrong: "Пока нет", reveal: "Показать решение", solution: "Решение",
      finish: "Урок пройден!", repeat: "В этом уроке есть разобранные ответы. Пройди его ещё раз, чтобы открыть следующий.",
      noNext: "Все уроки этой дорожки пройдены.", replay: "Повторить урок", empty: "(ничего)",
      guide: "Как решать", example: "Пример с разбором", printed: "Что получится",
      startCore: "К заданиям урока", practice: "Дополнительная практика", set: "Набор",
      startSet: "Начать тренировку", practiceDone: "Тренировка завершена", repeatSet: "Повторить тренировку",
      setsIntro: "97 задач на эту тему (вывод кода, пропуски и выбор ответа). Можно решать наборами или случайным миксом.",
      mix: "🎲 Случайный микс (10 задач)",
      hint: "Подсказка", hintWrong: "Попробуй ещё раз — можешь открыть подсказку или пример с разбором выше.",
      videos: "Видео по теме (YouTube)", moreVideos: "Найти ещё видео на YouTube"
    },
    it: {
      title: "Pratica di programmazione", intro: "Scegli un linguaggio. Ogni lezione sblocca la successiva.",
      completed: "Lezioni completate", done: "Completata", open: "Inizia", locked: "Completa prima la lezione precedente",
      back: "Alle lezioni", output: "Che cosa stampa il codice?", fill: "Che cosa va al posto di ___?",
      choice: "Scegli che cosa va al posto di ___", compare: "La condizione deve includere chi ha 18 anni.",
      answer: "La tua risposta", check: "Verifica", next: "Avanti", retry: "Riprova",
      correct: "Esatto!", wrong: "Non ancora", reveal: "Mostra la soluzione", solution: "Soluzione",
      finish: "Lezione completata!", repeat: "Hai consultato delle soluzioni. Ripeti la lezione per sbloccare la successiva.",
      noNext: "Hai completato tutte le lezioni di questo percorso.", replay: "Ripeti la lezione", empty: "(vuoto)",
      guide: "Come si risolve", example: "Esempio svolto", printed: "Risultato",
      startCore: "Agli esercizi della lezione", practice: "Pratica aggiuntiva", set: "Gruppo",
      startSet: "Inizia la pratica", practiceDone: "Pratica terminata", repeatSet: "Ripeti la pratica",
      setsIntro: "97 esercizi sul tema (output, completamento e scelta multipla). Puoi farli a gruppi o in ordine casuale.",
      mix: "🎲 Mix casuale (10 esercizi)",
      hint: "Suggerimento", hintWrong: "Riprova: puoi aprire il suggerimento o l'esempio svolto qui sopra.",
      videos: "Video sul tema (YouTube)", moreVideos: "Cerca altri video su YouTube"
    }
  };
  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const write = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  let saved;
  try { saved = JSON.parse(read("uq-practice-progress")); } catch {}
  const progress = Object.fromEntries(Object.entries(courses).map(([id, lessons]) => {
    const n = saved?.[id];
    return [id, Number.isInteger(n) && n >= 0 && n <= lessons.length ? n : 0];
  }));
  let lang = read("uq-lang") === "ru" ? "ru" : "it";
  let selected = "java";
  let run = null;
  const coreSize = 3;
  const setSize = 10;
  const t = key => words[lang][key];
  const bilingual = (ru, it) => lang === "ru" ? ru : it;
  const escape = value => String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
  function shuffle(items) {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }
  function start(index) {
    if (index > progress[selected] || !courses[selected][index]) return;
    run = { index, guide: true, offset: 0 };
    render();
    panel.querySelector("h1").focus();
  }
  function begin(offset) {
    const exercises = courses[selected][run.index][4];
    if (!Number.isInteger(offset) || offset < 0 || offset >= exercises.length) return;
    Object.assign(run, {
      guide: false, offset, step: offset, revealed: false, queue: null,
      end: offset === 0 ? coreSize : Math.min(offset + setSize, exercises.length)
    });
    prepare();
    panel.querySelector("h1").focus();
  }
  function beginMix() {
    const exercises = courses[selected][run.index][4];
    const pool = shuffle(Array.from({ length: exercises.length - coreSize }, (_, i) => i + coreSize)).slice(0, setSize);
    Object.assign(run, {
      guide: false, offset: coreSize, step: 0, revealed: false, queue: pool, end: pool.length
    });
    prepare();
    panel.querySelector("h1").focus();
  }
  function currentExercise() {
    const exercises = courses[selected][run.index][4];
    return exercises[run.queue ? run.queue[run.step] : run.step];
  }
  function prepare() {
    const answers = currentExercise()[2];
    run.order = shuffle(answers.map((_, i) => i));
    run.state = "";
    run.value = "";
    run.choice = null;
    run.showHint = false;
    render();
  }
  function lessonHint(topic, kind) {
    const hints = {
      ru: [
        "Следи за print vs println: println переводит на новую строку, а print оставляет курсор на той же.",
        "Считай сверху вниз строка за строкой. При делении двух целых (int / int) дробная часть отбрасывается.",
        "Подставь значение переменной в условие. Если оно истинно — выполняется if, иначе — else. % даёт остаток от деления.",
        "Выпиши значения счётчика i на каждом круге. Обрати внимание на знак (< или <=, .. или ..=).",
        "Помни: первый элемент массива имеет индекс 0 (v[0] — первый, v[1] — второй). Передай значение в функцию и посчитай."
      ],
      it: [
        "Attenzione a print vs println: println va a capo, print resta sulla stessa riga.",
        "Segui il codice riga per riga. Nella divisione tra interi la parte decimale viene troncata.",
        "Sostituisci la variabile nella condizione: se vera esegui if, se falsa else. % calcola il resto.",
        "Annota i valori di i a ogni giro. Controlla bene il limite (< oppure <=, .. oppure ..=).",
        "Ricorda: il primo elemento ha indice 0 (v[0] è il primo, v[1] il secondo). Sostituisci il valore nella funzione."
      ]
    };
    const fillExtra = lang === "ru" ? " Впиши ровно недостающее слово или оператор вместо ___." : " Scrivi esattamente la parola o l'operatore mancante al posto di ___.";
    return hints[lang][topic] + (kind === "fill" ? fillExtra : "");
  }
  function renderVideos(langId, topicIndex) {
    const v = window.QUIZ_VIDEOS?.practice?.[langId];
    if (!v) return "";
    const items = [...(v.topics?.[topicIndex] || []), ...(v.general || [])];
    const query = encodeURIComponent(`${names[langId]} ${bilingual(courses[langId][topicIndex][0], courses[langId][topicIndex][1])} ${lang === "ru" ? "урок" : "tutorial"}`);
    return `<div class="video-box"><h2>🎬 ${t("videos")}</h2><ul class="video-list">${
      items.map(([titleRu, titleIt, url]) => `<li><a href="${escape(url)}" target="_blank" rel="noopener">▶ ${escape(bilingual(titleRu, titleIt))}</a></li>`).join("")
    }<li><a href="https://www.youtube.com/results?search_query=${query}" target="_blank" rel="noopener">🔍 ${t("moreVideos")}</a></li></ul></div>`;
  }
  function render() {
    document.documentElement.lang = lang;
    document.title = t("title") + " · Quiz Unicam";
    language.textContent = bilingual("Italiano", "Русский");
    if (run?.guide) renderGuide();
    else if (run) renderLesson();
    else renderTrack();
  }
  function renderTrack() {
    const lessons = courses[selected];
    const done = progress[selected];
    const count = lessons.reduce((sum, lesson) => sum + lesson[4].length, 0);
    panel.innerHTML = `<h1>${t("title")}</h1><p class="muted">${t("intro")}</p>
      <div class="tabs">${Object.entries(names).map(([id, name]) =>
        `<button data-course="${id}" aria-pressed="${id === selected}">${name}</button>`).join("")}</div>
      <h2>${names[selected]}</h2><p>${t("completed")} ${done}/${lessons.length} · ${count} ${bilingual("заданий", "esercizi")}</p>
      <progress value="${done}" max="${lessons.length}" aria-label="${t("completed")}"></progress>
      <ol class="track">${lessons.map(([ru, it], i) => `<li><button data-lesson="${i}" ${i > done ? "disabled" : ""}>
        <span class="badge" aria-hidden="true">${i < done ? "✓" : i + 1}</span>
        <span><b>${escape(bilingual(ru, it))}</b><small>${t(i < done ? "done" : i === done ? "open" : "locked")}</small></span>
      </button></li>`).join("")}</ol>`;
    panel.querySelectorAll("[data-course]").forEach(button => button.onclick = () => {
      selected = button.dataset.course;
      render();
      panel.querySelector(`[data-course="${selected}"]`).focus();
    });
    panel.querySelectorAll("[data-lesson]").forEach(button => button.onclick = () => start(Number(button.dataset.lesson)));
  }
  function goBack() {
    const index = run.index;
    run = null;
    render();
    panel.querySelector(`[data-lesson="${index}"]`)?.focus();
  }
  function renderGuide() {
    const [ru, it, tipRu, tipIt, exercises] = courses[selected][run.index];
    const [code, steps, result] = window.PRACTICE_GUIDES[selected][run.index];
    const sets = [];
    for (let offset = coreSize; offset < exercises.length; offset += setSize) {
      const end = Math.min(offset + setSize, exercises.length);
      sets.push(`<option value="${offset}">${offset - coreSize + 1}–${end - coreSize}</option>`);
    }
    panel.innerHTML = `<button class="exit" id="leave">← ${t("back")}</button>
      <section class="card"><h1 tabindex="-1">${names[selected]} · ${escape(bilingual(ru, it))}</h1>
      <h2>${t("guide")}</h2><p>${escape(bilingual(tipRu, tipIt))}</p>
      <h2>${t("example")}</h2><pre><code>${escape(code)}</code></pre>
      <ol class="guide-steps">${steps.map(step => `<li>${escape(bilingual(...step))}</li>`).join("")}</ol>
      <p><b>${t("printed")}</b></p><pre><code>${escape(result)}</code></pre>
      <button id="begin" class="primary">${t("startCore")}</button>
      <div class="practice-options"><h2>${t("practice")}</h2><p>${t("setsIntro")}</p>
      <div class="row"><label for="practice-set">${t("set")}</label>
      <select id="practice-set">${sets.join("")}</select><button id="drill">${t("startSet")}</button><button id="mix">${t("mix")}</button></div></div>
      ${renderVideos(selected, run.index)}</section>`;
    panel.querySelector("#leave").onclick = goBack;
    panel.querySelector("#begin").onclick = () => begin(0);
    panel.querySelector("#drill").onclick = () => begin(Number(panel.querySelector("#practice-set").value));
    panel.querySelector("#mix").onclick = beginMix;
  }
  function renderLesson() {
    const [ru, it, tipRu, tipIt, exercises] = courses[selected][run.index];
    const title = escape(bilingual(ru, it));
    if (run.step === run.end) {
      const successor = run.index + 1;
      const drill = run.offset > 0 || !!run.queue;
      const canContinue = !drill && successor < courses[selected].length && progress[selected] >= successor;
      panel.innerHTML = `<section class="card"><h1 tabindex="-1">${t(drill ? "practiceDone" : run.revealed ? "solution" : "finish")}</h1>
        <p>${drill ? title : run.revealed ? t("repeat") : successor === courses[selected].length ? t("noNext") : title}</p>
        <div class="row"><button id="leave">${t("back")}</button>
        <button id="restart">${run.queue ? t("mix") : t(drill ? "repeatSet" : "replay")}</button>
        ${drill && !run.queue && run.end < exercises.length ? `<button id="next-set" class="primary">${t("next")}</button>` : ""}
        ${canContinue ? `<button id="successor" class="primary">${t("next")}</button>` : ""}</div></section>`;
      panel.querySelector("#leave").onclick = goBack;
      panel.querySelector("#restart").onclick = () => run.queue ? beginMix() : begin(run.offset);
      panel.querySelector("#next-set")?.addEventListener("click", () => begin(run.end));
      panel.querySelector("#successor")?.addEventListener("click", () => start(successor));
      panel.querySelector("h1").focus();
      return;
    }
    const [kind, code, answers, explanationRu, explanationIt, goal] = currentExercise();
    const [guideCode, guideSteps, guideRes] = window.PRACTICE_GUIDES[selected][run.index];
    const resolved = run.state === "correct" || run.state === "solution";
    const choice = kind === "choice";
    const aim = goal ? bilingual(...goal) : answers[0] === ">=" ? t("compare") : "";
    const pos = run.queue ? run.step + 1 : run.step - run.offset + 1;
    const total = run.queue ? run.end : run.end - run.offset;
    panel.innerHTML = `<button class="exit" id="leave">← ${t("back")}</button>
      <section class="card">
      <h1 tabindex="-1">${names[selected]} · ${title}</h1>
      <p class="muted">${pos}/${total}</p>
      <progress value="${pos - 1 + Number(resolved)}" max="${total}" aria-label="${t("completed")}"></progress>
      <p>${escape(bilingual(tipRu, tipIt))}</p>
      <details class="inline-guide"><summary>📖 ${t("example")}</summary>
        <pre><code>${escape(guideCode)}</code></pre>
        <ol class="guide-steps">${guideSteps.map(step => `<li>${escape(bilingual(...step))}</li>`).join("")}</ol>
        <p><b>${t("printed")}:</b> <code>${escape(guideRes)}</code></p>
      </details>
      <h2>${t(kind)}</h2>${aim ? `<p>${escape(aim)}</p>` : ""}<pre><code>${escape(code)}</code></pre>
      <form><div class="row">${choice ? run.order.map(i => `<button type="button" data-choice="${i}"
        aria-pressed="${run.choice === i}" class="${run.choice === i ? "selected" : ""}" ${resolved ? "disabled" : ""}>
        <code>${escape(answers[i] || t("empty"))}</code></button>`).join("") : ""}</div>
      ${choice ? "" : `<label for="response">${t("answer")}</label>
        <textarea id="response" rows="2" spellcheck="false" ${resolved ? "readonly" : ""}>${escape(run.value)}</textarea>`}
      ${run.showHint && !resolved ? `<div class="feedback hint-box">💡 ${escape(lessonHint(run.index, kind))}</div>` : ""}
      <div class="feedback ${run.state === "wrong" ? "bad" : ""}" role="status" ${run.state ? "" : "hidden"}>
        ${run.state ? `<p><b>${t(run.state)}</b>${run.state === "solution" ? ` · <code>${escape(answers[0] || t("empty"))}</code>` : ""}</p>
        <p>${resolved ? escape(bilingual(explanationRu, explanationIt)) : t("hintWrong")}</p>` : ""}
      </div>
      <div class="row">${resolved ? `<button class="primary" type="button" id="next">${t("next")}</button>` :
        `<button class="primary" type="submit" id="check" ${choice && run.choice === null ? "disabled" : ""}>${t("check")}</button>
         <button type="button" id="hint-btn" ${run.showHint ? "disabled" : ""}>💡 ${t("hint")}</button>
         <button type="button" id="reveal">${t("reveal")}</button>`}</div></form></section>`;
    panel.querySelector("#leave").onclick = goBack;
    panel.querySelector("#hint-btn")?.addEventListener("click", () => {
      run.showHint = true;
      render();
    });
    panel.querySelectorAll("[data-choice]").forEach(button => button.onclick = () => {
      run.choice = Number(button.dataset.choice);
      panel.querySelectorAll("[data-choice]").forEach(option => {
        const active = option === button;
        option.classList.toggle("selected", active);
        option.setAttribute("aria-pressed", active);
      });
      panel.querySelector("#check").disabled = false;
    });
    panel.querySelector("#response")?.addEventListener("input", e => { run.value = e.target.value; });
    panel.querySelector("form").onsubmit = e => {
      e.preventDefault();
      if (resolved) return;
      const normalize = value => kind === "fill"
        ? (value.trim().match(/\+\+|\+=|==|<<|\.\.=|\w+|[^\s]/g) || []).join(" ")
        : value.trim().replace(/\r\n/g, "\n");
      const correct = choice ? run.choice === 0 : answers.some(answer => normalize(answer) === normalize(run.value));
      run.state = correct ? "correct" : "wrong";
      render();
      panel.querySelector(correct ? "#next" : choice ? '[aria-pressed="true"]' : "#response")?.focus();
    };
    panel.querySelector("#reveal")?.addEventListener("click", () => {
      run.revealed = true;
      run.state = "solution";
      render();
      panel.querySelector("#next").focus();
    });
    panel.querySelector("#next")?.addEventListener("click", () => {
      run.step++;
      if (run.step < run.end) {
        prepare();
        panel.querySelector("h2").setAttribute("tabindex", "-1");
        panel.querySelector("h2").focus();
      } else {
        if (!run.queue && run.offset === 0 && !run.revealed && progress[selected] === run.index) {
          progress[selected]++;
          write("uq-practice-progress", JSON.stringify(progress));
        }
        render();
      }
    });
  }
  language.onclick = () => {
    lang = lang === "ru" ? "it" : "ru";
    write("uq-lang", lang);
    render();
  };
  render();
})();
