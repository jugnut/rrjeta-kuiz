// Ruajtja e progresit në localStorage. Çdo ndryshim krijon objekt të ri.
(function () {
  var KEY = "rk-kuiz-progress-v1";
  var SETTINGS_KEY = "rk-kuiz-settings-v1";
  var MASTERED_STREAK = 2;

  function read(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      console.warn("Nuk u lexua progresi:", err);
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn("Nuk u ruajt progresi:", err);
    }
  }

  var progress = read(KEY, {});

  function get(id) {
    return progress[id] || { seen: 0, right: 0, wrong: 0, streak: 0, lastWrong: false };
  }

  function record(id, isCorrect) {
    var prev = get(id);
    var next = {
      seen: prev.seen + 1,
      right: prev.right + (isCorrect ? 1 : 0),
      wrong: prev.wrong + (isCorrect ? 0 : 1),
      streak: isCorrect ? prev.streak + 1 : 0,
      lastWrong: !isCorrect
    };
    progress = Object.assign({}, progress, (function () { var o = {}; o[id] = next; return o; })());
    write(KEY, progress);
    return next;
  }

  function status(id) {
    var p = get(id);
    if (p.seen === 0) return "new";
    if (p.lastWrong) return "wrong";
    if (p.streak >= MASTERED_STREAK) return "mastered";
    return "learning";
  }

  function reset() {
    progress = {};
    write(KEY, progress);
  }

  function getSettings() {
    return Object.assign({ topics: [], count: 20, order: "mixed" }, read(SETTINGS_KEY, {}));
  }

  function saveSettings(next) {
    write(SETTINGS_KEY, next);
  }

  window.Store = {
    get: get,
    record: record,
    status: status,
    reset: reset,
    getSettings: getSettings,
    saveSettings: saveSettings
  };
})();
