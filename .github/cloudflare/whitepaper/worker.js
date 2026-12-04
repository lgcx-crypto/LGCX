const publishedPdf = "https://lgcx.pages.dev/LGCX-Whitepaper.pdf";

export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    }
    const headers = new Headers();
    for (const name of ["Range", "If-Range", "If-None-Match", "If-Modified-Since", "If-Match", "If-Unmodified-Since"]) {
      if (request.headers.has(name)) headers.set(name, request.headers.get(name));
    }
    return fetch(publishedPdf, { method: request.method, headers, cache: "no-store" });
  },
};
