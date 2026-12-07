// Sirve el Marketing Tool Kit en los subdominios toolkit.* y la guía en el resto.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname.startsWith("toolkit.") && (url.pathname === "/" || url.pathname === "/index.html")) {
      url.pathname = "/toolkit/";
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  },
};
