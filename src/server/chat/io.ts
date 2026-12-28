export class RequestError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export function checkHeaders(req: Request) {
  const origin = req.headers.get("origin");
  const site = req.headers.get("sec-fetch-site");
  const url = new URL(req.url);
  // Next may use a loopback URL internally, so compare the public host as well.
  const host = req.headers.get("host") || url.host;
  const scheme = process.env.VERCEL === "1" || url.protocol === "https:" ? "https:" : "http:";
  if (
    (site && site !== "same-origin" && site !== "none") ||
    (origin && origin !== scheme + "//" + host && !(scheme === "http:" && origin === "https://" + host))
  ) {
    throw new RequestError(403, "Use the portfolio to ask a question.");
  }
  if (
    req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json" ||
    !/^(identity)?$/i.test(req.headers.get("content-encoding") ?? "")
  ) {
    throw new RequestError(415, "Expected a JSON request.");
  }
}

// Stop waiting even if the transport doesn't settle when aborted.
export async function withDeadline<T>(
  parent: AbortSignal,
  ms: number,
  run: (signal: AbortSignal) => Promise<T>
) {
  const controller = new AbortController();
  const stop = () => controller.abort();
  if (parent.aborted) throw new RequestError(408, "Request cancelled.");
  parent.addEventListener("abort", stop, { once: true });
  const timeout = setTimeout(stop, ms);

  const expired = new Promise<never>((_, reject) => {
    controller.signal.addEventListener("abort", () => reject(new RequestError(408, "Request timed out.")), {
      once: true,
    });
  });
  try {
    return await Promise.race([run(controller.signal), expired]);
  } finally {
    clearTimeout(timeout);
    parent.removeEventListener("abort", stop);
  }
}

export async function readJson(input: Request | Response, limit: number, signal: AbortSignal) {
  const reader = input.body?.getReader();
  if (!reader) throw new RequestError(400, "Missing JSON body.");
  const stop = () => {
    void reader.cancel().catch(() => {});
  };
  let bytes = 0;
  let text = "";
  const decoder = new TextDecoder("utf-8", { fatal: true });
  signal.addEventListener("abort", stop, { once: true });
  try {
    if (Number(input.headers.get("content-length")) > limit)
      throw new RequestError(413, "Request too large.");
    while (!signal.aborted) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > limit) throw new RequestError(413, "Request too large.");
      text += decoder.decode(value, { stream: true });
    }
    if (signal.aborted) throw new RequestError(408, "Request cancelled.");
    return JSON.parse(text + decoder.decode());
  } catch (e) {
    stop();
    if (e instanceof RequestError) throw e;
    throw new RequestError(400, "Invalid JSON body.");
  } finally {
    signal.removeEventListener("abort", stop);
    reader.releaseLock();
  }
}
