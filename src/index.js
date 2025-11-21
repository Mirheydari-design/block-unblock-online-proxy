import { html } from 'worker-tools/html-response';

const backendUrl = "https://mahdaviat.metafa.ir/api/admin/block/post";
const ADMIN_TOKEN = "v7x4q817c8fo2e1872y8s63l5fpe9izv";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // --- Route #1: Serve the HTML file ---
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return html(await INDEX_HTML);
    }

    // --- Route #2: Forward /post to backend ---
    if (url.pathname === "/post") {
      const body = await request.text();

      const res = await fetch(backendUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Admin-Token": ADMIN_TOKEN
        },
        body
      });

      return res;
    }

    return new Response("Not found", { status: 404 });
  }
};

// Load HTML file at build-time:
const INDEX_HTML = fetch("https://raw.githubusercontent.com/Mirheydari-design/block-unblock-proxy/main/index.html")
  .then(r => r.text());
