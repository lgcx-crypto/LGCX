const publishedPdf = "https://lgcx.pages.dev/LGCX-Whitepaper.pdf";

function unavailable() {
  return new Response(null, { status: 502, headers: { "Cache-Control": "no-store" } });
}

export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    }
    const headers = new Headers();
    for (const name of ["Range", "If-Range", "If-None-Match", "If-Modified-Since", "If-Match", "If-Unmodified-Since"]) {
      if (request.headers.has(name)) headers.set(name, request.headers.get(name));
    }
    let response;
    try {
      response = await fetch(publishedPdf, {
        method: request.method, headers, cache: "no-store", redirect: "manual",
      });
    } catch {
      return unavailable();
    }

    if (response.status === 304) return response;
    if (response.status === 412 || response.status === 416) {
      // Preserve validators and Content-Range without serving an upstream error page.
      const result = new Response(null, { status: response.status, headers: response.headers });
      result.headers.delete("Content-Length");
      result.headers.delete("Content-Encoding");
      return result;
    }
    const type = response.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase();
    if (![200, 206].includes(response.status) || type !== "application/pdf") return unavailable();
    return response;
  },
};
