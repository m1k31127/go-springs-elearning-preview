/* G&O Springs — SCORM 1.2 API wrapper with standalone localStorage fallback */
(function (global) {
  "use strict";

  var API = null;
  var initialized = false;
  var finished = false;
  var startTime = Date.now();
  var STORAGE_KEY = "GO_MGMT02_ACCOUNTABILITY_SCORM12_FALLBACK";
  var fallbackStore = {};

  function safe(fn, def) {
    try { return fn(); } catch (e) { return def; }
  }

  function findAPI(win) {
    var attempts = 0;
    while (win && attempts <= 10) {
      if (win.API) return win.API;
      if (win.parent && win.parent !== win) {
        win = win.parent;
        attempts += 1;
      } else {
        break;
      }
    }
    return null;
  }

  function locateAPI() {
    var found = safe(function () { return findAPI(window); }, null);
    if (!found) found = safe(function () { return window.parent ? findAPI(window.parent) : null; }, null);
    if (!found) found = safe(function () { return window.top && window.top !== window ? findAPI(window.top) : null; }, null);
    if (!found) found = safe(function () { return window.opener ? findAPI(window.opener) : null; }, null);
    return found;
  }

  function loadFallback() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      fallbackStore = raw ? JSON.parse(raw) : {};
    } catch (e) {
      fallbackStore = {};
    }
  }

  function saveFallback() {
    try { global.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallbackStore)); } catch (e) {}
  }

  function pad(n, w) {
    var s = String(Math.floor(Math.abs(n)));
    while (s.length < w) s = "0" + s;
    return s;
  }

  function formatSessionTime() {
    var ms = Math.max(0, Date.now() - startTime);
    var total = Math.floor(ms / 1000);
    var h = Math.floor(total / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;
    return pad(h, 2) + ":" + pad(m, 2) + ":" + pad(s, 2);
  }

  var scorm = {
    isConnected: function () { return !!API; },
    isStandalone: function () { return !API; },

    initialize: function () {
      if (initialized) return "true";
      startTime = Date.now();
      API = locateAPI();
      if (API) {
        var ok = API.LMSInitialize("");
        initialized = (ok === "true" || ok === true);
        if (initialized) {
          this.setValue("cmi.core.score.min", "0");
          this.setValue("cmi.core.score.max", "100");
          var status = this.getValue("cmi.core.lesson_status");
          if (!status || status === "not attempted" || status === "unknown") {
            this.setValue("cmi.core.lesson_status", "incomplete");
          }
          this.commit();
        }
        return initialized ? "true" : "false";
      }
      loadFallback();
      initialized = true;
      if (!fallbackStore["cmi.core.lesson_status"] || fallbackStore["cmi.core.lesson_status"] === "not attempted") {
        fallbackStore["cmi.core.lesson_status"] = "incomplete";
      }
      fallbackStore["cmi.core.score.min"] = "0";
      fallbackStore["cmi.core.score.max"] = "100";
      saveFallback();
      return "true";
    },

    getValue: function (name) {
      if (API && initialized && !finished) {
        var v = API.LMSGetValue(name);
        return v == null ? "" : String(v);
      }
      if (fallbackStore[name] == null) return "";
      return String(fallbackStore[name]);
    },

    setValue: function (name, value) {
      value = value == null ? "" : String(value);
      if (API && initialized && !finished) {
        var ok = API.LMSSetValue(name, value);
        return (ok === "true" || ok === true) ? "true" : "false";
      }
      fallbackStore[name] = value;
      saveFallback();
      return "true";
    },

    commit: function () {
      this.setValue("cmi.core.session_time", formatSessionTime());
      if (API && initialized && !finished) {
        var ok = API.LMSCommit("");
        return (ok === "true" || ok === true) ? "true" : "false";
      }
      saveFallback();
      return "true";
    },

    finish: function () {
      if (finished) return "true";
      this.setValue("cmi.core.session_time", formatSessionTime());
      if (API && initialized) {
        this.commit();
        var ok = API.LMSFinish("");
        finished = true;
        return (ok === "true" || ok === true) ? "true" : "false";
      }
      saveFallback();
      finished = true;
      return "true";
    },

    getLastError: function () {
      if (API) return String(API.LMSGetLastError());
      return "0";
    },

    sessionTime: formatSessionTime
  };

  global.GOScorm = scorm;
})(window);
