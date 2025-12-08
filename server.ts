import vocabHandler from "./api/index";
import ttsHandler from "./api/tts";
import { join, normalize } from "node:path";
import { stat } from "node:fs/promises";

const publicDir = join(import.meta.dir, "public");

const mimeTypes: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon"
};

function getContentType(pathname: string): string {
  const extension = pathname.slice(pathname.lastIndexOf("."));
  return mimeTypes[extension] ?? "text/plain; charset=utf-8";
}

async function serveStatic(pathname: string): Promise<Response> {
  const relativePath = pathname === "/" ? "/index.html" : pathname;
  const safePath = normalize(relativePath).replace(/^\.\.(\/|\\)/g, "");
  const trimmedPath = safePath.startsWith("/") ? safePath.slice(1) : safePath;
  const filePath = join(publicDir, trimmedPath);

  try {
    await stat(filePath);
    const file = Bun.file(filePath);
    return new Response(file, {
      headers: {
        "Content-Type": getContentType(relativePath)
      }
    });
  } catch {
    return new Response("Not Found", { status: 404 });
  }
}

const server = Bun.serve({
  port: Number(process.env.PORT) || 3000,
  fetch(request) {
    const url = new URL(request.url);
    console.log(`[Server] Incoming request: ${request.method} ${url.pathname}`);

    if (url.pathname === "/api/tts") {
      console.log(`[Server] Routing to TTS handler`);
      return ttsHandler(request);
    }

    if (url.pathname.startsWith("/api")) {
      console.log(`[Server] Routing to API handler`);
      return vocabHandler(request);
    }

    const response = serveStatic(url.pathname);
    response.then(res => {
      if (res.status === 404) {
        console.log(`[Server] 404 Not Found: ${url.pathname}`);
      }
    });
    return response;
  }
});

const host = (server as any).hostname ?? "localhost";
console.log(`AAC dev server running at http://${host}:${server.port}`);
