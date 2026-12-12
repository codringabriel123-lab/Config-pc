import { onRequestPost } from "./functions/api/chat.js";

export default {
  fetch(request, env) {
    if (new URL(request.url).pathname === "/api/chat" && request.method === "POST")
      return onRequestPost({ request, env });
    return env.ASSETS.fetch(request);
  },
};
