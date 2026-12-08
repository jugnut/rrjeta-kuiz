// Ekranet: fillimi, kuizi, rezultati dhe shfletimi.
(function () {
  var el = DOM.el;
  var COUNTS = [10, 20, 40, 0];
  var ORDERS = [
    { id: "mixed", label: "E përzier" },
    { id: "freq", label: "Më të shpeshtat së pari" },
    { id: "weak", label: "Të dobëtat së pari" }
  ];
  var STATUS_LABEL = { new: "E pa provuar", wrong: "Gabim herën e fundit", learning: "Në mësim", mastered: "E zotëruar" };

  function segmented(options, current, onPick) {
    return el("div", { class: "seg", role: "radiogroup" }, options.map(function (o) {
      return el("button", {
        type: "button", role: "radio",
        class: o.id === current ? "on" : "",
        "aria-checked": String(o.id === current),
        onclick: function () { onPick(o.id); }
      }, o.label);
    }));
  }

  function stat(value, label, cls) {
    return el("div", { class: "stat " + (cls || "") }, [el("span", { class: "stat-num", text: String(value) }), el("span", { class: "stat-label", text: label })]);
  }

  // Konfirmim brenda faqes (confirm() bllokohet në disa shfletues/korniza).
  function resetButton(onReset) {
    var armed = false;
    var btn = el("button", { type: "button", class: "link" }, "Rivendos progresin");
    btn.addEventListener("click", function () {
      if (armed) { onReset(); return; }
      armed = true;
      btn.textContent = "Prek sërish për ta fshirë të gjithë progresin";
      setTimeout(function () { armed = false; btn.textContent = "Rivendos progresin"; }, 4000);
    });
    return btn;
  }

  function home(ctx) {
    var all = QUESTIONS;
    var counts = all.reduce(function (acc, q) {
      var s = Store.status(q.id);
      return Object.assign({}, acc, (function () { var o = {}; o[s] = (acc[s] || 0) + 1; return o; })());
    }, {});
    var s = ctx.settings;
    var topicKeys = Object.keys(TOPICS);
    var pool = ctx.pool();

    return el("div", { class: "screen" }, [
      el("header", { class: "top" }, [
        el("h1", { text: "Rrjeta Kompjuterike" }),
        el("p", { class: "sub", text: all.length + " pyetje nga 12 fletë kuizesh · shqip, me origjinalin anglisht ku ka" })
      ]),
      el("section", { class: "stats" }, [
        stat(counts.mastered || 0, "të zotëruara", "s-good"),
        stat(counts.wrong || 0, "për t'u përsëritur", "s-bad"),
        stat(counts.new || 0, "pa provuar", "")
      ]),
      el("section", { class: "card setup" }, [
        el("h3", { text: "Temat" }),
        el("div", { class: "chips" }, [
          el("button", { type: "button", class: "chip-btn" + (s.topics.length === 0 ? " on" : ""), onclick: function () { ctx.update({ topics: [] }); } }, "Të gjitha")
        ].concat(topicKeys.map(function (k) {
          var on = s.topics.indexOf(k) >= 0;
          return el("button", {
            type: "button", class: "chip-btn" + (on ? " on" : ""),
            onclick: function () {
              ctx.update({ topics: on ? s.topics.filter(function (t) { return t !== k; }) : s.topics.concat([k]) });
            }
          }, TOPICS[k]);
        }))),
        el("h3", { text: "Sa pyetje" }),
        segmented(COUNTS.map(function (c) { return { id: c, label: c === 0 ? "Të gjitha (" + pool.length + ")" : String(c) }; }), s.count, function (c) { ctx.update({ count: c }); }),
        el("h3", { text: "Radha" }),
        segmented(ORDERS, s.order, function (o) { ctx.update({ order: o }); }),
        el("div", { class: "actions" }, [
          el("button", { type: "button", class: "btn primary", onclick: ctx.start, disabled: pool.length === 0 }, "Fillo kuizin"),
          el("button", { type: "button", class: "btn", onclick: ctx.startMistakes, disabled: !(counts.wrong > 0) }, "Përsërit gabimet (" + (counts.wrong || 0) + ")")
        ])
      ]),
      el("button", { type: "button", class: "btn wide ghost", onclick: ctx.browse }, "Shfleto të gjitha pyetjet me përgjigje"),
      el("footer", { class: "foot" }, [
        el("p", { text: "Përgjigjet janë nga njohuritë e kursit Cisco dhe kontrolluar me çelësat e shkruar me dorë ku kishte. Shiko shënimet te pyetjet e dyshimta." }),
        resetButton(ctx.resetProgress)
      ])
    ]);
  }

  function quiz(ctx) {
    var session = ctx.session;
    var q = session.current;
    var total = session.queue.length;
    var pos = session.index + 1;
    var view = QuestionView.render(q);
    var primary = el("button", { type: "button", class: "btn primary", disabled: true }, "Kontrollo");
    var skip = el("button", { type: "button", class: "btn ghost" }, "Kalo");

    function refresh() {
      if (view.isGraded()) return;
      primary.disabled = !view.ready();
    }
    view.node.addEventListener("click", refresh);
    view.node.addEventListener("input", refresh);
    view.node.addEventListener("change", refresh);

    function act() {
      if (!view.isGraded()) {
        if (!view.ready()) return;
        ctx.answer(view.grade());
        primary.textContent = pos === total ? "Shiko rezultatin" : "Vazhdo";
        primary.disabled = false;
        skip.hidden = true;
        primary.focus();
        return;
      }
      ctx.next();
    }
    primary.addEventListener("click", act);
    skip.addEventListener("click", ctx.skip);

    ctx.bindKeys({
      enter: act,
      digit: function (n) { if (!view.isGraded()) { view.pickByPosition(n); refresh(); } }
    });

    return el("div", { class: "screen" }, [
      el("div", { class: "bar" }, [
        el("button", { type: "button", class: "link", onclick: ctx.exit }, "‹ Dil"),
        el("span", { class: "count", text: pos + " / " + total })
      ]),
      el("div", { class: "progress" }, el("span", { style: "width:" + Math.round((session.index / total) * 100) + "%" })),
      view.node,
      el("div", { class: "dock" }, [skip, primary])
    ]);
  }

  function results(ctx) {
    var res = ctx.session.results;
    var right = res.filter(function (r) { return r.right; }).length;
    var wrongIds = res.filter(function (r) { return !r.right; }).map(function (r) { return r.id; });
    var pct = res.length ? Math.round((right / res.length) * 100) : 0;
    var byId = ctx.byId;

    return el("div", { class: "screen" }, [
      el("header", { class: "top" }, [el("h1", { text: right + " / " + res.length }), el("p", { class: "sub", text: pct + "% saktë" })]),
      wrongIds.length ? el("section", { class: "card" }, [
        el("h3", { text: "Gabimet e këtij raundi" }),
        el("ol", { class: "wrong-list" }, wrongIds.map(function (id) { return el("li", { text: byId[id].q }); }))
      ]) : el("p", { class: "card center", text: "Asnjë gabim. Shumë mirë." }),
      el("div", { class: "actions" }, [
        wrongIds.length ? el("button", { type: "button", class: "btn primary", onclick: function () { ctx.startIds(wrongIds); } }, "Ribëji gabimet") : null,
        el("button", { type: "button", class: "btn", onclick: ctx.goHome }, "Kthehu në fillim")
      ])
    ]);
  }

  function answerBlock(q) {
    if (q.type === "match") {
      return el("ul", { class: "ans-list" }, q.items.map(function (i) { return el("li", {}, [i.t + " → ", el("strong", { text: i.a })]); }));
    }
    if (q.type === "fill") {
      return el("ul", { class: "ans-list" }, q.blanks.map(function (b) { return el("li", {}, [b.label + ": ", el("strong", { text: b.ans[0] })]); }));
    }
    var correct = QuestionView.answerList(q);
    return el("ul", { class: "ans-list" }, q.o.map(function (o, i) {
      var ok = correct.indexOf(i) >= 0;
      return el("li", { class: ok ? "is-ok" : "is-off" }, ok ? el("strong", { text: o }) : o);
    }));
  }

  function browseItem(q) {
    var st = Store.status(q.id);
    return el("details", { class: "card b-item" }, [
      el("summary", {}, [
        el("span", { class: "dot " + st, title: STATUS_LABEL[st] }),
        el("span", { class: "b-q", text: q.q }),
        el("span", { class: "chip chip-freq" + (q.src.length >= 4 ? " hot" : ""), text: "×" + q.src.length })
      ]),
      el("div", { class: "b-body" }, [
        q.ctx ? el("p", { class: "q-ctx", text: q.ctx }) : null,
        q.en ? el("p", { class: "q-en" }, [el("span", { class: "tag", text: "EN" }), q.en]) : null,
        q.img ? el("img", { class: "b-img", src: q.img, alt: "Figura", loading: "lazy" }) : null,
        answerBlock(q),
        el("p", { class: "eli5-inline" }, [el("strong", { text: "ELI5: " }), q.eli5]),
        el("p", {}, [el("strong", { text: "Pse: " }), q.why]),
        q.note ? el("p", { class: "note", text: q.note }) : null,
        el("p", { class: "muted small", text: TOPICS[q.t] + " · " + q.src.map(function (s) { return SOURCES[s]; }).join(", ") })
      ])
    ]);
  }

  function browse(ctx) {
    var state = { text: "", sort: "freq", topic: "" };
    var list = el("div", { class: "b-list" });
    var countLine = el("p", { class: "muted small" });

    function draw() {
      var needle = state.text.trim().toLowerCase();
      var items = QUESTIONS.filter(function (q) {
        if (state.topic && q.t !== state.topic) return false;
        if (!needle) return true;
        return (q.q + " " + (q.en || "") + " " + (q.o || []).join(" ")).toLowerCase().indexOf(needle) >= 0;
      });
      var sorted = state.sort === "freq"
        ? items.slice().sort(function (a, b) { return b.src.length - a.src.length; })
        : items;
      list.replaceChildren.apply(list, sorted.map(browseItem));
      countLine.textContent = sorted.length + " pyetje";
    }

    var search = el("input", { type: "search", placeholder: "Kërko…", "aria-label": "Kërko pyetje", oninput: function (e) { state.text = e.target.value; draw(); } });
    var topicSel = el("select", { "aria-label": "Tema", onchange: function (e) { state.topic = e.target.value; draw(); } },
      [el("option", { value: "", text: "Të gjitha temat" })].concat(Object.keys(TOPICS).map(function (k) { return el("option", { value: k, text: TOPICS[k] }); })));
    var sortSel = el("select", { "aria-label": "Renditja", onchange: function (e) { state.sort = e.target.value; draw(); } }, [
      el("option", { value: "freq", text: "Më të shpeshtat së pari" }),
      el("option", { value: "topic", text: "Sipas temës" })
    ]);
    draw();

    return el("div", { class: "screen" }, [
      el("div", { class: "bar" }, [el("button", { type: "button", class: "link", onclick: ctx.goHome }, "‹ Kthehu"), el("span", { class: "count", text: "Të gjitha pyetjet" })]),
      el("div", { class: "filters" }, [search, topicSel, sortSel]),
      countLine,
      list
    ]);
  }

  window.Screens = { home: home, quiz: quiz, results: results, browse: browse };
})();
