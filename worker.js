import { onRequestPost } from "./functions/api/chat.js";

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/chat" && request.method === "POST")
      return onRequestPost({ request, env });
    const res = await env.ASSETS.fetch(request);
    if (!(res.headers.get("content-type") || "").includes("text/html")) return res;
    // adaugă automat extra.js, fără să modifici index.html
    return new HTMLRewriter()
      .on('script[src="extra.js"]', { element: (e) => e.remove() })
      .on("body", { element: (e) => e.append('<script src="/extra.js"></script>', { html: true }) })
      .transform(res);
  },
};
