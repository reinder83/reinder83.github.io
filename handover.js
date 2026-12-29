// Ferrite Frontier and Satisfactory Planner moved to https://lostgearstudios.com (December 2026).
// Browsers keep saves per address, so this page takes this address's browser storage along: the
// localStorage entries and the planner's IndexedDB workspace go, packed into the address fragment
// (which is never sent to a server), to lostgearstudios.com/import.html. That page adds only what
// the new address does not have yet, then opens the app. Nothing is deleted here, so a failed move
// loses nothing. Other paths (downloads, anything else) just redirect.
(function () {
  var NEW = "https://lostgearstudios.com";
  var path = location.pathname;
  var app = /^\/(ferrite-frontier|satisfactory-planner)(\/|$)/.test(path);
  var direct = NEW + path + location.search + location.hash;
  if (!app) return location.replace(/^\/downloads\//.test(path) ? direct : NEW + "/");
  var DATABASES = ["satisfactory-planner-browser-v1"];
  var LIMIT = 1500000; // characters; browsers accept addresses of about 2 MB

  function go(payload) {
    if (!payload || payload.length > LIMIT) return location.replace(direct);
    location.replace(NEW + "/import.html?to=" + encodeURIComponent(path + location.search) + "#" + payload);
  }
  function toBase64Url(bytes) {
    var binary = "";
    for (var i = 0; i < bytes.length; i += 32768) binary += String.fromCharCode.apply(null, bytes.subarray(i, i + 32768));
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function encode(json) {
    var raw = new TextEncoder().encode(json);
    if (typeof CompressionStream !== "function") return Promise.resolve("j." + toBase64Url(raw));
    return new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("gzip")))
      .arrayBuffer().then(function (buffer) { return "z." + toBase64Url(new Uint8Array(buffer)); });
  }
  // One database as { name, version, stores: { store: [[key, value], ...] } }, or null when this
  // browser does not have it (opening it then would create it, so that upgrade is aborted).
  function readDatabase(name) {
    return new Promise(function (resolve) {
      var missing = false, request;
      try { request = indexedDB.open(name); } catch (e) { return resolve(null); }
      request.onupgradeneeded = function () { missing = true; request.transaction.abort(); };
      request.onerror = function (event) { event.preventDefault(); resolve(null); };
      request.onsuccess = function () {
        var database = request.result, names = Array.prototype.slice.call(database.objectStoreNames);
        if (missing || !names.length) { database.close(); return resolve(null); }
        var result = { name: name, version: database.version, stores: {} }, tx = database.transaction(names, "readonly");
        names.forEach(function (storeName) {
          var store = tx.objectStore(storeName), keys = store.getAllKeys(), values = store.getAll();
          values.onsuccess = function () {
            result.stores[storeName] = keys.result.map(function (key, i) { return [key, values.result[i]]; });
          };
        });
        tx.oncomplete = function () { database.close(); resolve(result); };
        tx.onabort = tx.onerror = function () { database.close(); resolve(null); };
      };
    });
  }
  try {
    var ls = {}, count = 0;
    for (var i = 0; i < localStorage.length; i++) {
      var key = localStorage.key(i);
      ls[key] = localStorage.getItem(key);
      count++;
    }
    Promise.all(DATABASES.map(readDatabase)).then(function (found) {
      var idb = found.filter(Boolean);
      if (!count && !idb.length) return go("");
      return encode(JSON.stringify({ v: 1, ls: ls, idb: idb })).then(go);
    }).catch(function () { go(""); });
  } catch (e) {
    go("");
  }
})();
