// Gjendja e aplikacionit dhe kalimi midis ekraneve.
(function () {
  var root = document.getElementById("app");
  var byId = QUESTIONS.reduce(function (acc, q) {
    if (acc[q.id]) console.error("ID e përsëritur:", q.id);
    return Object.assign({}, acc, (function () { var o = {}; o[q.id] = q; return o; })());
  }, {});

  var state = { screen: "home", settings: Store.getSettings(), session: null };
  var keyHandlers = null;

  function setState(patch) {
    state = Object.assign({}, state, patch);
    keyHandlers = null;
    draw();
  }

  function pool() {
    var topics = state.settings.topics;
    return QUESTIONS.filter(function (q) { return topics.length === 0 || topics.indexOf(q.t) >= 0; });
  }

  var STATUS_RANK = { wrong: 0, new: 1, learning: 2, mastered: 3 };

  function orderPool(list, order) {
    var mixed = DOM.shuffled(list);
    if (order === "freq") return mixed.slice().sort(function (a, b) { return b.src.length - a.src.length; });
    if (order === "weak") return mixed.slice().sort(function (a, b) { return STATUS_RANK[Store.status(a.id)] - STATUS_RANK[Store.status(b.id)]; });
    return mixed;
  }

  function startIds(ids) {
    if (!ids.length) return;
    setState({
      screen: "quiz",
      session: { queue: ids, index: 0, current: byId[ids[0]], results: [] }
    });
    window.scrollTo(0, 0);
  }

  function start() {
    var s = state.settings;
    var ordered = orderPool(pool(), s.order);
    var picked = s.count > 0 ? ordered.slice(0, s.count) : ordered;
    startIds(picked.map(function (q) { return q.id; }));
  }

  function startMistakes() {
    var ids = DOM.shuffled(QUESTIONS.filter(function (q) { return Store.status(q.id) === "wrong"; })).map(function (q) { return q.id; });
    startIds(ids);
  }

  function advance(result) {
    var sess = state.session;
    var results = result ? sess.results.concat([result]) : sess.results;
    var nextIndex = sess.index + 1;
    if (nextIndex >= sess.queue.length) {
      setState({ screen: "results", session: Object.assign({}, sess, { results: results }) });
    } else {
      setState({ session: Object.assign({}, sess, { index: nextIndex, current: byId[sess.queue[nextIndex]], results: results }) });
    }
    window.scrollTo(0, 0);
  }

  var pendingResult = null;

  var ctx = {
    pool: pool,
    byId: byId,
    update: function (patch) {
      var next = Object.assign({}, state.settings, patch);
      Store.saveSettings(next);
      setState({ settings: next });
    },
    start: start,
    startMistakes: startMistakes,
    startIds: startIds,
    browse: function () { setState({ screen: "browse" }); window.scrollTo(0, 0); },
    goHome: function () { setState({ screen: "home", session: null }); window.scrollTo(0, 0); },
    exit: function () {
      var done = state.session ? state.session.results.length : 0;
      if (done > 0) setState({ screen: "results" });
      else setState({ screen: "home", session: null });
    },
    answer: function (isRight) {
      var id = state.session.current.id;
      Store.record(id, isRight);
      pendingResult = { id: id, right: isRight };
    },
    next: function () {
      var r = pendingResult;
      pendingResult = null;
      advance(r);
    },
    skip: function () { pendingResult = null; advance(null); },
    resetProgress: function () {
      Store.reset();
      draw();
    },
    bindKeys: function (handlers) { keyHandlers = handlers; }
  };

  function draw() {
    var view = Screens[state.screen] || Screens.home;
    root.replaceChildren(view(Object.assign({}, ctx, { settings: state.settings, session: state.session })));
  }

  document.addEventListener("keydown", function (e) {
    if (!keyHandlers || e.metaKey || e.ctrlKey || e.altKey) return;
    var tag = (e.target && e.target.tagName) || "";
    if (tag === "SELECT" || tag === "TEXTAREA") return;
    if (e.key === "Enter") {
      // Butonat e zakonshëm e kapin vetë Enter-in; opsionet jo (përndryshe do zgjidheshin sërish).
      if (tag === "BUTTON" && !e.target.classList.contains("opt")) return;
      e.preventDefault();
      keyHandlers.enter();
      return;
    }
    if (tag === "INPUT") return;
    var n = "123456".indexOf(e.key);
    if (n >= 0) keyHandlers.digit(n);
    var l = "abcdef".indexOf(e.key.toLowerCase());
    if (l >= 0) keyHandlers.digit(l);
  });

  draw();
})();
