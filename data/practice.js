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
      noNext: "Все уроки этой дорожки пройдены.", replay: "Повторить урок", empty: "(ничего)"
    },
    it: {
      title: "Pratica di programmazione", intro: "Scegli un linguaggio. Ogni lezione sblocca la successiva.",
      completed: "Lezioni completate", done: "Completata", open: "Inizia", locked: "Completa prima la lezione precedente",
      back: "Alle lezioni", output: "Che cosa stampa il codice?", fill: "Che cosa va al posto di ___?",
      choice: "Scegli che cosa va al posto di ___", compare: "La condizione deve includere chi ha 18 anni.",
      answer: "La tua risposta", check: "Verifica", next: "Avanti", retry: "Riprova",
      correct: "Esatto!", wrong: "Non ancora", reveal: "Mostra la soluzione", solution: "Soluzione",
      finish: "Lezione completata!", repeat: "Hai consultato delle soluzioni. Ripeti la lezione per sbloccare la successiva.",
      noNext: "Hai completato tutte le lezioni di questo percorso.", replay: "Ripeti la lezione", empty: "(vuoto)"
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
    run = { index, step: 0, revealed: false, state: "", value: "", choice: null };
    prepare();
  }
  function prepare() {
    const answers = courses[selected][run.index][4][run.step][2];
    run.order = shuffle(answers.map((_, i) => i));
    run.state = "";
    run.value = "";
    run.choice = null;
    render();
  }
  function render() {
    document.documentElement.lang = lang;
    document.title = t("title") + " · Quiz Unicam";
    language.textContent = bilingual("Italiano", "Русский");
    if (run) renderLesson();
    else renderTrack();
  }
  function renderTrack() {
    const lessons = courses[selected];
    const done = progress[selected];
    panel.innerHTML = `<h1>${t("title")}</h1><p class="muted">${t("intro")}</p>
      <div class="tabs">${Object.entries(names).map(([id, name]) =>
        `<button data-course="${id}" aria-pressed="${id === selected}">${name}</button>`).join("")}</div>
      <h2>${names[selected]}</h2><p>${t("completed")} ${done}/${lessons.length}</p>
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
  function renderLesson() {
    const [ru, it, tipRu, tipIt, exercises] = courses[selected][run.index];
    const title = escape(bilingual(ru, it));
    if (run.step === exercises.length) {
      const successor = run.index + 1;
      const canContinue = successor < courses[selected].length && progress[selected] >= successor;
      panel.innerHTML = `<section class="card"><h1 tabindex="-1">${t(run.revealed ? "solution" : "finish")}</h1>
        <p>${run.revealed ? t("repeat") : successor === courses[selected].length ? t("noNext") : title}</p>
        <div class="row"><button id="leave">${t("back")}</button>
        <button id="restart">${t("replay")}</button>
        ${canContinue ? `<button id="successor" class="primary">${t("next")}</button>` : ""}</div></section>`;
      panel.querySelector("#leave").onclick = goBack;
      panel.querySelector("#restart").onclick = () => start(run.index);
      panel.querySelector("#successor")?.addEventListener("click", () => start(successor));
      panel.querySelector("h1").focus();
      return;
    }
    const [kind, code, answers, explanationRu, explanationIt, goal] = exercises[run.step];
    const resolved = run.state === "correct" || run.state === "solution";
    const choice = kind === "choice";
    const aim = goal ? bilingual(...goal) : answers[0] === ">=" ? t("compare") : "";
    panel.innerHTML = `<button class="exit" id="leave">← ${t("back")}</button>
      <section class="card">
      <h1 tabindex="-1">${names[selected]} · ${title}</h1>
      <p class="muted">${run.step + 1}/${exercises.length}</p>
      <progress value="${run.step + Number(resolved)}" max="${exercises.length}" aria-label="${t("completed")}"></progress>
      <p>${escape(bilingual(tipRu, tipIt))}</p>
      <h2>${t(kind)}</h2>${aim ? `<p>${escape(aim)}</p>` : ""}<pre><code>${escape(code)}</code></pre>
      <form><div class="row">${choice ? run.order.map(i => `<button type="button" data-choice="${i}"
        aria-pressed="${run.choice === i}" class="${run.choice === i ? "selected" : ""}" ${resolved ? "disabled" : ""}>
        <code>${escape(answers[i] || t("empty"))}</code></button>`).join("") : ""}</div>
      ${choice ? "" : `<label for="response">${t("answer")}</label>
        <textarea id="response" rows="2" spellcheck="false" ${resolved ? "readonly" : ""}>${escape(run.value)}</textarea>`}
      <div class="feedback ${run.state === "wrong" ? "bad" : ""}" role="status" ${run.state ? "" : "hidden"}>
        ${run.state ? `<p><b>${t(run.state)}</b>${run.state === "solution" ? ` · <code>${escape(answers[0] || t("empty"))}</code>` : ""}</p>
        <p>${resolved ? escape(bilingual(explanationRu, explanationIt)) : t("retry")}</p>` : ""}
      </div>
      <div class="row">${resolved ? `<button class="primary" type="button" id="next">${t("next")}</button>` :
        `<button class="primary" type="submit" id="check" ${choice && run.choice === null ? "disabled" : ""}>${t("check")}</button>
         <button type="button" id="reveal">${t("reveal")}</button>`}</div></form></section>`;
    panel.querySelector("#leave").onclick = goBack;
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
      if (run.step < exercises.length) {
        prepare();
        panel.querySelector("h2").setAttribute("tabindex", "-1");
        panel.querySelector("h2").focus();
      } else {
        if (!run.revealed && progress[selected] === run.index) {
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
