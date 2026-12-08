// Stránka rozboru: kniha.html?id=revizor načte knihy/revizor.json
(function(){
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const has = v => v != null && v !== "" && v !== "—" && !(Array.isArray(v) && !v.length);
  const sec = (title, body) => body ? `<div class="sec"><h2>${esc(title)}</h2>${body}</div>` : "";
  const card = text => has(text) ? `<div class="card"><p>${esc(text)}</p></div>` : "";
  const list = arr => has(arr) ? `<div class="card"><ul class="plain">${arr.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : "";
  const qa = (q, a) => `<details class="qa"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`;

  const id = new URLSearchParams(location.search).get("id") || "";
  if (!/^[a-z0-9-]+$/.test(id)) { fail("Tahle kniha tu není."); return; }

  fetch("knihy/" + id + ".json")
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(render)
    .catch(err => { console.error(err); fail("Rozbor se nepodařilo načíst. Zkus obnovit stránku."); });

  function fail(msg){
    $("title").textContent = "Jejda";
    $("tabs").hidden = true;
    $("prehled").innerHTML = card(msg);
  }

  function render(k){
    const z = k.zakladni || {}, a = k.analyza || {}, c = k.kontext || {};
    document.title = k.nazev + " – rozbor";
    $("title").textContent = k.nazev;
    $("meta").textContent = [k.autor, k.rok_vydani, k.zeme].filter(has).join(" · ");

    /* ---------- PŘEHLED ---------- */
    const facts = [
      ["Literární druh", z.literarni_druh], ["Žánr", z.literarni_zanr], ["Forma", z.literarni_forma],
      ["Směr", z.smer], ["Období", k.obdobi],
      ["Místo", a.casoprostor && a.casoprostor.misto], ["Čas", a.casoprostor && a.casoprostor.cas]
    ].filter(f => has(f[1]));
    const recap = has(k.rychle_opakovani) ? `<div class="card recap"><ul>${k.rychle_opakovani.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : "";
    $("prehled").innerHTML =
      sec("Rychlé opakování", recap) +
      sec("Základní údaje", `<div class="facts">${facts.map(([l, v]) => `<div class="fact"><span>${esc(l)}</span><b>${esc(v)}</b></div>`).join("")}</div>`) +
      sec("Téma", card(a.tema)) +
      sec("Motivy", has(a.motivy) ? `<div class="chips">${a.motivy.map(m => `<span>${esc(m)}</span>`).join("")}</div>` : "") +
      sec("Smysl díla", card(k.smysl_dila)) +
      sec("Motto", card(z.motto)) +
      sec("Autor", list(c.autor)) +
      sec("Další díla autora", has(c.dalsi_dila) ? `<div class="chips">${c.dalsi_dila.map(m => `<span>${esc(m)}</span>`).join("")}</div>` : "") +
      sec("Doba a kontext", list(c.doba)) +
      sec("Literární směr", card(c.smer)) +
      sec("Podobná díla", has(c.podobna_dila) ? `<div class="grid2">${c.podobna_dila.map(d => `<div class="dev"><b>${esc(d.dilo)}</b><p>${esc(d.autor)}</p></div>`).join("")}</div>` : "");

    /* ---------- ROZBOR ---------- */
    const komp = a.kompozice || {}, jaz = a.jazyk || {}, interp = k.interpretace || {};
    const stavba = komp.struktura_dramatu || komp.struktura; // drama, or the same phases for prose
    const steps = has(stavba) ? `<div class="card"><ol class="steps">${stavba.map(s =>
      `<li><b>${esc(s.faze)}</b><em>${esc(s.kde)}</em><p>${esc(s.co)}</p></li>`).join("")}</ol></div>` : "";
    $("rozbor").innerHTML =
      sec("Kompozice", card(komp.popis)) +
      sec(komp.struktura_dramatu ? "Stavba dramatu" : "Stavba děje", steps) +
      sec("Vypravěč", card(a.vypravec)) +
      sec("Typy promluv", list(a.typy_promluv)) +
      sec("Jazyk", card(jaz.popis)) +
      sec("Jazykové a umělecké prostředky", has(jaz.prostredky) ? `<div class="grid2">${jaz.prostredky.map(p =>
        `<div class="dev"><b>${esc(p.nazev)}</b><p>${esc(p.priklad)}</p></div>`).join("")}</div>` : "") +
      sec("Výklad – " + (interp.nazev || "interpretace"), card(interp.vyklad) +
        (has(interp.body) ? `<div class="grid2" style="margin-top:10px">${interp.body.map(b => `<div class="dev"><b>${esc(b.tema)}</b><p>${esc(b.text)}</p></div>`).join("")}</div>` : ""));

    /* ---------- DĚJ ---------- */
    const acts = (k.dej || []).map((d, i) => `<details class="act"${i === 0 ? " open" : ""}>
        <summary><span>${esc(d.cast)}${has(d.souhrn) ? `<small>${esc(d.souhrn)}</small>` : ""}</span></summary>
        <ol>${(d.shrnuti || []).map(s => `<li>${esc(s)}</li>`).join("")}</ol>
        ${has(d.klic) ? `<p class="why"><b>Proč je to důležité</b>${esc(d.klic)}</p>` : ""}
      </details>`).join("");
    // orientation before the plot: where, when, who, and what's going on
    const uvod = k.dej_uvod || {};
    const uvodHtml = sec("Než začneš: o co jde",
      (has(uvod.text) ? `<div class="card recap"><p>${esc(uvod.text)}</p></div>` : "") +
      (has(uvod.udaje) ? `<div class="facts">${uvod.udaje.map(f => `<div class="fact"><span>${esc(f.k)}</span><b>${esc(f.v)}</b></div>`).join("")}</div>` : ""));
    $("dej").innerHTML = uvodHtml + `<div class="tools">${has(k.dej_deleni) ? `<p class="note">${esc(k.dej_deleni)}</p>` : ""}<button class="btn small" type="button" id="acts-all">Rozbalit vše</button></div>` + `<div class="sec">${acts}</div>`;
    $("acts-all").onclick = () => {
      const all = [...document.querySelectorAll("#dej .act")], open = all.some(d => !d.open);
      all.forEach(d => d.open = open);
      $("acts-all").textContent = open ? "Sbalit vše" : "Rozbalit vše";
    };

    /* ---------- POSTAVY ---------- */
    const person = p => `<div class="person${p.role === "hlavni" ? " main" : ""}">
        <span class="role">${p.role === "hlavni" ? "Hlavní postava" : "Vedlejší postava"}</span>
        <h3>${esc(p.jmeno)}</h3>
        ${has(p.popis) ? `<p>${esc(p.popis)}</p>` : ""}
        ${has(p.povaha) ? `<p><span>Povaha</span>${esc(p.povaha)}</p>` : ""}
        ${has(p.vyvoj) ? `<p><span>Vývoj</span>${esc(p.vyvoj)}</p>` : ""}
      </div>`;
    const ps = k.postavy || [];
    $("postavy").innerHTML =
      sec("Hlavní postavy", `<div class="people">${ps.filter(p => p.role === "hlavni").map(person).join("")}</div>`) +
      sec("Vedlejší postavy", `<div class="people">${ps.filter(p => p.role !== "hlavni").map(person).join("")}</div>`) +
      sec("Vztahy", has(k.vztahy) ? `<div class="rels">${k.vztahy.map(v => `<div class="rel"><b>${esc(v.od)}</b><i>→</i><b>${esc(v.k)}</b><span>${esc(v.vztah)}</span></div>`).join("")}</div>` : "");

    /* ---------- K ÚSTNÍ ---------- */
    const ex = (k.ukazky || []).map(u => `<div class="card ex">
        <h3>${esc(u.nazev)}</h3>
        ${has(u.kde) ? `<p class="where">${esc(u.kde)}</p>` : ""}
        ${has(u.text) ? `<p>${esc(u.text)}</p>` : ""}
        ${(u.otazky || []).map(o => qa(o.q, o.a)).join("")}
      </div>`).join("");
    $("ustni").innerHTML =
      `<div class="tools"><button class="btn small" type="button" id="qa-all">Ukázat všechny odpovědi</button></div>` +
      sec("Maturitní otázky", has(k.maturitni_otazky) ? `<div class="sec">${k.maturitni_otazky.map(o => qa(o.q, o.a)).join("")}</div>` : "") +
      sec("Ukázky – otázky k textu", ex ? `<div class="sec">${ex}</div>` : "");
    $("qa-all").onclick = () => {
      const all = [...document.querySelectorAll("#ustni .qa")], open = all.some(d => !d.open);
      all.forEach(d => d.open = open);
      $("qa-all").textContent = open ? "Skrýt všechny odpovědi" : "Ukázat všechny odpovědi";
    };

    /* ---------- KVÍZ ---------- */
    const QUIZ = k.kviz || [];
    if (!QUIZ.length) document.querySelector('[data-tab="kviz"]').hidden = true;
    else setupQuiz(QUIZ);
  }

  function setupQuiz(QUIZ){
    const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    let order = [], idx = 0, answers = [];
    function start(list){
      // each question gets its options in a random order
      order = shuffle(list).map(q => {
        const opts = shuffle(q.moznosti.map((t, i) => ({ t, right: i === q.spravne })));
        return { q, opts };
      });
      idx = 0; answers = order.map(() => null);
      $("q-done").hidden = true; $("q-card").hidden = false;
      render();
    }
    function render(){
      const it = order[idx], st = answers[idx];
      $("q-total").textContent = order.length; $("q-pos").textContent = idx + 1;
      const ok = answers.filter(a => a && a.right).length, bad = answers.filter(a => a && !a.right).length;
      $("q-ok").textContent = ok; $("q-bad").textContent = bad;
      $("q-bar").style.width = (answers.filter(Boolean).length / order.length * 100) + "%";
      $("q-prompt").textContent = it.q.otazka;
      const box = $("q-opts"); box.innerHTML = "";
      it.opts.forEach((o, i) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "opt";
        b.innerHTML = `<i>${"ABCD"[i] || i + 1}</i><span></span>`; b.querySelector("span").textContent = o.t;
        if (st){ b.disabled = true; if (o.right) b.classList.add("right"); else if (st.pick === i) b.classList.add("wrong"); }
        b.onclick = () => { if (answers[idx]) return; answers[idx] = { pick: i, right: o.right }; render(); };
        box.appendChild(b);
      });
      $("q-prev").disabled = idx === 0;
      $("q-next").textContent = idx === order.length - 1 ? "Vyhodnotit →" : "Další →";
      $("q-next").classList.toggle("primary", !!st);
    }
    function next(){ if (idx < order.length - 1){ idx++; render(); } else finish(); }
    function finish(){
      const ok = answers.filter(a => a && a.right).length;
      const wrong = order.filter((it, i) => !answers[i] || !answers[i].right).map(it => it.q);
      $("q-card").hidden = true; $("q-done").hidden = false;
      $("q-score").textContent = ok + " / " + order.length;
      $("q-text").textContent = wrong.length ? "Projeď si chybné otázky ještě jednou." : "Všechno správně, tuhle knihu umíš!";
      $("q-wrong").hidden = !wrong.length;
      $("q-wrong").onclick = () => start(wrong);
    }
    $("q-prev").onclick = () => { if (idx > 0){ idx--; render(); } };
    $("q-next").onclick = next;
    $("q-again").onclick = () => start(QUIZ);
    $("q-restart").onclick = () => start(QUIZ);
    document.addEventListener("keydown", e => {
      if ($("kviz").hidden || $("q-card").hidden) return;
      const n = "1234".indexOf(e.key), abcd = "abcd".indexOf(e.key.toLowerCase());
      const pick = n >= 0 ? n : abcd;
      if (pick >= 0 && !answers[idx]){ const b = $("q-opts").children[pick]; if (b) b.click(); }
      else if (e.key === "Enter" || e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") $("q-prev").click();
    });
    start(QUIZ);
  }

  /* ---------- TABS ---------- */
  document.querySelectorAll("#tabs .tab").forEach(t => t.addEventListener("click", () => {
    document.querySelectorAll("#tabs .tab").forEach(x => x.setAttribute("aria-selected", x === t));
    document.querySelectorAll("main > .panel").forEach(p => p.hidden = p.id !== t.dataset.tab);
    t.scrollIntoView({ block: "nearest", inline: "nearest" });
    window.scrollTo({ top: Math.min(window.scrollY, document.querySelector("header").offsetHeight) });
  }));
})();
