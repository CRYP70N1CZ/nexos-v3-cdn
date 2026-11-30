(function () {
  var SELF = "https://cdn.jsdelivr.net";
  var CDN = SELF + "/gh/CRYP70N1CZ/nexos-v3-cdn@main/";
  var API = "https://files37.colegiosanmarcel.cl";
  var DYN = ["/owner/", "/nxauth/", "/service/", "/uv/service/", "/wisp/", "/nxaisec/"];
  function route(u) {
    try {
      var url = new URL(u, CDN);
      if (url.origin !== SELF) return u;
      var p = url.pathname;
      for (var i = 0; i < DYN.length; i++) if (p.indexOf(DYN[i]) === 0) return API + p + url.search;
      return CDN + p.replace(/^\//, "") + url.search;
    } catch (e) { return u; }
  }
  var f = window.fetch;
  window.fetch = function (input, init) {
    if (typeof input === "string") input = route(input);
    else if (input && input.url) input = new Request(route(input.url), input);
    return f.call(this, input, init);
  };
  var O = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (m, u) { return O.apply(this, [m, route(u)].concat([].slice.call(arguments, 2))); };
  var WS = window.WebSocket;
  window.WebSocket = function (u, p) { return new WS(route(u), p); };
  window.__route = route;
})();
