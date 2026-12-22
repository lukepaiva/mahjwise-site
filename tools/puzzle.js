// The free Beginner daily puzzle, playable in any browser. DATA is added by build.cjs.
(() => {
  const root = document.getElementById("puzzle");
  const embedded = document.documentElement.classList.contains("embedded");
  const HOME = "https://help.playmahjwise.com/daily/";
  const STORE = "https://apps.apple.com/app/id6847734086";
  const now = new Date();
  const today = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);

  // Same generator as game/daily.js in the app, so everyone gets the same five questions.
  function dailySet(date) {
    let seed = (date * 3 + 1) >>> 0;
    const random = () => {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const pool = DATA.pool.slice();
    const selected = [];
    while (selected.length < 5 && pool.length) {
      const q = pool.splice(Math.floor(random() * pool.length), 1)[0];
      if (selected.some((x) => x.title === q.title)) continue;
      const order = q.opts.map((_, i) => i);
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      selected.push({ ...q, opts: order.map((i) => q.opts[i]), answer: order.indexOf(q.answer) });
    }
    return selected;
  }
  window.wiseDailySet = dailySet;

  // Accept only the key the app accepts: a five-digit day and a level from 0 to 2.
  const key = /[?&]d=(\d{5})-([012])(?:&|$)/.exec(location.search);
  const valid = key && +key[1] <= today + 1 && +key[1] >= today - 30;
  const date = valid ? +key[1] : today;
  const level = valid ? +key[2] : 0;
  const questions = dailySet(date);

  // Storage can be blocked inside another site. The puzzle still works without it.
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem("mahjwise-daily")) || {};
  } catch {}
  const save = () => {
    try {
      for (const d of Object.keys(saved)) if (+d < today - 60) delete saved[d];
      localStorage.setItem("mahjwise-daily", JSON.stringify(saved));
    } catch {}
  };
  const streak = () => {
    let n = 0;
    while (saved[date - n]) n++;
    return n;
  };

  let step = 0,
    pick = -1,
    result = "",
    tip = false,
    aided = false,
    marks = [],
    done = !!saved[date];
  if (done) marks = [...saved[date]].map((x) => x === "1");

  const dateName = new Date(date * 864e5).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "long",
    day: "numeric",
  });
  const tiles = (list) =>
    '<div class="shown">' + list.split(" ").map((t) => DATA.tiles[t]).join("") + "</div>";
  const picture = (q) => (!q.art ? "" : q.art === "line" ? DATA.line : tiles(q.art));
  const store = (label, cls) =>
    '<a class="button ' + cls + '" href="' + STORE + '" target="_blank" rel="noopener">' + label + "</a>";

  function question() {
    const q = questions[step];
    const yes = result === "yes",
      no = result === "no";
    const title = yes
      ? "You got it!"
      : no
        ? q.tiles
          ? "That’s " + (q.opts[pick].length === 2 ? "the " : "") + DATA.names[q.opts[pick]]
          : "Let’s try again"
        : q.title;
    const help = yes
      ? q.why
      : no
        ? q.title.replaceAll("<br>", " ").replace(/[^?.!]$/, "$&.") + " " + q.hint
        : tip
          ? q.hint
          : q.tiles
            ? "Tap a tile to choose."
            : "Choose one answer.";
    return (
      '<div class="bar"><b>' + dateName + " · " + (step + 1) + ' of 5</b><div class="meter"><i style="width:' +
      (step + 1) * 20 + '%"></i></div></div>' +
      '<div class="jade">' + DATA.jade[yes ? "yay" : no ? "think" : tip ? "tip" : "ask"] + "</div>" +
      '<div aria-live="polite"><h2 tabindex="-1">' + title + "</h2><p>" + help + "</p></div>" +
      (yes ? "" : picture(q)) +
      '<div class="' + (q.tiles ? "tiles" : "words") + '">' +
      q.opts
        .map(
          (t, i) =>
            '<button type="button" data-pick="' + i + '" aria-pressed="' + (pick === i) + '" class="' +
            (pick === i ? "on " + result : "") + '"' + (yes ? " disabled" : "") +
            (q.tiles ? ' aria-label="' + DATA.names[t] + '">' + DATA.tiles[t] : ">" + t) + "</button>",
        )
        .join("") +
      "</div>" +
      '<div class="acts">' +
      (result ? "" : '<button type="button" class="quiet" data-do="tip">' + (tip ? "Hide hint" : "Ask Jade for a hint") + "</button>") +
      '<button type="button" class="button primary" data-do="' + (yes ? "next" : no ? "retry" : "check") + '"' +
      (pick < 0 ? " disabled" : "") + ">" +
      (yes ? (step === 4 ? "See my stars" : "Continue") : no ? "Try again" : "Check answer") +
      "</button></div>"
    );
  }

  function finish() {
    const count = marks.filter(Boolean).length;
    return (
      '<div class="jade big">' + DATA.jade.medal + "</div>" +
      "<p>" + dateName + (streak() > 1 ? " · " + streak() + "-day streak" : "") + "</p>" +
      '<h2 tabindex="-1">' + count + " of 5 on your own</h2>" +
      '<div class="stars" role="img" aria-label="' + count + ' of 5 stars">' +
      marks.map((ok) => '<span class="' + (ok ? "won" : "") + '">★</span>').join("") + "</div>" +
      "<p>" + (date === today ? "A new puzzle arrives tomorrow. " : "") +
      "The app has harder daily puzzles, step-by-step lessons and a practice table.</p>" +
      '<div class="acts"><button type="button" class="button primary" data-do="share">Challenge your table</button>' +
      store("Get Mahjwise for iPhone", "plain") +
      '<p id="shared" role="status"></p></div>'
    );
  }

  const intro =
    level && !done
      ? '<p class="note">Your friend shared the ' + ["", "Intermediate", "Advanced"][level] +
        ' puzzle, which is part of Pro in the <a href="' + STORE + '">iPhone app</a>. Here is the free Beginner puzzle for the same day.</p>'
      : key && !valid
        ? '<p class="note">That puzzle has closed, so here is today’s.</p>'
        : "";

  function render(focus) {
    root.innerHTML = intro + (done ? finish() : question());
    if (focus) root.querySelector("h2").focus({ preventScroll: true });
  }

  async function share() {
    const stars = marks.map((ok) => (ok ? "⭐" : "☆")).join("");
    const text =
      "Mahjwise Daily · Beginner · " + marks.filter(Boolean).length + "/5\n" + stars + "\n" + HOME + "?d=" + date + "-0";
    const status = root.querySelector("#shared");
    try {
      if (navigator.share) return await navigator.share({ text });
      await navigator.clipboard.writeText(text);
      status.textContent = "Copied. Paste it into your group chat.";
    } catch (e) {
      if (e.name === "AbortError") return;
      status.innerText = text;
    }
  }

  root.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.pick) {
      pick = +b.dataset.pick;
      result = "";
      render();
      root.querySelector('[data-pick="' + pick + '"]').focus({ preventScroll: true });
      return;
    }
    const act = b.dataset.do;
    if (act === "share") return void share();
    if (act === "tip") {
      tip = !tip;
      aided = true;
    } else if (act === "check") {
      result = pick === questions[step].answer ? "yes" : "no";
      if (result === "no") aided = true;
    } else if (act === "retry") {
      result = "";
      pick = -1;
    } else if (act === "next") {
      marks.push(!aided);
      step++;
      pick = -1;
      result = "";
      tip = aided = false;
      if (step === 5) {
        done = true;
        saved[date] = marks.map(Number).join("");
        save();
      }
    }
    render(true);
  });

  // The app opens these links itself when iOS hands them over. This is the backup.
  const open = document.getElementById("open");
  if (open && valid) {
    open.href = "mahjwise:///?daily=" + date + "-" + level;
    open.hidden = false;
  }
  render();
})();
