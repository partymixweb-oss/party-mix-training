/* Party Mix Training - app logic (no build step, plain JavaScript) */
(function () {
  "use strict";
  var C = window.PM_CONTENT, CFG = window.PM_CONFIG || {};
  var app = document.getElementById("app");
  var DEMO = !CFG.API_URL;

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function strip(h) { return String(h).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim(); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nowIso() { return new Date().toISOString(); }
  function keyOf(name) { return String(name).trim().toLowerCase().replace(/\s+/g, " "); }
  function modById(id) { for (var i = 0; i < C.modules.length; i++) if (C.modules[i].id === id) return C.modules[i]; return null; }
  function lsGet(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function fmtDate(iso) { if (!iso) return "-"; var d = new Date(iso); return isNaN(d) ? "-" : d.toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" }); }
  function fmtDateTime(iso) { if (!iso) return "-"; var d = new Date(iso); return isNaN(d) ? "-" : d.toLocaleString("en-AU", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }); }

  /* ---------- state ---------- */
  var session = lsGet("pm_session");       // {name, pin}
  var progress = null;
  var quizState = null, storyState = null, sceneState = null, sceneTimer = null, postRender = null, actx = null;
  var soundOn = (function () { try { return localStorage.getItem("pm_sound") !== "0"; } catch (e) { return true; } })();
  var reducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var syncTimer = null, pendingAttempts = [], syncStatus = "saved";

  function blankProgress() { return { v: 1, read: {}, quiz: {}, viewed: {}, started: nowIso(), updated: nowIso(), completedAt: null }; }

  /* ---------- progress maths ---------- */
  function modFracP(m, p) {
    var read = ((p.read || {})[m.id] || []).length, total = m.lessons.length || 1, q = (p.quiz || {})[m.id];
    return 0.5 * Math.min(1, read / total) + (q && q.passed ? 0.5 : 0);
  }
  function modDoneP(m, p) { var q = (p.quiz || {})[m.id]; return ((p.read || {})[m.id] || []).length >= m.lessons.length && !!(q && q.passed); }
  function modFrac(m) { return modFracP(m, progress); }
  function modDone(m) { return modDoneP(m, progress); }
  function todayStr() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function fmtDue(due) { var p = String(due).split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]); return isNaN(d) ? due : d.toLocaleDateString("en-AU", { weekday: "short", day: "numeric", month: "short" }); }
  var assignments = [], asgLoaded = false;

  /* ---------- levels ---------- */
  var myLevel = "retail";
  function levels() { return C.levels || []; }
  function levelById(id) { return levels().filter(function (l) { return l.id === id; })[0] || null; }
  function levelIdx(id) { var a = levels(); for (var i = 0; i < a.length; i++) if (a[i].id === id) return i; return -1; }
  function levelOf(m) {
    if (m.level && levelIdx(m.level) >= 0) return m.level;
    var a = levels(); for (var i = 0; i < a.length; i++) if ((a[i].ids || []).indexOf(m.id) >= 0) return a[i].id;
    return levelIdx("retail") >= 0 ? "retail" : (a[0] ? a[0].id : "retail");
  }
  function levelMods(lid) {
    var lv = levelById(lid), ids = (lv && lv.ids) || [];
    var arr = C.modules.filter(function (m) { return levelOf(m) === lid; });
    return arr.map(function (m, i) { var x = ids.indexOf(m.id); return { m: m, k: (x < 0 ? 1000 : x) * 1000 + i }; }).sort(function (a, b) { return a.k - b.k; }).map(function (o) { return o.m; });
  }
  function levelDoneP(lid, p) { var ms = levelMods(lid); return ms.length > 0 && ms.every(function (m) { return modDoneP(m, p); }); }
  function nextLevelId(lid) { var i = levelIdx(lid), a = levels(); return i >= 0 && i < a.length - 1 ? a[i + 1].id : null; }
  function canOpen(m, lvl, asg) {
    if (levelIdx(levelOf(m)) <= levelIdx(lvl)) return true;
    return (asg || []).some(function (a) { return a.id === m.id; });
  }
  function requiredMods(lvl, asg) {
    var seen = {}, out = levelMods(lvl);
    out.forEach(function (m) { seen[m.id] = 1; });
    (asg || []).forEach(function (a) { var m = modById(a.id); if (m && !seen[m.id]) { seen[m.id] = 1; out.push(m); } });
    return out;
  }
  function levelName(id) { var l = levelById(id); return l ? l.name : id; }
  function assignedMods(asg) {
    if (!asg || !asg.length) return null;
    var ids = {}; asg.forEach(function (a) { ids[a.id] = 1; });
    var out = C.modules.filter(function (m) { return ids[m.id]; });
    return out.length ? out : null;
  }

  function statsFor(p, asg, lvl) {
    p = p || {}; lvl = lvl || myLevel;
    var mods = requiredMods(lvl, asg), n = mods.length || 1, done = 0, sum = 0, qs = [], overdue = 0, today = todayStr(), dueMap = {};
    (asg || []).forEach(function (a) { dueMap[a.id] = a.due; });
    mods.forEach(function (m) {
      sum += modFracP(m, p);
      if (modDoneP(m, p)) done++; else if (dueMap[m.id] && dueMap[m.id] < today) overdue++;
      var q = (p.quiz || {})[m.id]; if (q && q.total) qs.push(q.best / q.total);
    });
    return {
      percent: Math.round(100 * sum / n), modulesDone: done, modulesTotal: mods.length, overdue: overdue,
      avgQuiz: qs.length ? Math.round(100 * qs.reduce(function (x, y) { return x + y; }, 0) / qs.length) : 0,
      level: lvl, levelDone: levelDoneP(lvl, p)
    };
  }
  function summary() { return statsFor(progress, assignments, myLevel); }

  /* ---------- API (Google Apps Script, or demo mode in the browser) ---------- */
  function demoApi(action, p) {
    var users = lsGet("pm_demo_users") || {}, k = keyOf(p.name || "");
    function done(o) { lsSet("pm_demo_users", users); return Promise.resolve(o); }
    if (action === "register") {
      if (users[k]) return Promise.resolve({ ok: false, error: "That name is already registered. Log in instead, or use your full name." });
      users[k] = { name: p.name.trim(), pin: p.pin, progress: null, summary: null, updated: nowIso(), level: "onboarding" };
      return done({ ok: true, name: users[k].name, progress: null, assignments: [], level: "onboarding" });
    }
    if (action === "login") {
      if (!users[k] || users[k].pin !== p.pin) return Promise.resolve({ ok: false, error: "Name or PIN not right. Check your spelling or ask your manager to reset your PIN." });
      return Promise.resolve({ ok: true, name: users[k].name, progress: users[k].progress, assignments: users[k].assign || [], level: users[k].level || "retail" });
    }
    if (action === "save") {
      if (!users[k] || users[k].pin !== p.pin) return Promise.resolve({ ok: false, error: "auth" });
      users[k].progress = p.progress; users[k].summary = p.summary; users[k].updated = nowIso();
      users[k].attempts = (users[k].attempts || []).concat((p.attempts || []).map(function (x) { return { at: x.at, name: users[k].name, module: x.title || x.module, score: x.score, total: x.total, passed: !!x.passed }; }));
      return done({ ok: true });
    }
    if (action === "dashboard") {
      if (p.managerPin !== "demo") return Promise.resolve({ ok: false, error: "Wrong manager PIN (demo mode PIN is: demo)" });
      return Promise.resolve({ ok: true, users: Object.keys(users).map(function (x) { var u = users[x]; return { name: u.name, summary: u.summary || {}, progress: u.progress, updated: u.updated, assignments: u.assign || [], level: u.level || "retail", email: u.email || "" }; }) });
    }
    if (action === "resetPin") {
      if (p.managerPin !== "demo") return Promise.resolve({ ok: false, error: "Wrong manager PIN" });
      var uk = keyOf(p.name); if (!users[uk]) return Promise.resolve({ ok: false, error: "User not found" });
      users[uk].pin = p.newPin; return done({ ok: true });
    }
    if (action === "attempts") {
      if (p.managerPin !== "demo") return Promise.resolve({ ok: false, error: "Wrong manager PIN" });
      var all = []; Object.keys(users).forEach(function (x) { all = all.concat(users[x].attempts || []); });
      all.sort(function (x, y) { return String(y.at).localeCompare(String(x.at)); });
      return Promise.resolve({ ok: true, attempts: all });
    }
    if (action === "myAssignments") {
      if (!users[k] || users[k].pin !== p.pin) return Promise.resolve({ ok: false, error: "auth" });
      return Promise.resolve({ ok: true, assignments: users[k].assign || [], level: users[k].level || "retail" });
    }
    if (action === "assign" || action === "unassign") {
      if (p.managerPin !== "demo") return Promise.resolve({ ok: false, error: "Wrong manager PIN" });
      if (action === "unassign") { var uu = users[keyOf(p.name)]; if (uu) uu.assign = (uu.assign || []).filter(function (x) { return x.id !== p.moduleId; }); return done({ ok: true }); }
      (p.names || []).forEach(function (n) {
        var u2 = users[keyOf(n)]; if (!u2) return; u2.assign = u2.assign || [];
        (p.moduleIds || []).forEach(function (id) {
          var f = u2.assign.filter(function (x) { return x.id === id; })[0];
          if (f) f.due = p.due || ""; else u2.assign.push({ id: id, due: p.due || "" });
        });
      });
      return done({ ok: true });
    }
    if (action === "setEmail" || action === "syncCatalog" || action === "sendReminders") {
      if (p.managerPin !== "demo") return Promise.resolve({ ok: false, error: "Wrong manager PIN" });
      if (action === "sendReminders") return Promise.resolve({ ok: false, error: "Demo mode can't send email." });
      if (action === "setEmail") { var eu = users[keyOf(p.name)]; if (eu) eu.email = p.email; return done({ ok: true }); }
      return Promise.resolve({ ok: true });
    }
    if (action === "setLevel") {
      if (p.managerPin !== "demo") return Promise.resolve({ ok: false, error: "Wrong manager PIN" });
      var lu = users[keyOf(p.name)]; if (!lu) return Promise.resolve({ ok: false, error: "User not found" });
      lu.level = p.level; return done({ ok: true });
    }
    if (action === "getContent") return Promise.resolve({ ok: true, modules: lsGet("pm_demo_content") || {} });
    if (action === "saveModule" || action === "deleteModule" || action === "deleteUser") {
      if (p.managerPin !== "demo") return Promise.resolve({ ok: false, error: "Wrong manager PIN" });
      var dc = lsGet("pm_demo_content") || {};
      if (action === "saveModule") { dc[p.module.id] = p.module; lsSet("pm_demo_content", dc); return Promise.resolve({ ok: true }); }
      if (action === "deleteModule") { delete dc[p.id]; lsSet("pm_demo_content", dc); return Promise.resolve({ ok: true }); }
      delete users[keyOf(p.name)]; return done({ ok: true });
    }
    return Promise.resolve({ ok: false, error: "Unknown action" });
  }
  function api(action, payload) {
    if (DEMO) return demoApi(action, payload);
    var body = JSON.stringify(Object.assign({ action: action }, payload));
    return fetch(CFG.API_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: body, redirect: "follow" })
      .then(function (r) { return r.json(); });
  }

  /* ---------- saving ---------- */
  function setSync(s) {
    syncStatus = s;
    var el = document.getElementById("syncChip");
    if (el) el.textContent = s === "saved" ? "Saved ✓" : s === "saving" ? "Saving…" : "Offline: will retry";
  }
  function persist(attempt) {
    if (!session) return;
    progress.updated = nowIso();
    var s = summary();
    if (s.modulesDone === s.modulesTotal && !progress.completedAt) progress.completedAt = nowIso();
    lsSet("pm_progress_" + keyOf(session.name), progress);
    if (attempt) pendingAttempts.push(attempt);
    setSync("saving");
    clearTimeout(syncTimer);
    syncTimer = setTimeout(flush, 700);
  }
  function flush() {
    if (!session) return;
    var attempts = pendingAttempts.slice();
    api("save", { name: session.name, pin: session.pin, progress: progress, summary: summary(), attempts: attempts })
      .then(function (r) {
        if (r && r.ok) { pendingAttempts = pendingAttempts.slice(attempts.length); setSync("saved"); }
        else { setSync("offline"); syncTimer = setTimeout(flush, 8000); }
      })
      .catch(function () { setSync("offline"); syncTimer = setTimeout(flush, 8000); });
  }
  window.addEventListener("online", function () { if (session) flush(); });

  /* ---------- top bar ---------- */
  function renderTop() {
    var t = document.getElementById("topbarRight");
    var b = document.getElementById("modeBanner");
    var logo = document.getElementById("logo");
    if (CFG.LOGO) logo.src = CFG.LOGO;
    if (DEMO) { b.hidden = false; b.textContent = "Demo mode: progress is saved on this device only. Set API_URL in config.js to save to your Google Sheet."; } else b.hidden = true;
    if (session) t.innerHTML = '<span class="chip">👋 ' + esc(session.name) + '</span><span class="chip" id="syncChip">Saved ✓</span><button class="btn-link" data-act="logout">Log out</button>';
    else t.innerHTML = "";
  }

  /* ---------- views ---------- */
  function renderLogin(msg) {
    app.innerHTML =
      '<div class="card login"><h1>Welcome to the team! 🎉</h1>' +
      '<p>Log in with your <strong>full name</strong> and a <strong>4-digit PIN</strong>. Your progress saves automatically, so you can stop and pick up again on any phone or computer.</p>' +
      '<div class="field"><label for="ln">Full name (first and last)</label><input id="ln" type="text" autocomplete="name" placeholder="e.g. Sarah Nguyen"></div>' +
      '<div class="field"><label for="lp">4-digit PIN</label><input id="lp" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••"></div>' +
      '<div class="err" id="lerr">' + esc(msg || "") + '</div>' +
      '<div class="row"><button class="btn" data-act="login">Log in</button><button class="btn alt" data-act="register">I\'m new: create my account</button></div>' +
      '<p class="muted" style="margin-top:14px">Forgot your PIN? Ask your manager to reset it.</p></div>';
  }
  function doAuth(kind) {
    var name = document.getElementById("ln").value.trim(), pin = document.getElementById("lp").value.trim();
    var err = document.getElementById("lerr");
    if (name.length < 3 || name.indexOf(" ") < 0) { err.textContent = "Please enter your first and last name."; return; }
    if (!/^\d{4}$/.test(pin)) { err.textContent = "Your PIN must be exactly 4 digits."; return; }
    err.textContent = "One moment…";
    api(kind, { name: name, pin: pin }).then(function (r) {
      if (!r || !r.ok) { err.textContent = (r && r.error) || "Something went wrong. Try again."; return; }
      session = { name: r.name || name, pin: pin };
      lsSet("pm_session", session);
      progress = r.progress || lsGet("pm_progress_" + keyOf(session.name)) || blankProgress();
      ["read", "quiz", "viewed"].forEach(function (k) { if (!progress[k]) progress[k] = {}; });
      lsSet("pm_progress_" + keyOf(session.name), progress);
      myLevel = r.level || lsGet("pm_level_" + keyOf(session.name)) || "retail"; lsSet("pm_level_" + keyOf(session.name), myLevel);
      assignments = r.assignments || lsGet("pm_asg_" + keyOf(session.name)) || [];
      lsSet("pm_asg_" + keyOf(session.name), assignments); asgLoaded = true;
      renderTop(); location.hash = "#/"; route();
    }).catch(function () { err.textContent = "Can't reach the server. Check your internet and try again."; });
  }
  function logout() { storyState = null; clearTimeout(sceneTimer); sceneState = null; if (session && syncStatus !== "saved") { clearTimeout(syncTimer); flush(); } session = null; progress = null; assignments = []; asgLoaded = false; localStorage.removeItem("pm_session"); renderTop(); renderLogin(); location.hash = "#/"; }

  function statusOf(m) {
    if (modDone(m)) return '<span class="status done">✓ Complete</span>';
    if ((progress.read[m.id] || []).length || progress.quiz[m.id]) return '<span class="status prog">In progress</span>';
    return '<span class="status">Not started</span>';
  }
  var searchIndex = null;
  function buildIndex() {
    searchIndex = [];
    C.modules.filter(function (m) { return canOpen(m, myLevel, assignments); }).forEach(function (m) { m.lessons.forEach(function (l, i) { searchIndex.push({ m: m, i: i, title: l.title, text: strip(l.body) }); }); });
  }
  function modCard(m) {
    var a = null; assignments.forEach(function (x) { if (x.id === m.id) a = x; });
    var pct = Math.round(100 * modFrac(m)), done = modDone(m), badge = "";
    if (a && a.due) { var od = !done && a.due < todayStr(); badge = '<div class="due' + (od ? " over" : "") + '">' + (done ? "✓ Done" : (od ? "⚠️ Overdue: was due " : "📅 Due ") + fmtDue(a.due)) + "</div>"; }
    return '<a class="mod" href="#/m/' + m.id + '"><div class="ico">' + m.icon + '</div><h3>' + esc(m.title) + '</h3><p>' + esc(m.blurb) + '</p>' + statusOf(m) + badge +
      '<div class="progress dark" style="margin-top:10px"><span style="width:' + pct + '%"></span></div></a>';
  }
  function promoCheck() {
    var key = "pm_seen_" + keyOf(session.name), seen = lsGet(key);
    lsSet(key, myLevel);
    return seen && levelIdx(myLevel) > levelIdx(seen) ? myLevel : null;
  }
  function renderHome() {
    var s = summary(), lv = levelById(myLevel) || levels()[0], nl = nextLevelId(myLevel), promo = promoCheck(), idx = levelIdx(myLevel);
    var am = assignedMods(assignments) || [], next = null, i;
    for (i = 0; i < am.length; i++) if (!modDone(am[i])) { next = am[i]; break; }
    if (!next) { var lm = levelMods(myLevel); for (i = 0; i < lm.length; i++) if (!modDone(lm[i])) { next = lm[i]; break; } }
    var msg = next ? (am.length ? "You have " + am.length + " module" + (am.length === 1 ? "" : "s") + " set for you by your manager. Pick up where you left off." : "Pick up where you left off, or choose any module below.")
      : (nl ? "🎓 You've finished <strong>" + esc(lv.name) + "</strong>! Your manager will check in and move you up to <strong>" + esc(levelName(nl)) + "</strong>. Until then, revisit any module to stay sharp." : "You've completed every level. Amazing work! 🏆");
    var btn = 'style="background:#fff;color:#14509e;text-decoration:none"';
    var h = "";
    if (promo) h += '<div class="card promo"><div style="font-size:2.4rem">🎉</div><h2 style="margin:4px 0">You\'ve been promoted!</h2><p>Welcome to <strong>' + esc(levelName(promo)) + '</strong>. Your new modules are unlocked below. Everything from your earlier levels stays open if you want to revise.</p></div>';
    h += '<div class="card hero"><h1>Hi ' + esc(session.name.split(" ")[0]) + '! 👋</h1><p class="lvlpill">' + esc(lv.icon) + " " + esc(lv.name) + "</p><p>" + msg + "</p>" +
      (s.overdue ? '<p><strong>⚠️ ' + s.overdue + ' overdue module' + (s.overdue === 1 ? "" : "s") + '</strong></p>' : "") +
      '<div class="progress"><span style="width:' + s.percent + '%"></span></div>' +
      '<div class="stats"><div class="stat"><b>' + s.percent + '%</b>of this level</div><div class="stat"><b>' + s.modulesDone + '/' + s.modulesTotal + '</b>modules done</div><div class="stat"><b>' + s.avgQuiz + '%</b>avg quiz score</div></div>' +
      '<div class="row noprint" style="margin-top:14px">' +
      (next ? '<a class="btn" ' + btn + ' href="#/m/' + next.id + '">Continue: ' + esc(next.title) + '</a>' : '<a class="btn" ' + btn + ' href="#/cert/' + myLevel + '">🎓 View my certificate</a>') + '</div></div>' +
      '<input class="search" id="searchBox" type="search" placeholder="🔍 Search the training (e.g. refund, Hi-Float, bond)…" autocomplete="off">' +
      '<div id="searchOut"></div><div id="modGrid">';
    var ex = am.filter(function (m) { var a = assignments.filter(function (x) { return x.id === m.id; })[0]; return levelIdx(levelOf(m)) > idx || (a && a.due && !modDone(m)); });
    if (ex.length) h += '<h3>📌 Assigned to you</h3><div class="grid">' + ex.map(modCard).join("") + "</div>";
    levels().forEach(function (L, li) {
      var ms = levelMods(L.id), d = ms.filter(modDone).length;
      if (li === idx) {
        h += '<div class="lvl now"><div class="lvlhead"><span class="lvlico">' + L.icon + '</span><div style="flex:1"><h2>' + esc(L.name) + ' <span class="pill">Your level</span></h2><p class="muted">' + esc(L.blurb) + '</p></div><div class="lvlcount">' + d + "/" + ms.length + "</div></div>" +
          '<div class="grid">' + ms.map(modCard).join("") + "</div></div>";
      } else if (li < idx) {
        h += '<details class="lvl past"><summary>✓ ' + L.icon + " " + esc(L.name) + ' <span class="muted">· ' + d + "/" + ms.length + " modules" + (d === ms.length && ms.length ? ' · <a href="#/cert/' + L.id + '">🎓 certificate</a>' : "") + '</span></summary><div class="grid">' + ms.map(modCard).join("") + "</div></details>";
      } else {
        h += '<div class="lvl locked"><div class="lvlhead"><span class="lvlico">🔒</span><div style="flex:1"><h2>' + esc(L.name) + '</h2><p class="muted">' + esc(L.blurb) + " Unlocks when your manager moves you up.</p></div><div class=\"lvlcount\">" + ms.length + '</div></div><div class="chips">' +
          ms.map(function (m) { return "<span>" + esc(m.icon) + " " + esc(m.title) + "</span>"; }).join("") + "</div></div>";
      }
    });
    app.innerHTML = h + "</div>";
    if (promo) setTimeout(function () { confetti(90, true); beep("win"); }, 350);
  }
  function doSearch(q) {
    var out = document.getElementById("searchOut"), grid = document.getElementById("modGrid");
    q = q.trim().toLowerCase();
    if (q.length < 2) { out.innerHTML = ""; grid.style.display = ""; return; }
    if (!searchIndex) buildIndex();
    var hits = searchIndex.filter(function (x) { return (x.title + " " + x.text).toLowerCase().indexOf(q) >= 0; }).slice(0, 12);
    grid.style.display = "none";
    if (!hits.length) { out.innerHTML = '<div class="card">Nothing found for "' + esc(q) + '". Try a different word.</div>'; return; }
    out.innerHTML = hits.map(function (x) {
      var t = x.text, at = t.toLowerCase().indexOf(q), snip = t.substr(Math.max(0, at - 50), 140);
      return '<a class="card" style="display:block;text-decoration:none;color:inherit" href="#/m/' + x.m.id + '/learn/' + x.i + '"><strong>' + x.m.icon + " " + esc(x.m.title) + " › " + esc(x.title) + '</strong><div class="muted">…' + esc(snip) + "…</div></a>";
    }).join("");
  }

  function markViewed(id) {
    if (!progress) return;
    var v = progress.viewed || (progress.viewed = {}), now = nowIso(), e = v[id];
    if (!e) { v[id] = { first: now, last: now, n: 1 }; persist(); }
    else if (Date.parse(now) - Date.parse(e.last) > 600000) { e.last = now; e.n = (e.n || 1) + 1; persist(); }
  }
  function dueBanner(m) {
    var a = null; assignments.forEach(function (x) { if (x.id === m.id) a = x; });
    if (!a) return "";
    var done = modDone(m), od = a.due && !done && a.due < todayStr();
    return ' <span class="status' + (od ? "" : " prog") + '"' + (od ? ' style="background:#fdecea;color:#c0392b"' : "") + ">📌 Assigned" + (a.due ? " · " + (od ? "overdue, was due " : "due ") + fmtDue(a.due) : "") + "</span>";
  }
  function renderModule(id, tab, openLesson, keepScroll) {
    var m = modById(id);
    if (!m) { location.hash = "#/"; return; }
    if (!canOpen(m, myLevel, assignments)) {
      app.innerHTML = '<div class="crumbs"><a href="#/">← My training</a></div><div class="card" style="text-align:center"><div style="font-size:2.6rem">🔒</div><h2>This one unlocks later</h2><p><strong>' + esc(m.title) + '</strong> is part of <strong>' + esc(levelName(levelOf(m))) + '</strong>. Finish your current level and your manager will move you up.</p><a class="btn" style="text-decoration:none" href="#/">Back to my training</a></div>';
      return;
    }
    markViewed(id);
    tab = tab === "quiz" ? "quiz" : "learn";
    var L = levelById(levelOf(m)), tabs = [["learn", "📖 Learn"], ["quiz", "🧠 Quiz"]];
    var h = '<div class="crumbs"><a href="#/">← My training</a>' + (L ? ' <span class="muted">· ' + esc(L.icon) + " " + esc(L.name) + "</span>" : "") + "</div><h1>" + m.icon + " " + esc(m.title) + "</h1>" + statusOf(m) + dueBanner(m) +
      '<div class="tabs">' + tabs.map(function (t) { return '<button class="tab' + (t[0] === tab ? " on" : "") + '" data-act="tab" data-id="' + m.id + '" data-tab="' + t[0] + '">' + t[1] + "</button>"; }).join("") + "</div>";
    if (tab === "learn") h += viewLearn(m, openLesson); else h += viewQuiz(m);
    app.innerHTML = h;
    if (!keepScroll) window.scrollTo(0, 0);
    var pr = postRender; postRender = null; if (pr) setTimeout(pr, 40);
  }

  /* ---- fun helpers: confetti + sounds ---- */
  function confetti(n, big) {
    if (reducedMotion) return;
    var box = document.createElement("div"); box.className = "confetti";
    var cols = ["#1e6fd9", "#ff5fa2", "#ffc93c", "#2ecc8f", "#9b6bff", "#ff8a3d"];
    for (var i = 0; i < n; i++) {
      var p = document.createElement("i"), ang = Math.random() * Math.PI * 2, d = (big ? 160 : 90) + Math.random() * (big ? 260 : 120);
      p.style.cssText = "--dx:" + Math.round(Math.cos(ang) * d) + "px;--dy:" + Math.round(Math.sin(ang) * d - 140) + "px;--r:" + Math.round(Math.random() * 720 - 360) + "deg;background:" + cols[i % cols.length] + ";animation-delay:" + (Math.random() * 0.12).toFixed(2) + "s";
      box.appendChild(p);
    }
    document.body.appendChild(box); setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 2000);
  }
  function beep(kind) {
    if (!soundOn) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      actx = actx || new AC();
      var notes = kind === "ok" ? [660, 880] : kind === "win" ? [523, 659, 784, 1047] : kind === "pop" ? [740] : [240, 190];
      notes.forEach(function (f, i) {
        var o = actx.createOscillator(), g = actx.createGain(), t0 = actx.currentTime + i * 0.11;
        o.type = kind === "bad" ? "triangle" : "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.14, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.2);
        o.connect(g); g.connect(actx.destination); o.start(t0); o.stop(t0 + 0.22);
      });
    } catch (e) { }
  }
  function soundBtn() { return '<button class="snd" data-act="sound" aria-label="Sound on or off" title="Sound on/off">' + (soundOn ? "🔊" : "🔇") + "</button>"; }

  /* ---- story cards ---- */
  var EMO = [[/foil/i, "✨"], [/latex|hi-?float/i, "🎈"], [/helium|tank|gas/i, "⛽"], [/refund|bond|exchange/i, "💸"], [/card|eftpos|payment|cash|split|till/i, "💳"], [/order|form|note/i, "📝"], [/loyal|points/i, "⭐"], [/customer|service|greet|vibe|phrase|say/i, "😊"], [/cake|bake|icing|colour|sprinkle/i, "🍰"], [/vinyl|garland|arch/i, "🎀"], [/phone|call/i, "📞"], [/price|cost|\$/i, "💲"], [/never|don't|careful|warning/i, "⚠️"], [/party|theme|supplies/i, "🎉"], [/difficult|angry|upset|complain/i, "🧘"]];
  var EMO_FALLBACK = ["✨", "🎈", "🎉", "💡", "🌟", "🎯"];
  var cardCache = {};
  function lessonCards(l) {
    var key = l.title + "|" + l.body.length; if (cardCache[key]) return cardCache[key];
    var box = document.createElement("div"); box.innerHTML = String(l.body).replace(/\[FILL IN[^\]]*\]/g, '<mark class="fillin">$&</mark>');
    var cards = [], cur = null;
    function flush() { if (cur && cur.html.replace(/<[^>]*>/g, "").trim()) cards.push(cur); cur = null; }
    function start(title) { cur = { title: title, html: "", len: 0 }; }
    start(l.title);
    [].forEach.call(box.childNodes, function (n) {
      if (n.nodeType !== 1) return;
      if (n.tagName === "H4" || n.tagName === "H3") { flush(); start(n.textContent.trim()); return; }
      var tl = (n.textContent || "").length;
      if (cur.len > 650 && cur.html) { var t = cur.title; flush(); start(t); }
      cur.html += n.outerHTML; cur.len += tl;
    });
    flush();
    if (!cards.length) cards.push({ title: l.title, html: "<p>" + esc(l.title) + "</p>", len: 0 });
    cards.forEach(function (c, i) {
      var probe = c.title + " " + c.html.replace(/<[^>]*>/g, " ").slice(0, 160), e = null;
      for (var k = 0; k < EMO.length; k++) if (EMO[k][0].test(probe)) { e = EMO[k][1]; break; }
      c.emoji = e || EMO_FALLBACK[i % EMO_FALLBACK.length];
    });
    cardCache[key] = cards; return cards;
  }

  /* ---- animated role-play scenes ---- */
  var FACES = {
    neutral: { m: '<path d="M44 66 Q55 70 66 66" />', b: "n" },
    smile: { m: '<path d="M42 62 Q55 78 68 62" />', b: "n", blush: 1 },
    bigsmile: { m: '<path d="M40 60 Q55 86 70 60 Z" fill="#fff" />', b: "up", blush: 1 },
    bored: { m: '<path d="M45 67 L65 67" />', b: "flat", lid: 1 },
    upset: { m: '<path d="M44 71 Q55 60 66 71" />', b: "sad" },
    surprised: { m: '<ellipse cx="55" cy="68" rx="5" ry="7" fill="#7a2e2e" />', b: "up" },
    stressed: { m: '<path d="M43 68 Q49 63 55 68 T67 68" />', b: "worry", sweat: 1 },
    relieved: { m: '<path d="M43 63 Q55 77 67 63" />', b: "n", blush: 1 },
    angry: { m: '<path d="M42 72 Q55 58 68 72" />', b: "sad" }
  };
  function charSvg(kind, face, dir, pal) {
    var f = FACES[face] || FACES.neutral, staff = kind === "staff";
    var skin = staff ? "#f6cfa8" : "#e9b68c", hair = staff ? "#4a2f1b" : "#2d1b12", shirt = staff ? "#1e6fd9" : "#ff6f91", px = 2 * dir;
    if (pal) { skin = pal.skin || skin; hair = pal.hair || hair; shirt = pal.shirt || shirt; }
    var brows = { n: ["M36 34 L48 33", "M62 33 L74 34"], up: ["M36 30 L48 29", "M62 29 L74 30"], flat: ["M36 36 L48 36", "M62 36 L74 36"], sad: ["M36 32 L48 36", "M62 36 L74 32"], worry: ["M36 36 L48 31", "M62 31 L74 36"] }[f.b];
    var hairSvg = staff ? '<path d="M24 44 Q22 14 55 14 Q88 14 86 44 Q80 28 55 28 Q30 28 24 44Z" fill="' + hair + '"/>' : '<circle cx="55" cy="10" r="11" fill="' + hair + '"/><path d="M23 46 Q20 12 55 13 Q90 12 87 46 Q82 26 55 26 Q28 26 23 46Z" fill="' + hair + '"/>';
    return '<svg viewBox="0 0 110 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<path d="M8 150 Q8 100 55 100 Q102 100 102 150Z" fill="' + shirt + '"/><rect x="46" y="84" width="18" height="20" rx="6" fill="' + skin + '"/>' +
      (staff ? '<circle cx="80" cy="122" r="8" fill="#fff"/><circle cx="80" cy="122" r="4.5" fill="#1e6fd9"/>' : '<path d="M44 102 Q55 114 66 102" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>') +
      '<circle cx="55" cy="50" r="30" fill="' + skin + '"/>' + hairSvg +
      '<g class="eyes"><ellipse cx="43" cy="46" rx="5.5" ry="6.5" fill="#fff"/><ellipse cx="67" cy="46" rx="5.5" ry="6.5" fill="#fff"/><circle cx="' + (43 + px) + '" cy="47" r="3" fill="#2b2b2b"/><circle cx="' + (67 + px) + '" cy="47" r="3" fill="#2b2b2b"/>' +
      (f.lid ? '<rect x="37" y="39" width="12" height="7" fill="' + skin + '"/><rect x="61" y="39" width="12" height="7" fill="' + skin + '"/>' : "") + "</g>" +
      '<g stroke="' + hair + '" stroke-width="2.6" stroke-linecap="round" fill="none"><path d="' + brows[0] + '"/><path d="' + brows[1] + '"/></g>' +
      (f.blush ? '<circle cx="35" cy="60" r="5" fill="#ff8aa0" opacity=".45"/><circle cx="75" cy="60" r="5" fill="#ff8aa0" opacity=".45"/>' : "") +
      '<g stroke="#7a2e2e" stroke-width="2.6" stroke-linecap="round" fill="none">' + f.m + "</g>" +
      (f.sweat ? '<path d="M82 36 Q86 44 82 48 Q78 44 82 36Z" fill="#7cc8ff"/>' : "") + "</svg>";
  }
  function pipSvg() {
    return '<svg viewBox="0 0 90 130" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M45 92 Q40 110 48 128" stroke="#999" stroke-width="2" fill="none"/><path d="M45 88 L38 98 L52 98Z" fill="#e0a800"/><ellipse cx="45" cy="48" rx="34" ry="42" fill="#ffc93c"/><ellipse cx="32" cy="30" rx="8" ry="12" fill="#fff" opacity=".45"/><circle cx="35" cy="48" r="4.5" fill="#2b2b2b"/><circle cx="56" cy="48" r="4.5" fill="#2b2b2b"/><path d="M34 62 Q45 76 57 62" stroke="#7a2e2e" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="27" cy="58" r="5" fill="#ff8aa0" opacity=".5"/><circle cx="64" cy="58" r="5" fill="#ff8aa0" opacity=".5"/></svg>';
  }
  function sceneSeq(sc) {
    var seq = [];
    sc.parts.forEach(function (p, pi) { seq.push({ t: "title", pi: pi, label: p.label, mood: p.mood }); p.beats.forEach(function (b) { var x = {}; for (var k in b) x[k] = b[k]; x.pi = pi; x.mood = p.mood; seq.push(x); }); });
    seq.push({ t: "end" }); return seq;
  }
  function sceneInner() {
    var st = sceneState, m = modById(st.id), sc = m.scenes[st.si], seq = st.seq, b = seq[st.i], total = seq.length;
    if (b.t === "end") {
      return '<div class="story-top"><button class="btn sm alt" data-act="sceneexit">✕ Close</button><span class="muted">Scene complete</span>' + soundBtn() + '</div><div class="scene-end"><div class="pip">' + pipSvg() + '</div><div class="pipsay"><h3>Pip\'s 3 tips 🎈</h3><ol>' + sc.tips.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ol></div></div><div class="sctl"><button class="btn alt" data-act="scprev">← Back</button><button class="btn alt" data-act="screplay">↺ Watch again</button><button class="btn" data-act="sceneexit">Back to lessons</button></div>';
    }
    var faces = { staff: "neutral", cust: "neutral" }, last = null, mood = b.mood || (seq[Math.max(0, st.i - 1)] || {}).mood;
    for (var i = 0; i <= st.i; i++) { var x = seq[i]; if (x.t === "title") { faces = { staff: "neutral", cust: "neutral" }; last = null; } else if (x.who) { faces[x.who] = x.face || "neutral"; var o = x.who === "staff" ? "cust" : "staff"; if (x.other) faces[o] = x.other; last = x; } }
    var speaker = b.who || null, h = '<div class="story-top"><button class="btn sm alt" data-act="sceneexit">✕ Close</button><span class="muted">' + esc(sc.title) + "</span>" + soundBtn() + "</div>";
    h += '<div class="stage ' + (mood === "good" ? "good" : mood === "bad" ? "bad" : "") + '">' +
      '<svg class="wall" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g><path d="M40 70 Q44 130 36 170" stroke="#aaa" fill="none"/><ellipse cx="40" cy="55" rx="17" ry="21" fill="#ff6f91"/><path d="M70 60 Q66 120 74 175" stroke="#aaa" fill="none"/><ellipse cx="70" cy="46" rx="15" ry="19" fill="#ffc93c"/><path d="M360 70 Q356 130 364 170" stroke="#aaa" fill="none"/><ellipse cx="360" cy="55" rx="17" ry="21" fill="#8b5cf6"/><path d="M332 62 Q336 120 328 175" stroke="#aaa" fill="none"/><ellipse cx="332" cy="48" rx="15" ry="19" fill="#4fd6a7"/></g></svg>' +
      '<div class="partbadge ' + (mood === "good" ? "good" : "bad") + '">' + (mood === "good" ? "✅ " : "❌ ") + esc((sc.parts[b.pi] || {}).label || "") + "</div>";
    if (b.t === "title") h += '<div class="titlecard ' + b.mood + '"><div class="bigemoji">' + (b.mood === "good" ? "✅" : "❌") + "</div><h2>" + esc(b.label) + "</h2></div>";
    else if (b.note) h += '<div class="note" key="' + st.i + '">' + esc(b.note) + "</div>";
    else h += '<div class="bubble ' + (speaker === "cust" ? "l" : "r") + '" key="' + st.i + '">' + esc(b.say) + "</div>";
    h += '<div class="char cust' + (speaker === "cust" ? " speaking" : "") + '">' + charSvg("cust", faces.cust, 1, sc.cust) + '<span class="nm">' + esc((sc.cust && sc.cust.name) || "Customer") + '</span></div>' +
      '<div class="char staff' + (speaker === "staff" ? " speaking" : "") + '">' + charSvg("staff", faces.staff, -1) + '<span class="nm">You (staff)</span></div><div class="counter"></div>' +
      (b.fx ? '<div class="fx ' + (speaker === "cust" ? "fl" : "fr") + '">' + b.fx + "</div>" : "") + "</div>";
    var dots = ""; for (var d = 0; d < total - 1; d++) dots += '<i class="' + (d < st.i ? "past" : d === st.i ? "now" : "") + '"></i>';
    h += '<div class="dots sdots">' + dots + '</div><div class="sctl"><button class="btn alt" data-act="scprev"' + (st.i === 0 ? " disabled" : "") + '>← Back</button><button class="btn alt" data-act="scplay">' + (st.playing ? "⏸ Pause" : "▶ Play") + '</button><button class="btn" data-act="scnext">Next →</button></div>';
    return h;
  }
  function sceneRefresh() { var el = document.getElementById("scene"); if (el) el.innerHTML = sceneInner(); }
  function sceneSchedule() {
    clearTimeout(sceneTimer); var st = sceneState; if (!st || !st.playing) return;
    var b = st.seq[st.i]; if (b.t === "end") return;
    var ms = b.t === "title" ? 1700 : 1500 + ((b.say || b.note || "").length * 45);
    sceneTimer = setTimeout(function () { if (!sceneState || !document.getElementById("scene")) return; sceneGo(1); }, ms);
  }
  function sceneGo(d) {
    var st = sceneState; if (!st) return; var n = Math.max(0, Math.min(st.seq.length - 1, st.i + d)); if (n === st.i) return;
    st.i = n; var b = st.seq[n];
    if (b.t === "end") { st.playing = false; confetti(70, true); beep("win"); } else if (b.who) beep("pop");
    sceneRefresh(); sceneSchedule();
  }
  function sceneClose() { clearTimeout(sceneTimer); var id = sceneState && sceneState.id; sceneState = null; if (id) renderModule(id, "learn"); }
  function viewLearn(m, openLesson) {
    if (sceneState && sceneState.id === m.id) return '<div id="scene">' + sceneInner() + "</div>";
    if (storyState && storyState.id === m.id) return storyView(m);
    var read = progress.read[m.id] || [], h = "";
    if (m.videos && m.videos.length) {
      h += '<h3>🎬 Videos</h3><div class="videos">' + m.videos.map(function (v) {
        if (/\.mp4$/i.test(v.url || "")) return '<div class="vid" style="display:block"><div style="margin-bottom:6px">▶ ' + esc(v.title) + '</div><video controls preload="metadata" playsinline style="width:100%;max-width:340px;border-radius:10px;background:#000" src="' + esc(v.url) + '"></video></div>';
        return '<div class="vid"><span>▶ ' + esc(v.title) + '</span>' + (v.url ? '<a class="btn sm" target="_blank" rel="noopener" href="' + esc(v.url) + '">Watch</a>' : '<span class="pill">Ask your trainer</span>') + "</div>";
      }).join("") + "</div>";
    }
    if (m.scenes && m.scenes.length) {
      h += "<h3>🎭 Role-play</h3><div class=\"ltiles\">" + m.scenes.map(function (sc, i) {
        return '<button class="ltile scene-tile" data-act="sceneopen" data-id="' + m.id + '" data-i="' + i + '"><span class="lnum">🎭</span><span class="ltxt"><strong>' + esc(sc.title) + "</strong><small>" + esc(sc.blurb || "Animated scene") + '</small></span><span class="go">▶</span></button>';
      }).join("") + "</div>";
    }
    h += "<h3>📖 Lessons <small class=\"muted\" style=\"font-weight:400\">tap one to start</small></h3><div class=\"ltiles\">";
    m.lessons.forEach(function (l, i) {
      var isRead = read.indexOf(i) >= 0, n = lessonCards(l).length;
      h += '<button class="ltile' + (isRead ? " read" : "") + '" data-act="storyopen" data-id="' + m.id + '" data-i="' + i + '"><span class="lnum">' + (isRead ? "✓" : i + 1) + '</span><span class="ltxt"><strong>' + esc(l.title) + "</strong><small>" + n + " cards · about " + Math.max(1, Math.round(n * 0.7)) + ' min</small></span><span class="go">▶</span></button>';
    });
    h += "</div>";
    if (read.length >= m.lessons.length) h += '<div class="card"><strong>All lessons read! 🎉</strong> <button class="btn sm" data-act="tab" data-id="' + m.id + '" data-tab="quiz">Take the quiz →</button></div>';
    return h;
  }
  function storyView(m) {
    var st = storyState, l = m.lessons[st.li], cards = lessonCards(l), total = cards.length + 1, done = st.ci >= cards.length;
    var seg = ""; for (var i = 0; i < total; i++) seg += '<span class="' + (i < st.ci ? "past" : i === st.ci ? "now" : "") + '"></span>';
    var h = '<div class="story"><div class="story-top"><button class="btn sm alt" data-act="storyexit">✕ All lessons</button><span class="muted">Lesson ' + (st.li + 1) + " of " + m.lessons.length + " · " + (done ? "Done" : "Card " + (st.ci + 1) + " of " + cards.length) + "</span>" + soundBtn() + '</div><div class="seg">' + seg + "</div>";
    var dir = st.dir > 0 ? "dir-r" : "dir-l";
    if (!done) {
      var c = cards[st.ci];
      h += '<div class="scard c' + (st.ci % 6) + " " + dir + '"><div class="shead"><div class="semoji">' + c.emoji + '</div><div><div class="skick">' + esc(l.title) + "</div><h2>" + esc(c.title) + '</h2></div></div><div class="sbody">' + c.html + "</div></div>";
      h += '<div class="snav"><button class="btn alt" data-act="sprev"' + (st.ci === 0 ? " disabled" : "") + '>← Back</button><span class="muted">' + (st.ci + 1) + " / " + total + '</span><button class="btn" data-act="snext">' + (st.ci === cards.length - 1 ? "Finish ✓" : "Next →") + "</button></div>";
      h += '<p class="muted" style="text-align:center;font-size:.82rem">Tip: swipe left or right, or use the arrow keys.</p>';
    } else {
      var last = st.li >= m.lessons.length - 1;
      h += '<div class="scard done ' + dir + '"><div class="bigemoji">🎉</div><h2>Lesson complete!</h2><p>You finished <strong>' + esc(l.title) + "</strong>.</p>" +
        '<div class="row" style="justify-content:center;margin-top:12px">' +
        (last ? '<button class="btn" data-act="tab" data-id="' + m.id + '" data-tab="quiz">Take the quiz 🧠</button>' : '<button class="btn" data-act="snextlesson">Next lesson →</button>') +
        '<button class="btn alt" data-act="storyredo">↺ Replay</button><button class="btn alt" data-act="storyexit">All lessons</button></div></div>';
    }
    return h + "</div>";
  }
  function storyStep(d) {
    var st = storyState; if (!st) return; var m = modById(st.id), cards = lessonCards(m.lessons[st.li]);
    var n = Math.max(0, Math.min(cards.length, st.ci + d)); if (n === st.ci) return;
    st.dir = d; st.ci = n;
    if (n >= cards.length) {
      var arr = progress.read[m.id] || []; if (arr.indexOf(st.li) < 0) { arr.push(st.li); progress.read[m.id] = arr; persist(); }
      postRender = function () { confetti(46, true); beep("win"); };
    } else postRender = function () { beep("pop"); };
    renderModule(st.id, "learn", undefined, true);
    var sc = document.querySelector(".story"); if (sc && sc.getBoundingClientRect().top < 0) sc.scrollIntoView();
  }

  /* ---- quiz ---- */
  function viewQuiz(m) {
    var q = progress.quiz[m.id], pass = Math.ceil(C.passMark * m.quiz.length);
    if (quizState && quizState.id === m.id) return renderQuizQ(m);
    var h = '<div class="card"><h3>Quiz: ' + esc(m.title) + "</h3><p>" + m.quiz.length + " questions. Pass mark: <strong>" + pass + " out of " + m.quiz.length + "</strong>. You'll see the right answer and why after each question. You can retry as many times as you like.</p>";
    if (q) h += '<p>Best score: <strong>' + q.best + "/" + q.total + "</strong> · Attempts: " + q.attempts + (q.passed ? ' · <span class="pass">Passed ✓</span>' : "") + "</p>";
    h += '<button class="btn" data-act="startquiz" data-id="' + m.id + '">' + (q ? "Try again" : "Start quiz") + "</button></div>";
    return h;
  }
  function startQuiz(id) {
    var m = modById(id);
    quizState = { id: id, qs: shuffle(m.quiz.map(function (x, i) { var idx = shuffle(x.o.map(function (_, k) { return k; })); return { i: i, q: x.q, opts: idx.map(function (k) { return x.o[k]; }), a: idx.indexOf(x.a), w: x.w }; })), n: 0, score: 0, picked: null, wrong: [], streak: 0, best: 0, res: [], fresh: true, msg: "" };
    renderModule(id, "quiz");
  }
  var OK_MSGS = ["Nailed it! 🎯", "Spot on! ✨", "Boom! 💥", "Party Mix pro! 🎈", "You got it! 🙌", "Too easy! 😎"];
  var BAD_MSGS = ["Not quite, but you've got this 💪", "Close! Here's the trick 👇", "Good try! Now you know 💡", "Oops! Remember this one 🧠"];
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function renderQuizQ(m) {
    var s = quizState, total = s.qs.length;
    if (s.n >= total) return renderQuizResult(m);
    var fresh = s.fresh; s.fresh = false;
    var q = s.qs[s.n], dots = "";
    for (var d = 0; d < total; d++) dots += '<i class="' + (d < s.res.length ? (s.res[d] ? "ok" : "bad") : d === s.n ? "now" : "") + '"></i>';
    var h = '<div class="card qcard' + (fresh ? " qfresh" : "") + '"><div class="qtop"><span class="muted">Question ' + (s.n + 1) + " of " + total + '</span><span class="streak' + (s.streak >= 2 ? " hot" : "") + '">' + (s.streak >= 2 ? "🔥 " + s.streak + " in a row" : "Score " + s.score) + "</span>" + soundBtn() + '</div><div class="dots">' + dots + '</div><h3 class="qtext">' + esc(q.q) + "</h3>";
    q.opts.forEach(function (o, i) {
      var cls = "opt", dis = "";
      if (s.picked != null) { dis = " disabled"; if (i === q.a) cls += s.picked === q.a ? " right" : " right reveal"; else if (i === s.picked) cls += " wrong"; }
      h += '<button class="' + cls + '"' + dis + ' data-act="answer" data-i="' + i + '"><b class="let">' + "ABCDEFGH".charAt(i) + "</b><span>" + esc(o) + "</span></button>";
    });
    if (s.picked != null) {
      var ok = s.picked === q.a;
      h += '<div class="why fb ' + (ok ? "okfb" : "badfb") + '"><strong>' + esc(s.msg) + (ok ? "" : " The right answer: " + esc(q.opts[q.a])) + (ok && s.streak >= 3 ? " 🔥 " + s.streak + " in a row!" : "") + "</strong><br>" + esc(q.w) + '</div><button class="btn" data-act="nextq">' + (s.n + 1 >= total ? "See my score 🏁" : "Next question →") + "</button>";
    }
    return h + "</div>";
  }
  function answer(i) {
    var s = quizState; if (!s || s.picked != null) return;
    s.picked = i; var q = s.qs[s.n], ok = i === q.a;
    if (ok) { s.score++; s.streak++; s.best = Math.max(s.best, s.streak); s.msg = pick(OK_MSGS); } else { s.wrong.push(q); s.streak = 0; s.msg = pick(BAD_MSGS); }
    s.res.push(ok);
    postRender = function () { if (ok) { confetti(s.streak >= 3 ? 40 : 22, false); beep("ok"); } else beep("bad"); };
    renderModule(s.id, "quiz", undefined, true);
  }
  function nextQ() {
    quizState.n++; quizState.picked = null; quizState.fresh = true;
    var m = modById(quizState.id), s = quizState;
    if (s.n >= s.qs.length) { finishQuiz(m); var pass = s.score >= Math.ceil(C.passMark * s.qs.length); postRender = function () { if (pass) { confetti(90, true); beep("win"); } else beep("bad"); countUp(); }; }
    renderModule(quizState.id, "quiz");
  }
  function countUp() {
    var el = document.querySelector(".score[data-to]"); if (!el) return;
    var to = parseInt(el.getAttribute("data-to"), 10), tot = el.getAttribute("data-tot"), t0 = null;
    if (reducedMotion) { el.textContent = to + " / " + tot; return; }
    function step(ts) { if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / 900); el.textContent = Math.round(to * p) + " / " + tot; if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  function finishQuiz(m) {
    var s = quizState; if (s.saved) return; s.saved = true;
    var pass = s.score >= Math.ceil(C.passMark * s.qs.length);
    var q = progress.quiz[m.id] || { best: 0, total: s.qs.length, attempts: 0, passed: false };
    q.attempts++; q.total = s.qs.length; q.best = Math.max(q.best, s.score); q.passed = q.passed || pass; q.last = s.score; q.at = nowIso();
    progress.quiz[m.id] = q;
    persist({ module: m.id, title: m.title, score: s.score, total: s.qs.length, passed: pass, at: nowIso() });
  }
  function renderQuizResult(m) {
    var s = quizState, total = s.qs.length, need = Math.ceil(C.passMark * total), pass = s.score >= need, perfect = s.score === total;
    var stars = perfect ? 3 : pass ? 2 : 1, st = "";
    for (var k = 1; k <= 3; k++) st += '<span class="star' + (k <= stars ? " on" : "") + '" style="animation-delay:' + (0.5 + k * 0.25) + 's">★</span>';
    var h = '<div class="card result" style="text-align:center"><div class="stars">' + st + '</div><div class="score ' + (pass ? "pass" : "fail") + '" data-to="' + s.score + '" data-tot="' + total + '">0 / ' + total + "</div><h2>" + (perfect ? "🏆 Perfect score!" : pass ? "🎉 You passed!" : "Almost there! You need " + need + " to pass.") + "</h2>" +
      (s.best >= 3 ? '<p class="streak hot" style="display:inline-block">🔥 Best streak: ' + s.best + " in a row</p>" : "") +
      (pass ? "" : '<p class="muted">Every try makes you stronger. Check the ones you missed and go again 💪</p>');
    if (s.wrong.length) { h += '<div style="text-align:left"><h4>Review the ones you missed</h4>' + s.wrong.map(function (q) { return '<div class="why"><strong>' + esc(q.q) + "</strong><br>✅ " + esc(q.opts[q.a]) + "<br>" + esc(q.w) + "</div>"; }).join("") + "</div>"; }
    h += '<div class="row" style="justify-content:center;margin-top:10px"><button class="btn alt" data-act="startquiz" data-id="' + m.id + '">Try again</button><button class="btn" data-act="tab" data-id="' + m.id + '" data-tab="learn" data-endquiz="1">Back to lessons</button>' + nextModBtn(m, pass) + "</div></div>";
    return h;
  }
  function nextModBtn(m, pass) {
    if (!pass) return "";
    var lid = levelOf(m), ms = levelMods(lid), at = ms.indexOf(m), n = null, i;
    for (i = at + 1; i < ms.length; i++) if (!modDone(ms[i])) { n = ms[i]; break; }
    if (!n) for (i = 0; i < ms.length; i++) if (ms[i] !== m && !modDone(ms[i])) { n = ms[i]; break; }
    if (n) return '<a class="btn" style="text-decoration:none" href="#/m/' + n.id + '">Next module →</a>';
    return '<a class="btn" style="text-decoration:none" href="#/">' + (levelDoneP(lid, progress) ? "🎓 Level complete! Back home" : "Home") + "</a>";
  }

  /* ---- certificate ---- */
  function renderCert(lid) {
    var lv = levelById(lid) || levelById(myLevel), ms = lv ? levelMods(lv.id) : [];
    if (!lv || !levelDoneP(lv.id, progress)) { app.innerHTML = '<div class="card">Finish every module in this level to unlock its certificate. <a href="#/">Back to my training</a></div>'; return; }
    var qs = [], last = "";
    ms.forEach(function (m) { var q = (progress.quiz || {})[m.id]; if (q && q.total) qs.push(q.best / q.total); if (q && q.at && String(q.at) > last) last = q.at; });
    var avg = qs.length ? Math.round(100 * qs.reduce(function (x, y) { return x + y; }, 0) / qs.length) : 0;
    app.innerHTML = '<div class="cert"><div style="font-size:3rem">' + lv.icon + '</div><h1>Certificate of Completion</h1><p>Party Mix Training proudly presents this certificate to</p><div class="nm">' + esc(session.name) + '</div><p>for completing the <strong>' + esc(lv.name) + '</strong> training level (' + ms.length + ' modules) with an average quiz score of <strong>' + avg + '%</strong>.</p><p>' + fmtDate(last) + '</p></div><div class="row noprint" style="margin-top:14px"><button class="btn" data-act="print">🖨️ Print / save as PDF</button><a class="btn alt" style="text-decoration:none" href="#/">Back home</a></div>';
  }

  function refreshAssignments() {
    if (!session) return;
    api("myAssignments", { name: session.name, pin: session.pin }).then(function (r) {
      if (!r || !r.ok) return;
      var n = r.assignments || [], ch = false;
      if (JSON.stringify(n) !== JSON.stringify(assignments)) { assignments = n; lsSet("pm_asg_" + keyOf(session.name), n); ch = true; }
      if (r.level && r.level !== myLevel) { myLevel = r.level; lsSet("pm_level_" + keyOf(session.name), myLevel); ch = true; }
      if (!ch) return;
      searchIndex = null;
      var h = location.hash || "#/";
      if (!quizState && (h === "#/" || h === "#")) route();
    }).catch(function () {});
  }

  /* ---------- editable content (edits are stored in the Google Sheet) ---------- */
  var BASE_MODULES = C.modules.slice();
  var overrides = lsGet("pm_content_over") || {};
  var allModules = [];
  function applyContent() {
    var out = [], seen = {};
    BASE_MODULES.forEach(function (b) { seen[b.id] = 1; var o = overrides[b.id]; out.push(o ? Object.assign({}, b, o) : b); });
    Object.keys(overrides).forEach(function (id) { if (!seen[id]) out.push(Object.assign({ skills: [], lessons: [], quiz: [], videos: [] }, overrides[id])); });
    allModules = out;
    C.modules = out.filter(function (m) { return !m.hidden; });
    searchIndex = null;
  }
  function fetchContent() {
    api("getContent", {}).then(function (r) {
      if (!r || !r.ok) return;
      var a = JSON.stringify(r.modules || {}), b = JSON.stringify(overrides);
      if (a === b) return;
      overrides = r.modules || {}; lsSet("pm_content_over", overrides); applyContent();
      var h = location.hash || "#/";
      if (!quizState && (h === "#/" || h === "#")) route();
    }).catch(function () {});
  }

  /* ---- manager area ---- */
  var mgrPin = null, mgrTab = "team", edit = null, mgrNotice = "";
  function renderManagerLogin(msg) {
    app.innerHTML = '<div class="card login"><h1>Manager</h1><p>See every hire\'s progress and edit the training.</p><div class="field"><label>Manager PIN</label><input type="password" id="mp" autocomplete="off"></div><div class="err">' + esc(msg || "") + '</div><div class="row"><button class="btn" data-act="mgrlogin">Open manager</button><a class="btn alt" style="text-decoration:none" href="#/">Back</a></div>' + (DEMO ? '<p class="muted">Demo mode PIN: demo</p>' : "") + "</div>";
  }
  function loadManager() {
    app.innerHTML = '<div class="card">Loading…</div>';
    api("dashboard", { managerPin: mgrPin }).then(function (r) {
      if (!r || !r.ok) { mgrPin = null; renderManagerLogin((r && r.error) || "Couldn't load"); return; }
      var us = r.users || [];
      us.sort(function (a, b) { return String(b.updated).localeCompare(String(a.updated)); });
      window._pmUsers = us;
      renderManager();
      syncCatalog();
    }).catch(function () { mgrPin = null; renderManagerLogin("Can't reach the server"); });
  }
  /* tell the backend which modules belong to each level, for email reminders */
  function syncCatalog() {
    var cat = { levels: {}, mods: {} };
    levels().forEach(function (L) {
      cat.levels[L.id] = levelMods(L.id).map(function (m) { return m.id; });
    });
    C.modules.forEach(function (m) { cat.mods[m.id] = { t: m.title, n: m.lessons.length }; });
    api("syncCatalog", { managerPin: mgrPin, catalog: cat }).catch(function () { });
  }
  function mtab(k, label) { return '<button class="tab' + (mgrTab === k ? " on" : "") + '" data-act="mgrtab" data-tab="' + k + '">' + label + "</button>"; }
  function renderManager() {
    var y = window.scrollY;
    var h = '<div class="crumbs"><a href="#/">← Back to training</a></div><h1>Manager</h1><div class="tabs">' + mtab("team", "👥 Team") + mtab("activity", "📊 Quiz activity") + mtab("assign", "📌 Assign") + mtab("content", "✏️ Edit training") + "</div>";
    if (mgrNotice) { h += '<div class="tip">' + esc(mgrNotice) + "</div>"; mgrNotice = ""; }
    h += mgrTab === "team" ? teamView() : mgrTab === "activity" ? activityView() : mgrTab === "assign" ? assignView() : (edit ? editView() : contentList());
    app.innerHTML = h;
    window.scrollTo(0, y);
  }

  /* ---- team tab ---- */
  function teamView() {
    var us = window._pmUsers || [], ready = [];
    us.forEach(function (u, i) { var lv = u.level || "retail", nl = nextLevelId(lv); if (nl && levelDoneP(lv, u.progress || {})) ready.push(i); });
    var h = "";
    if (ready.length) {
      h += '<div class="card promo-m"><h3 style="margin-top:0">🎓 Ready for promotion</h3>';
      ready.forEach(function (i) {
        var u = us[i], lv = u.level || "retail", nl = nextLevelId(lv);
        h += '<div class="row" style="align-items:center;justify-content:space-between;margin:8px 0"><span><strong>' + esc(u.name) + "</strong> has finished " + esc(levelName(lv)) + '</span><button class="btn sm" data-act="mgrpromote" data-i="' + i + '" data-to="' + nl + '">Promote to ' + esc(levelName(nl)) + "</button></div>";
      });
      h += "</div>";
    }
    h += '<p class="muted">' + us.length + " hire(s). Tap a name to see detail, change their level, set a new PIN, or remove them. New hires start at Onboarding.</p>" +
      '<div class="card"><h3 style="margin-top:0">✉️ Email reminders</h3><p class="muted">Sent automatically 2 days before a due date, on the day, then every 3 days while overdue. ' + us.filter(function (u) { return !u.email; }).length + ' without an email address (tap a name to add one).</p><button class="btn sm" data-act="mgrremindall">Email everyone with modules to do</button><div id="rm_msg" class="muted" style="margin-top:8px"></div></div>' +
      '<div class="card"><table><tr><th>Name</th><th>Level</th><th>Progress</th><th>Modules</th><th>Avg quiz</th><th>Assigned</th><th>Last active</th></tr>';
    us.forEach(function (u, i) {
      var lv = u.level || "retail", s = statsFor(u.progress || {}, u.assignments, lv), na = (u.assignments || []).length, L = levelById(lv), rdy = ready.indexOf(i) >= 0;
      h += '<tr data-act="mgrdetail" data-i="' + i + '" style="cursor:pointer"><td><strong>' + esc(u.name) + "</strong></td><td>" + (L ? esc(L.icon) + " " + esc(L.name) : esc(lv)) + (rdy ? ' <span class="status prog">⭐ ready</span>' : "") + "</td><td>" + s.percent + "%</td><td>" + s.modulesDone + "/" + s.modulesTotal + "</td><td>" + s.avgQuiz + "%</td><td>" + (na ? na + " extra" + (s.overdue ? ' · <span style="color:#c0392b;font-weight:700">' + s.overdue + " overdue</span>" : "") : "-") + "</td><td>" + fmtDateTime(u.updated) + "</td></tr>";
    });
    h += '</table></div><div id="mgrDetail"></div>' +
      '<div class="card"><h3 style="margin-top:0">Add a hire</h3><div class="row"><div class="field" style="flex:2;min-width:180px"><label>Full name</label><input id="ah_name" type="text"></div><div class="field" style="flex:1;min-width:110px"><label>4-digit PIN</label><input id="ah_pin" type="text" inputmode="numeric" maxlength="4"></div></div><div class="row"><button class="btn sm" data-act="mgraddhire">Add hire</button></div><div class="err" id="ah_msg"></div></div>';
    return h;
  }
  function showDetail(i) {
    var u = window._pmUsers[i], p = u.progress || {}, el = document.getElementById("mgrDetail"), lv = u.level || "retail", nl = nextLevelId(lv);
    var h = '<div class="card"><h2 style="margin-top:0">' + esc(u.name) + "</h2><h4>Level</h4>" +
      '<div class="row" style="align-items:center"><select id="lv_sel" style="max-width:240px">' + levels().map(function (L) { return '<option value="' + L.id + '"' + (L.id === lv ? " selected" : "") + ">" + esc(L.icon) + " " + esc(L.name) + "</option>"; }).join("") + '</select><button class="btn sm" data-act="mgrsetlevel" data-i="' + i + '">Set level</button>' +
      (nl && levelDoneP(lv, p) ? '<button class="btn sm" data-act="mgrpromote" data-i="' + i + '" data-to="' + nl + '">⭐ Promote to ' + esc(levelName(nl)) + "</button>" : "") + '</div><div id="lv_msg" class="muted" style="margin-top:6px">' +
      (nl && !levelDoneP(lv, p) ? "Not finished " + esc(levelName(lv)) + " yet. You can still move them up early if you like." : "") + "</div>" +
      '<table style="margin-top:12px"><tr><th>Module</th><th>Opened</th><th>Lessons read</th><th>Quiz best</th><th>Attempts</th><th>Retakes</th></tr>';
    levels().forEach(function (L) {
      var ms = levelMods(L.id); if (!ms.length) return;
      h += '<tr><td colspan="6" style="background:#eef4fb;font-weight:700">' + esc(L.icon) + " " + esc(L.name) + (L.id === lv ? " · current" : "") + "</td></tr>";
      ms.forEach(function (m) {
        var read = ((p.read || {})[m.id] || []).length, q = (p.quiz || {})[m.id], vw = (p.viewed || {})[m.id];
        h += "<tr><td>" + m.icon + " " + esc(m.title) + "</td><td>" + (vw ? fmtDate(vw.first) : (read || q ? "yes" : "-")) + "</td><td>" + read + "/" + m.lessons.length + "</td><td>" + (q ? q.best + "/" + q.total + (q.passed ? " ✓" : "") : "not taken") + "</td><td>" + (q ? q.attempts : 0) + "</td><td>" + (q ? Math.max(0, q.attempts - 1) : 0) + "</td></tr>";
      });
    });
    h += "</table>";
    var asg = u.assignments || [];
    h += "<h4>Extra modules assigned</h4>";
    if (!asg.length) h += '<p class="muted">Nothing extra assigned. They see the modules for their level. Use the Assign tab to give them a specific module (even from a higher level) with a due date.</p>';
    else {
      h += "<table><tr><th>Module</th><th>Due</th><th>Status</th><th></th></tr>";
      asg.forEach(function (x) {
        var m = modById(x.id); if (!m) return;
        var dn = modDoneP(m, p), od = x.due && !dn && x.due < todayStr();
        h += "<tr><td>" + m.icon + " " + esc(m.title) + "</td><td>" + (x.due ? fmtDue(x.due) : "-") + "</td><td>" + (dn ? "✓ Done" : od ? '<span style="color:#c0392b;font-weight:700">Overdue</span>' : "To do") + '</td><td><button class="btn alt sm" data-act="mgrunassign" data-i="' + i + '" data-id="' + esc(x.id) + '">Remove</button></td></tr>';
      });
      h += "</table>";
    }
    h += '<h4>Email reminders</h4><div class="row"><input id="em_addr" type="email" autocomplete="off" placeholder="name@example.com" value="' + esc(u.email || "") + '" style="max-width:280px"><button class="btn sm" data-act="mgrsetemail" data-i="' + i + '">Save email</button><button class="btn alt sm" data-act="mgrremind" data-i="' + i + '">Send reminder now</button></div><div id="em_msg" class="muted" style="margin-top:8px">' + (u.lastReminder ? "Last reminder sent " + fmtDue(u.lastReminder) : "") + "</div>";
    h += '<h4>PIN</h4><p class="muted">PINs are stored scrambled, so the old one can\'t be shown. Set a new one and tell ' + esc(u.name.split(" ")[0]) + '.</p>' +
      '<div class="row"><input id="np_pin" type="text" inputmode="numeric" maxlength="4" placeholder="New 4-digit PIN" style="max-width:200px"><button class="btn sm" data-act="mgrsetpin" data-i="' + i + '">Set PIN</button><button class="btn alt sm" data-act="mgrdel" data-i="' + i + '">Delete this hire</button></div><div id="np_msg" class="muted" style="margin-top:8px"></div></div>';
    el.innerHTML = h; el.scrollIntoView({ behavior: "smooth" });
  }

  /* ---- quiz activity tab ---- */
  function actInfo(m, p) {
    var v = (p.viewed || {})[m.id], q = (p.quiz || {})[m.id], rd = ((p.read || {})[m.id] || []).length;
    return { viewed: !!(v || rd || q), v: v, q: q, rd: rd };
  }
  function actCell(m, p) {
    var i = actInfo(m, p), q = i.q;
    if (!i.viewed) return '<td title="Not opened yet" style="color:#aab4c0">–</td>';
    if (!q) return '<td title="Opened (' + i.rd + "/" + m.lessons.length + ' lessons read). Quiz not taken yet.">👁</td>';
    var n = q.attempts || 1, tip = "Best " + q.best + "/" + q.total + " · " + n + " attempt" + (n === 1 ? "" : "s") + (n > 1 ? " (" + (n - 1) + " retake" + (n === 2 ? "" : "s") + ")" : "") + (q.passed ? " · passed" : " · not passed yet");
    return '<td title="' + esc(tip) + '"' + (n >= 3 ? ' style="background:#fff4e0"' : "") + ">" + (q.passed ? "✅" : "❌") + " ×" + n + "</td>";
  }
  function activityView() {
    var us = window._pmUsers || [], mods = C.modules;
    var h = '<p class="muted">Who has opened each module, who has taken the quiz, and how many attempts it took. A retake is any attempt after the first.</p>';
    if (!us.length) return h + '<div class="card">No hires yet.</div>';
    h += '<div class="card"><h3 style="margin-top:0">Summary</h3><table><tr><th>Name</th><th>Modules opened</th><th>Quizzes taken</th><th>Quizzes passed</th><th>Total attempts</th><th>Retakes</th><th>Last quiz</th></tr>';
    us.forEach(function (u) {
      var p = u.progress || {}, opened = 0, taken = 0, passed = 0, att = 0, retakes = 0, last = "";
      mods.forEach(function (m) {
        var i = actInfo(m, p); if (i.viewed) opened++;
        if (i.q) { taken++; if (i.q.passed) passed++; att += i.q.attempts || 1; retakes += Math.max(0, (i.q.attempts || 1) - 1); if (i.q.at && String(i.q.at) > last) last = i.q.at; }
      });
      h += "<tr><td><strong>" + esc(u.name) + "</strong></td><td>" + opened + "/" + mods.length + "</td><td>" + taken + "/" + mods.length + "</td><td>" + passed + "/" + mods.length + "</td><td>" + att + "</td><td" + (retakes >= 5 ? ' style="background:#fff4e0;font-weight:700"' : "") + ">" + retakes + "</td><td>" + (last ? fmtDateTime(last) : "-") + "</td></tr>";
    });
    h += '</table></div><div class="card"><h3 style="margin-top:0">Module by module</h3><p class="muted">– not opened · 👁 opened, quiz not taken · ❌ ×n quiz taken n times, not passed yet · ✅ ×n passed after n attempts · amber = 3 or more attempts. Hover (or press and hold) a cell for the score.</p><table class="mx"><tr><th>Name</th>';
    mods.forEach(function (m) { h += '<th title="' + esc(m.title) + '" style="text-align:center">' + esc(m.icon) + "</th>"; });
    h += "</tr>";
    us.forEach(function (u) { h += "<tr><td><strong>" + esc(u.name) + "</strong></td>"; mods.forEach(function (m) { h += actCell(m, u.progress || {}); }); h += "</tr>"; });
    h += '</table></div><div class="card"><h3 style="margin-top:0">Every quiz attempt</h3><div class="row"><select id="act_f" style="max-width:260px"><option value="">All hires</option>';
    us.forEach(function (u) { h += '<option value="' + esc(u.name) + '">' + esc(u.name) + "</option>"; });
    h += '</select></div><div id="actLog" style="margin-top:8px">' + attemptsLogHtml("") + "</div></div>";
    return h;
  }
  function attemptsLogHtml(filter) {
    var at = window._pmAtt;
    if (!at) return '<p class="muted">Loading…</p>';
    var rows = at.filter(function (x) { return !filter || x.name === filter; }).slice(0, 300);
    if (!rows.length) return '<p class="muted">No quiz attempts yet.</p>';
    var out = "<table><tr><th>When</th><th>Hire</th><th>Module</th><th>Score</th><th>Result</th></tr>";
    rows.forEach(function (x) { out += "<tr><td>" + fmtDateTime(x.at) + "</td><td>" + esc(x.name) + "</td><td>" + esc(x.module) + "</td><td>" + x.score + "/" + x.total + "</td><td>" + (x.passed ? "✅ Passed" : "❌ Not passed") + "</td></tr>"; });
    return out + "</table>" + (at.length > 300 ? '<p class="muted">Showing the latest 300.</p>' : "");
  }
  function loadAttempts() {
    api("attempts", { managerPin: mgrPin }).then(function (r) {
      window._pmAtt = r && r.ok ? r.attempts : [];
      var el = document.getElementById("actLog"), f = document.getElementById("act_f");
      if (el) el.innerHTML = attemptsLogHtml(f ? f.value : "");
    }).catch(function () { window._pmAtt = []; var el = document.getElementById("actLog"); if (el) el.innerHTML = '<p class="muted">Couldn\'t load the attempts log.</p>'; });
  }

  /* ---- assign tab ---- */
  function assignView() {
    var us = window._pmUsers || [];
    var h = '<p class="muted">Every hire already sees the modules for their level. Use this to give someone <strong>specific modules</strong> (even from a higher level) with an optional due date. Assigned modules show at the top of their home page and count towards their progress. Assigning again with a new date changes the due date.</p>' +
      '<div class="card"><h3 style="margin-top:0">1. Modules</h3>';
    levels().forEach(function (L) {
      var ms = levelMods(L.id); if (!ms.length) return;
      h += '<div class="row" style="align-items:center;margin:10px 0 4px"><strong>' + esc(L.icon) + " " + esc(L.name) + '</strong><button class="btn alt sm" data-act="asall" data-grp="as_l_' + L.id + '" data-on="1">Select all</button><button class="btn alt sm" data-act="asall" data-grp="as_l_' + L.id + '" data-on="0">Clear</button></div>';
      ms.forEach(function (m) { h += '<label style="display:block;margin:5px 0"><input type="checkbox" class="as_m as_l_' + L.id + '" value="' + esc(m.id) + '"> ' + esc(m.icon) + " " + esc(m.title) + "</label>"; });
    });
    h += '<h3>2. Hires</h3>';
    if (!us.length) h += '<p class="muted">No hires yet. Add one on the Team tab, or wait for them to register.</p>';
    else {
      h += '<div class="row" style="margin-bottom:6px"><button class="btn alt sm" data-act="asall" data-grp="as_u" data-on="1">Everyone</button><button class="btn alt sm" data-act="asall" data-grp="as_u" data-on="0">Clear</button></div>';
      us.forEach(function (u, i) { h += '<label style="display:block;margin:5px 0"><input type="checkbox" class="as_u" value="' + i + '"> ' + esc(u.name) + ' <span class="muted">· ' + esc(levelName(u.level || "retail")) + "</span></label>"; });
    }
    h += '<h3>3. Due date (optional)</h3><input type="date" id="as_due" style="max-width:220px;padding:10px;border:1px solid var(--line);border-radius:10px;font:inherit">' +
      '<div class="row" style="margin-top:14px"><button class="btn" data-act="asgo">Assign</button></div><div id="as_msg" class="muted" style="margin-top:8px"></div></div>';
    return h;
  }

  /* ---- edit training tab ---- */
  function isBase(id) { return BASE_MODULES.some(function (b) { return b.id === id; }); }
  function hasFill(m) { return /\[FILL IN/.test(JSON.stringify([m.lessons, m.quiz])); }
  function contentList() {
    var h = '<p class="muted">Change lessons, quiz questions and videos, and choose which level each module belongs to. Changes go live for hires the next time they open or refresh the site. Anything marked <mark class="fillin">[FILL IN]</mark> is a placeholder for you to complete.</p>';
    levels().forEach(function (L) {
      var ms = allModules.filter(function (m) { return levelOf(m) === L.id; });
      if (!ms.length) return;
      h += "<h3>" + esc(L.icon) + " " + esc(L.name) + "</h3>";
      ms.forEach(function (m) {
        var tags = (overrides[m.id] && isBase(m.id) ? " · ✎ edited" : "") + (!isBase(m.id) ? " · custom module" : "") + (m.hidden ? " · hidden from hires" : "");
        h += '<div class="card" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><div style="flex:1;min-width:200px"><strong>' + esc(m.icon) + " " + esc(m.title) + '</strong><div class="muted">' + m.lessons.length + " lessons · " + m.quiz.length + " quiz questions" + tags + (hasFill(m) ? ' · <mark class="fillin">⚠️ has [FILL IN] to complete</mark>' : "") + '</div></div><button class="btn sm" data-act="edmod" data-id="' + esc(m.id) + '">Edit</button></div>';
      });
    });
    return h + '<div class="row"><button class="btn" data-act="ednew">+ Add a new module</button></div>';
  }
  function draftFrom(m) {
    return JSON.parse(JSON.stringify({ id: m.id, icon: m.icon, title: m.title, blurb: m.blurb || "", level: levelOf(m), hidden: !!m.hidden, lessons: m.lessons || [], skills: m.skills || [], quiz: m.quiz || [], videos: m.videos || [] }));
  }
  function tbar() {
    return '<div class="tbar"><button data-act="fmt" data-cmd="bold"><b>B</b></button><button data-act="fmt" data-cmd="h4">Heading</button><button data-act="fmt" data-cmd="p">Normal</button><button data-act="fmt" data-cmd="ul">• List</button><button data-act="fmt" data-cmd="ol">1. List</button><button data-act="fmt" data-cmd="tip">💡 Tip box</button><button data-act="fmt" data-cmd="src">&lt;/&gt; HTML</button></div>';
  }
  function editView() {
    var d = edit.draft;
    var h = '<div class="crumbs"><button class="tab" data-act="edback">← All modules</button></div><h2>' + (edit.isNew ? "New module" : "Edit: " + esc(d.title)) + '</h2>' +
      '<div class="row noprint"><button class="btn" data-act="edsave">Save changes</button><span class="edmsg muted"></span></div>' +
      '<div class="card"><div class="row"><div class="field" style="flex:0 0 90px"><label>Icon</label><input id="ed_icon" type="text" maxlength="4" value="' + esc(d.icon) + '"></div><div class="field" style="flex:1;min-width:220px"><label>Module title</label><input id="ed_title" type="text" value="' + esc(d.title) + '"></div></div>' +
      '<div class="field"><label>Short description (shown on the home page)</label><input id="ed_blurb" type="text" value="' + esc(d.blurb) + '"></div>' +
      '<div class="field"><label>Level</label><select id="ed_level" style="max-width:260px">' + levels().map(function (L) { return '<option value="' + L.id + '"' + (L.id === d.level ? " selected" : "") + ">" + esc(L.icon) + " " + esc(L.name) + "</option>"; }).join("") + "</select></div>" +
      '<div class="field"><label><input type="checkbox" id="ed_hidden"' + (d.hidden ? " checked" : "") + '> Hide this module from hires</label></div></div>';
    h += "<h3>📖 Lessons</h3>";
    d.lessons.forEach(function (l, i) {
      h += '<div class="card ed lesson"><div class="row" style="justify-content:space-between"><strong>Lesson ' + (i + 1) + '</strong><span><button class="btn alt sm" data-act="lmove" data-i="' + i + '" data-d="-1">↑</button> <button class="btn alt sm" data-act="lmove" data-i="' + i + '" data-d="1">↓</button> <button class="btn alt sm" data-act="ldel" data-i="' + i + '">Delete</button></span></div>' +
        '<div class="field"><label>Lesson title</label><input class="l_title" type="text" value="' + esc(l.title) + '"></div>' + tbar() +
        '<div class="rte" contenteditable="true">' + l.body + '</div><textarea class="l_src" rows="10" style="display:none;font-family:monospace;font-size:.85rem"></textarea></div>';
    });
    h += '<div class="row"><button class="btn alt sm" data-act="ladd">+ Add a lesson</button></div>';
    h += "<h3>🎬 Videos</h3><div class=\"card\"><p class=\"muted\">Paste a link (YouTube, Google Drive) or a file path like <code>assets/videos/name.mp4</code>. Leave the link empty to show \"Ask your trainer\".</p>";
    d.videos.forEach(function (v, i) {
      h += '<div class="row vrow" style="align-items:flex-end"><div class="field" style="flex:1;min-width:150px"><label>Title</label><input class="v_title" type="text" value="' + esc(v.title) + '"></div><div class="field" style="flex:2;min-width:180px"><label>Link or file</label><input class="v_url" type="text" value="' + esc(v.url) + '"></div><button class="btn alt sm" data-act="vdel" data-i="' + i + '" style="margin-bottom:10px">✕</button></div>';
    });
    h += '<button class="btn alt sm" data-act="vadd">+ Add a video</button></div>';
    h += '<h3>🧠 Quiz questions</h3><p class="muted">Tick the circle next to the correct answer. Leave unused answer boxes empty.</p>';
    d.quiz.forEach(function (q, i) {
      var n = Math.max(4, q.o.length), opts = "";
      for (var k = 0; k < n; k++) opts += '<div class="row" style="flex-wrap:nowrap;gap:8px;margin:4px 0"><input type="radio" name="qc' + i + '" value="' + k + '"' + (q.a === k ? " checked" : "") + ' style="width:20px;height:20px;flex:none"><input class="q_opt" type="text" placeholder="Answer ' + (k + 1) + '" value="' + esc(q.o[k] || "") + '"></div>';
      h += '<div class="card ed qcard"><div class="row" style="justify-content:space-between"><strong>Question ' + (i + 1) + '</strong><span><button class="btn alt sm" data-act="qmove" data-i="' + i + '" data-d="-1">↑</button> <button class="btn alt sm" data-act="qmove" data-i="' + i + '" data-d="1">↓</button> <button class="btn alt sm" data-act="qdel" data-i="' + i + '">Delete</button></span></div>' +
        '<div class="field"><label>Question</label><input class="q_q" type="text" value="' + esc(q.q) + '"></div>' + opts +
        '<div class="field"><label>Why it\'s right (shown after they answer)</label><input class="q_w" type="text" value="' + esc(q.w) + '"></div></div>';
    });
    h += '<div class="row"><button class="btn alt sm" data-act="qadd">+ Add a question</button></div>';
    h += '<div class="row noprint" style="margin-top:18px"><button class="btn" data-act="edsave">Save changes</button><span class="edmsg muted"></span></div>';
    if (!edit.isNew) h += '<div class="row" style="margin-top:22px"><button class="btn alt sm" data-act="eddelete">' + (isBase(d.id) ? (overrides[d.id] ? "Reset this module to the original" : "") : "Delete this module") + "</button></div>";
    return h;
  }
  function collectDraft() {
    var d = edit.draft, g = function (id) { var e = document.getElementById(id); return e ? e.value : ""; };
    d.icon = g("ed_icon").trim() || "📘"; d.title = g("ed_title").trim(); d.blurb = g("ed_blurb").trim();
    var hc = document.getElementById("ed_hidden"); d.hidden = !!(hc && hc.checked);
    d.level = g("ed_level") || d.level || "retail";
    d.lessons = [].map.call(document.querySelectorAll(".ed.lesson"), function (card) {
      var rte = card.querySelector(".rte"), src = card.querySelector(".l_src");
      return { title: card.querySelector(".l_title").value.trim(), body: (src.style.display === "none" ? rte.innerHTML : src.value).trim() };
    });
    d.videos = [].map.call(document.querySelectorAll(".vrow"), function (r) { return { title: r.querySelector(".v_title").value.trim(), url: r.querySelector(".v_url").value.trim() }; }).filter(function (v) { return v.title; });
    d.quiz = [].map.call(document.querySelectorAll(".ed.qcard"), function (card) {
      var opts = [], correct = -1, chosen = card.querySelector("input[type=radio]:checked");
      [].forEach.call(card.querySelectorAll(".q_opt"), function (inp, k) {
        var v = inp.value.trim();
        if (v) { if (chosen && parseInt(chosen.value, 10) === k) correct = opts.length; opts.push(v); }
      });
      return { q: card.querySelector(".q_q").value.trim(), o: opts, a: correct, w: card.querySelector(".q_w").value.trim() };
    });
  }
  function validateDraft(d) {
    if (!d.title) return "Please give the module a title.";
    if (!d.lessons.length) return "Add at least one lesson.";
    for (var i = 0; i < d.lessons.length; i++) {
      if (!d.lessons[i].title) return "Lesson " + (i + 1) + " needs a title.";
      if (!strip(d.lessons[i].body)) return "Lesson " + (i + 1) + " is empty.";
    }
    if (!d.quiz.length) return "Add at least one quiz question (hires need it to complete the module).";
    for (var j = 0; j < d.quiz.length; j++) {
      var q = d.quiz[j];
      if (!q.q) return "Question " + (j + 1) + " needs the question text.";
      if (q.o.length < 2) return "Question " + (j + 1) + " needs at least 2 answers.";
      if (q.a < 0) return "Question " + (j + 1) + ": tick the circle next to the correct answer (it must have text).";
    }
    return "";
  }
  function edMsg(text, bad) {
    [].forEach.call(document.querySelectorAll(".edmsg"), function (e) { e.textContent = text; e.style.color = bad ? "#c0392b" : ""; });
  }
  function saveEdit() {
    collectDraft();
    var d = edit.draft, err = validateDraft(d);
    if (err) { edMsg("⚠️ " + err, true); return; }
    edMsg("Saving…");
    var payload = JSON.parse(JSON.stringify(d));
    api("saveModule", { managerPin: mgrPin, module: payload }).then(function (r) {
      if (!r || !r.ok) { edMsg("⚠️ " + ((r && r.error) || "Couldn't save. Try again."), true); return; }
      overrides[payload.id] = payload; lsSet("pm_content_over", overrides); applyContent();
      edit.isNew = false;
      edMsg("✓ Saved. Hires will see this next time they open or refresh the site.");
    }).catch(function () { edMsg("⚠️ Can't reach the server. Check your internet and try again.", true); });
  }
  function doFmt(t) {
    var cmd = t.getAttribute("data-cmd"), card = t.closest(".ed"), rte = card.querySelector(".rte"), src = card.querySelector(".l_src");
    if (cmd === "src") {
      if (src.style.display === "none") { src.value = rte.innerHTML; src.style.display = ""; rte.style.display = "none"; t.textContent = "Visual view"; }
      else { rte.innerHTML = src.value; src.style.display = "none"; rte.style.display = ""; t.textContent = "</> HTML"; }
      return;
    }
    if (rte.style.display === "none") return;
    rte.focus();
    if (cmd === "bold") document.execCommand("bold");
    else if (cmd === "ul") document.execCommand("insertUnorderedList");
    else if (cmd === "ol") document.execCommand("insertOrderedList");
    else if (cmd === "h4") document.execCommand("formatBlock", false, "h4");
    else if (cmd === "p") document.execCommand("formatBlock", false, "p");
    else if (cmd === "tip") { var sel = String(window.getSelection()) || "Tip text"; document.execCommand("insertHTML", false, '<div class="tip">' + esc(sel) + "</div><p><br></p>"); }
  }
  function moveIn(arr, i, d) { var j = i + d; if (j < 0 || j >= arr.length) return; var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }

  /* ---------- router ---------- */
  function route() {
    renderTop();
    var parts = (location.hash || "#/").replace(/^#\/?/, "").split("/");
    if (parts[0] === "manager") { if (mgrPin) loadManager(); else renderManagerLogin(); return; }
    if (!session) { renderLogin(); return; }
    if (!progress) {
      progress = lsGet("pm_progress_" + keyOf(session.name)) || blankProgress();
      ["read", "quiz", "viewed"].forEach(function (k) { if (!progress[k]) progress[k] = {}; });
      myLevel = lsGet("pm_level_" + keyOf(session.name)) || "retail";
    }
    if (!asgLoaded) { asgLoaded = true; assignments = lsGet("pm_asg_" + keyOf(session.name)) || []; refreshAssignments(); }
    if (parts[0] === "m" && parts[1]) {
      if (quizState && quizState.id !== parts[1]) quizState = null;
      if (storyState && storyState.id !== parts[1]) storyState = null;
      if (sceneState && sceneState.id !== parts[1]) { clearTimeout(sceneTimer); sceneState = null; }
      renderModule(parts[1], parts[2], parts[3] != null ? parseInt(parts[3], 10) : undefined);
    }
    else if (parts[0] === "cert") renderCert(parts[1]);
    else renderHome();
    setSync(syncStatus);
  }
  window.addEventListener("hashchange", route);

  /* ---------- swipe + keyboard for story cards ---------- */
  var tx = null, ty = null;
  document.addEventListener("touchstart", function (e) { if (e.target.closest && e.target.closest(".scard") && e.touches.length === 1) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; } else tx = null; }, { passive: true });
  document.addEventListener("touchend", function (e) {
    if (tx == null || !storyState) return; var t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty; tx = null;
    if (Math.abs(dx) > 60 && Math.abs(dy) < 60) storyStep(dx < 0 ? 1 : -1);
  }, { passive: true });
  document.addEventListener("keydown", function (e) {
    if (!storyState || /INPUT|TEXTAREA|SELECT/.test((e.target.tagName || ""))) return;
    if (e.key === "ArrowRight") storyStep(1); else if (e.key === "ArrowLeft") storyStep(-1);
  });

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-act]"); if (!t) return;
    var act = t.getAttribute("data-act"), id = t.getAttribute("data-id");
    if (t.tagName === "INPUT") return;
    switch (act) {
      case "login": doAuth("login"); break;
      case "register": doAuth("register"); break;
      case "logout": logout(); break;
      case "tab": if (t.getAttribute("data-endquiz")) quizState = null; if (!t.getAttribute("data-endquiz") && t.getAttribute("data-tab") !== "quiz") quizState = null; location.hash = "#/m/" + id + "/" + t.getAttribute("data-tab"); break;
      case "read":
        var i = parseInt(t.getAttribute("data-i"), 10), arr = progress.read[id] || [], at = arr.indexOf(i);
        if (at >= 0) arr.splice(at, 1); else arr.push(i);
        progress.read[id] = arr; persist(); renderModule(id, "learn", i); break;
      case "startquiz": startQuiz(id); break;
      case "storyopen": storyState = { id: id, li: parseInt(t.getAttribute("data-i"), 10), ci: 0, dir: 1 }; postRender = function () { beep("pop"); }; renderModule(id, "learn"); break;
      case "sceneopen": var scm = modById(id); sceneState = { id: id, si: parseInt(t.getAttribute("data-i"), 10), i: 0, playing: true, seq: sceneSeq(scm.scenes[parseInt(t.getAttribute("data-i"), 10)]) }; postRender = sceneSchedule; renderModule(id, "learn"); break;
      case "scplay": sceneState.playing = !sceneState.playing; if (sceneState.playing && sceneState.seq[sceneState.i].t === "end") sceneState.i = 0; sceneRefresh(); sceneSchedule(); break;
      case "scnext": sceneGo(1); break;
      case "scprev": sceneGo(-1); break;
      case "screplay": sceneState.i = 0; sceneState.playing = true; sceneRefresh(); sceneSchedule(); break;
      case "sceneexit": sceneClose(); break;
      case "snext": storyStep(1); break;
      case "sprev": storyStep(-1); break;
      case "storyexit": var sid = storyState && storyState.id; storyState = null; if (sid) renderModule(sid, "learn"); break;
      case "snextlesson": storyState = { id: storyState.id, li: storyState.li + 1, ci: 0, dir: 1 }; renderModule(storyState.id, "learn"); break;
      case "storyredo": storyState.ci = 0; storyState.dir = -1; renderModule(storyState.id, "learn"); break;
      case "sound": soundOn = !soundOn; try { localStorage.setItem("pm_sound", soundOn ? "1" : "0"); } catch (e) { } t.textContent = soundOn ? "🔊" : "🔇"; if (soundOn) beep("pop"); break;
      case "answer": answer(parseInt(t.getAttribute("data-i"), 10)); break;
      case "nextq": nextQ(); break;
      case "print": window.print(); break;
      case "mgrlogin": mgrPin = document.getElementById("mp").value.trim(); loadManager(); break;
      case "mgrtab":
        if (edit && mgrTab === "content") collectDraft();
        mgrTab = t.getAttribute("data-tab"); renderManager();
        if (mgrTab === "activity") loadAttempts();
        break;
      case "asall": [].forEach.call(document.querySelectorAll("." + t.getAttribute("data-grp")), function (c) { c.checked = t.getAttribute("data-on") === "1"; }); break;
      case "asgo":
        var mids = [].map.call(document.querySelectorAll(".as_m:checked"), function (c) { return c.value; });
        var anames = [].map.call(document.querySelectorAll(".as_u:checked"), function (c) { return window._pmUsers[parseInt(c.value, 10)].name; });
        var amsg = document.getElementById("as_msg");
        if (!mids.length || !anames.length) { amsg.textContent = "Pick at least one module and one hire."; break; }
        amsg.textContent = "Saving…";
        api("assign", { managerPin: mgrPin, names: anames, moduleIds: mids, due: document.getElementById("as_due").value || "" }).then(function (r) {
          if (r && r.ok) { mgrNotice = "Assigned " + mids.length + " module" + (mids.length === 1 ? "" : "s") + " to " + anames.length + " hire" + (anames.length === 1 ? "" : "s") + ". They'll see it next time they open the site."; loadManager(); }
          else amsg.textContent = (r && r.error) || "Couldn't save";
        });
        break;
      case "mgrunassign":
        var uu = window._pmUsers[parseInt(t.getAttribute("data-i"), 10)];
        api("unassign", { managerPin: mgrPin, name: uu.name, moduleId: id }).then(function (r) { mgrNotice = r && r.ok ? "Assignment removed." : ((r && r.error) || "Couldn't remove"); mgrTab = "team"; loadManager(); });
        break;
      case "mgrpromote":
      case "mgrsetlevel": {
        var lu = window._pmUsers[parseInt(t.getAttribute("data-i"), 10)], lto = act === "mgrpromote" ? t.getAttribute("data-to") : document.getElementById("lv_sel").value;
        api("setLevel", { managerPin: mgrPin, name: lu.name, level: lto }).then(function (r) {
          mgrNotice = r && r.ok ? lu.name + " is now " + levelName(lto) + ". They'll see it next time they open the site." : ((r && r.error) || "Couldn't change the level");
          mgrTab = "team"; loadManager();
        });
        break;
      }
      case "mgrdetail": showDetail(parseInt(t.getAttribute("data-i"), 10)); break;
      case "mgrsetemail": {
        var eu = window._pmUsers[parseInt(t.getAttribute("data-i"), 10)], addr = document.getElementById("em_addr").value.trim(), em = document.getElementById("em_msg");
        em.textContent = "Saving…";
        api("setEmail", { managerPin: mgrPin, name: eu.name, email: addr }).then(function (r) {
          if (r && r.ok) { eu.email = addr; em.textContent = "✓ Saved."; } else em.textContent = (r && r.error) || "Couldn't save";
        });
        break;
      }
      case "mgrremind":
      case "mgrremindall": {
        var one = act === "mgrremind" ? window._pmUsers[parseInt(t.getAttribute("data-i"), 10)] : null;
        var rm = document.getElementById(one ? "em_msg" : "rm_msg");
        if (!confirm(one ? "Email a reminder to " + one.name + " now?" : "Email a reminder now to everyone who has modules to do?")) break;
        rm.textContent = "Sending…";
        api("sendReminders", { managerPin: mgrPin, name: one ? one.name : "" }).then(function (r) {
          rm.textContent = r && r.ok ? "✓ Sent " + r.sent + " email(s)." + (r.skipped ? " " + r.skipped + " already had one today." : "") + (r.noEmail ? " " + r.noEmail + " still need an email address." : "") : ((r && r.error) || "Couldn't send");
        });
        break;
      }
      case "mgrsetpin":
        var su = window._pmUsers[parseInt(t.getAttribute("data-i"), 10)], npv = document.getElementById("np_pin").value.trim(), nm = document.getElementById("np_msg");
        if (!/^\d{4}$/.test(npv)) { nm.textContent = "The PIN must be exactly 4 digits."; break; }
        nm.textContent = "Saving…";
        api("resetPin", { managerPin: mgrPin, name: su.name, newPin: npv }).then(function (r) { nm.textContent = r && r.ok ? "✓ Done. " + su.name + " can now log in with PIN " + npv + "." : ((r && r.error) || "Failed"); });
        break;
      case "mgrdel":
        var du = window._pmUsers[parseInt(t.getAttribute("data-i"), 10)];
        if (confirm("Delete " + du.name + " and all their progress? This cannot be undone.")) api("deleteUser", { managerPin: mgrPin, name: du.name }).then(function (r) { mgrNotice = r && r.ok ? du.name + " was deleted." : ((r && r.error) || "Couldn't delete"); loadManager(); });
        break;
      case "mgraddhire":
        var an = document.getElementById("ah_name").value.trim(), ap = document.getElementById("ah_pin").value.trim(), am = document.getElementById("ah_msg");
        if (an.length < 3 || an.indexOf(" ") < 0) { am.textContent = "Enter first and last name."; break; }
        if (!/^\d{4}$/.test(ap)) { am.textContent = "The PIN must be exactly 4 digits."; break; }
        api("register", { name: an, pin: ap }).then(function (r) { if (r && r.ok) { mgrNotice = an + " added with PIN " + ap + "."; loadManager(); } else am.textContent = (r && r.error) || "Couldn't add"; });
        break;
      case "edmod": var em = allModules.filter(function (m) { return m.id === id; })[0]; edit = { isNew: false, draft: draftFrom(em) }; renderManager(); window.scrollTo(0, 0); break;
      case "ednew": edit = { isNew: true, draft: { id: "m" + Date.now().toString(36), icon: "📘", title: "", blurb: "", hidden: false, level: "retail", lessons: [{ title: "", body: "<p></p>" }], skills: [], quiz: [{ q: "", o: ["", "", "", ""], a: 0, w: "" }], videos: [] } }; renderManager(); window.scrollTo(0, 0); break;
      case "edback": edit = null; renderManager(); break;
      case "edsave": saveEdit(); break;
      case "fmt": doFmt(t); break;
      case "ladd": collectDraft(); edit.draft.lessons.push({ title: "", body: "<p></p>" }); renderManager(); break;
      case "ldel": collectDraft(); if (confirm("Delete this lesson?")) edit.draft.lessons.splice(parseInt(t.getAttribute("data-i"), 10), 1); renderManager(); break;
      case "lmove": collectDraft(); moveIn(edit.draft.lessons, parseInt(t.getAttribute("data-i"), 10), parseInt(t.getAttribute("data-d"), 10)); renderManager(); break;
      case "qadd": collectDraft(); edit.draft.quiz.push({ q: "", o: ["", "", "", ""], a: 0, w: "" }); renderManager(); break;
      case "qdel": collectDraft(); if (confirm("Delete this question?")) edit.draft.quiz.splice(parseInt(t.getAttribute("data-i"), 10), 1); renderManager(); break;
      case "qmove": collectDraft(); moveIn(edit.draft.quiz, parseInt(t.getAttribute("data-i"), 10), parseInt(t.getAttribute("data-d"), 10)); renderManager(); break;
      case "vadd": collectDraft(); edit.draft.videos.push({ title: "", url: "" }); renderManager(); break;
      case "vdel": collectDraft(); edit.draft.videos.splice(parseInt(t.getAttribute("data-i"), 10), 1); renderManager(); break;
      case "eddelete":
        var dm = edit.draft.id, custom = !isBase(dm);
        if (confirm(custom ? "Delete this module for good?" : "Throw away your edits and go back to the original version of this module?")) {
          api("deleteModule", { managerPin: mgrPin, id: dm }).then(function (r) {
            if (r && r.ok) { delete overrides[dm]; lsSet("pm_content_over", overrides); applyContent(); edit = null; mgrNotice = custom ? "Module deleted." : "Module reset to the original."; renderManager(); }
          });
        }
        break;
    }
  });
  document.addEventListener("change", function (e) {
    var t = e.target;
    if (t.id === "act_f") { var lg = document.getElementById("actLog"); if (lg) lg.innerHTML = attemptsLogHtml(t.value); return; }
  });
  document.addEventListener("input", function (e) { if (e.target.id === "searchBox") doSearch(e.target.value); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter") return;
    if (e.target.id === "ln" || e.target.id === "lp") doAuth("login");
    if (e.target.id === "mp") { mgrPin = e.target.value.trim(); loadManager(); }
  });

  document.addEventListener("mousedown", function (e) { if (e.target.closest && e.target.closest('[data-act="fmt"]')) e.preventDefault(); });
  document.addEventListener("paste", function (e) {
    if (!e.target.closest || !e.target.closest(".rte")) return;
    e.preventDefault();
    var txt = (e.clipboardData || window.clipboardData).getData("text/plain");
    document.execCommand("insertText", false, txt);
  });

  applyContent();
  route();
  fetchContent();
})();
