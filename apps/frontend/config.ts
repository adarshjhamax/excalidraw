if (!process.env.NEXT_PUBLIC_HTTP_BACKEND_URL) {
  console.error(
    "[config] NEXT_PUBLIC_HTTP_BACKEND_URL is not set. " +
      "API calls will fail. Set this variable in Vercel/env and redeploy.",
  );
}
if (!process.env.NEXT_PUBLIC_WS_BACKEND_URL) {
  console.error(
    "[config] NEXT_PUBLIC_WS_BACKEND_URL is not set. " +
      "WebSocket connections will fail. Set this variable in Vercel/env and redeploy.",
  );
}

export const Http_Backend = process.env.NEXT_PUBLIC_HTTP_BACKEND_URL ?? "";
export const ws_backend = process.env.NEXT_PUBLIC_WS_BACKEND_URL ?? "";
