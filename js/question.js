// Vizatimi dhe vlerësimi i një pyetjeje (single, multi, match, fill).
(function () {
  var el = DOM.el;
  var LETTERS = "abcdefgh";

  function answerList(q) {
    return Array.isArray(q.a) ? q.a : [q.a];
  }

  function typeHint(q) {
    if (q.type === "multi") return "Zgjidh " + numberWord(answerList(q).length);
    if (q.type === "match") return "Lidh çdo rresht";
    if (q.type === "fill") return "Plotëso";
    return "Një përgjigje";
  }

  function numberWord(n) {
    return ["zero", "një", "dy", "tre", "katër", "pesë"][n] || String(n);
  }

  function freqLabel(n) {
    return n === 1 ? "Doli në 1 kuiz" : "Doli në " + n + " kuize";
  }

  function header(q) {
    var srcList = el("ul", { class: "src-list", hidden: true },
      q.src.map(function (s) { return el("li", { text: SOURCES[s] || s }); }));
    var freqBtn = el("button", {
      class: "chip chip-freq" + (q.src.length >= 4 ? " hot" : ""),
      type: "button",
      "aria-expanded": "false",
      onclick: function () {
        srcList.hidden = !srcList.hidden;
        freqBtn.setAttribute("aria-expanded", String(!srcList.hidden));
      }
    }, freqLabel(q.src.length));

    return [
      el("div", { class: "q-meta" }, [
        el("span", { class: "chip", text: TOPICS[q.t] }),
        freqBtn,
        el("span", { class: "chip chip-plain", text: typeHint(q) })
      ]),
      srcList,
      q.ctx ? el("p", { class: "q-ctx", text: q.ctx }) : null,
      el("h2", { class: "q-text", text: q.q }),
      q.en ? el("p", { class: "q-en" }, [el("span", { class: "tag", text: "EN" }), q.en]) : null,
      q.img ? el("figure", { class: "q-fig" }, [
        el("img", { src: q.img, alt: "Figura e pyetjes", loading: "lazy" }),
        q.cap ? el("figcaption", { text: q.cap }) : null
      ]) : null,
      el("details", { class: "eli5" }, [
        el("summary", { text: "Çfarë po pyet? (ELI5)" }),
        el("p", { text: q.eli5 })
      ])
    ];
  }

  function buildChoices(q, shuffle) {
    var order = q.fixed || !shuffle ? DOM.range(q.o.length) : DOM.shuffled(DOM.range(q.o.length));
    var picked = [];
    var isMulti = q.type === "multi";
    var buttons = order.map(function (origIdx, pos) {
      var btn = el("button", {
        class: "opt",
        type: "button",
        role: isMulti ? "checkbox" : "radio",
        "aria-checked": "false",
        "data-idx": origIdx
      }, [el("span", { class: "opt-key", text: LETTERS[pos] }), el("span", { class: "opt-text", text: q.o[origIdx] })]);
      btn.addEventListener("click", function () { toggle(origIdx); });
      return btn;
    });

    function toggle(idx) {
      if (isMulti) {
        picked = picked.indexOf(idx) >= 0 ? picked.filter(function (x) { return x !== idx; }) : picked.concat([idx]);
      } else {
        picked = [idx];
      }
      buttons.forEach(function (b) {
        var on = picked.indexOf(Number(b.getAttribute("data-idx"))) >= 0;
        b.classList.toggle("on", on);
        b.setAttribute("aria-checked", String(on));
      });
    }

    function grade() {
      var correct = answerList(q);
      var isRight = picked.length === correct.length && picked.every(function (x) { return correct.indexOf(x) >= 0; });
      buttons.forEach(function (b) {
        var idx = Number(b.getAttribute("data-idx"));
        b.disabled = true;
        if (correct.indexOf(idx) >= 0) b.classList.add("ok");
        else if (picked.indexOf(idx) >= 0) b.classList.add("bad");
      });
      return isRight;
    }

    return {
      node: el("div", { class: "opts", role: isMulti ? "group" : "radiogroup" }, buttons),
      ready: function () { return picked.length > 0; },
      grade: grade,
      pickByPosition: function (pos) { if (order[pos] !== undefined) toggle(order[pos]); },
      correctText: function () {
        return answerList(q).map(function (i) { return q.o[i]; }).join(" · ");
      }
    };
  }

  function buildMatch(q, shuffle) {
    var items = shuffle ? DOM.shuffled(q.items) : q.items;
    var rows = items.map(function (item) {
      var select = el("select", { "aria-label": item.t },
        [el("option", { value: "", text: "Zgjidh…" })].concat(
          q.choices.map(function (c) { return el("option", { value: c, text: c }); })));
      var fix = el("span", { class: "fix", hidden: true, text: "→ " + item.a });
      return { item: item, select: select, fix: fix, node: el("div", { class: "match-row" }, [el("span", { class: "match-text", text: item.t }), select, fix]) };
    });
    return {
      node: el("div", { class: "match" }, rows.map(function (r) { return r.node; })),
      ready: function () { return rows.every(function (r) { return r.select.value !== ""; }); },
      grade: function () {
        return rows.reduce(function (all, r) {
          var ok = r.select.value === r.item.a;
          r.select.disabled = true;
          r.node.classList.add(ok ? "ok" : "bad");
          r.fix.hidden = ok;
          return all && ok;
        }, true);
      },
      pickByPosition: function () {},
      correctText: function () { return ""; }
    };
  }

  function buildFill(q) {
    var rows = q.blanks.map(function (b) {
      var input = el("input", { type: "text", inputmode: "numeric", autocomplete: "off", "aria-label": b.label });
      var fix = el("span", { class: "fix", hidden: true, text: "→ " + b.ans[0] });
      return { b: b, input: input, fix: fix, node: el("label", { class: "fill-row" }, [el("span", { class: "match-text", text: b.label }), input, fix]) };
    });
    function norm(s) { return String(s).trim().toLowerCase().replace(/\s+/g, ""); }
    return {
      node: el("div", { class: "match" }, rows.map(function (r) { return r.node; })),
      ready: function () { return rows.every(function (r) { return r.input.value.trim() !== ""; }); },
      grade: function () {
        return rows.reduce(function (all, r) {
          var ok = r.b.ans.map(norm).indexOf(norm(r.input.value)) >= 0;
          r.input.disabled = true;
          r.node.classList.add(ok ? "ok" : "bad");
          r.fix.hidden = ok;
          return all && ok;
        }, true);
      },
      pickByPosition: function () {},
      correctText: function () { return ""; }
    };
  }

  function feedback(q, isRight, correctText) {
    return el("div", { class: "feedback " + (isRight ? "good" : "miss") }, [
      el("p", { class: "verdict", text: isRight ? "Saktë" : "Gabim" }),
      !isRight && correctText ? el("p", { class: "answer" }, [el("strong", { text: "Përgjigja e saktë: " }), correctText]) : null,
      el("p", { class: "why" }, [el("strong", { text: "Pse: " }), q.why]),
      q.note ? el("p", { class: "note", text: q.note }) : null
    ]);
  }

  // Krijon kartën e pyetjes. onGraded thirret me (isRight) pasi kontrollohet.
  function render(q, opts) {
    var shuffle = !opts || opts.shuffle !== false;
    var body = q.type === "match" ? buildMatch(q, shuffle)
      : q.type === "fill" ? buildFill(q)
      : buildChoices(q, shuffle);
    var fbSlot = el("div", { class: "fb-slot" });
    var card = el("article", { class: "card q-card" }, header(q).concat([body.node, fbSlot]));
    var graded = false;

    return {
      node: card,
      ready: body.ready,
      isGraded: function () { return graded; },
      pickByPosition: body.pickByPosition,
      grade: function () {
        if (graded) return null;
        graded = true;
        var isRight = body.grade();
        fbSlot.appendChild(feedback(q, isRight, body.correctText()));
        return isRight;
      }
    };
  }

  window.QuestionView = { render: render, freqLabel: freqLabel, answerList: answerList };
})();
