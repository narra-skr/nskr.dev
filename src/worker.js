// The site is static. This script exists for one thing: making
// catalogue.nskr.in open the catalogue page at its root. Every other request
// is handed straight to the static assets, unchanged.
//
// The catalogue's own pages are picked by a query string (?d=small), so the
// query is kept and the path is ignored on that hostname.

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.hostname.startsWith("catalogue.")) return env.ASSETS.fetch(request);
    // catalogue.nskr.in/guide is the team-only scoping guide (its own password).
    const page = url.pathname.replace(/\/+$/, "") === "/guide" ? "/catalogue-guide" : "/catalogue";
    return env.ASSETS.fetch(new Request(new URL(page + url.search, url), request));
  },
};
