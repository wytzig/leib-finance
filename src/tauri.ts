/**
 * Thin wrapper around @tauri-apps/api/core invoke.
 * Falls back to a no-op mock when running outside Tauri (plain browser dev).
 */

type InvokeArgs = Record<string, unknown>;

const isTauri = typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function tauriInvoke<T>(cmd: string, args?: InvokeArgs): Promise<T> {
  const { invoke } = await import("@tauri-apps/api/core");
  return invoke<T>(cmd, args);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function mockInvoke<T>(cmd: string, _args?: InvokeArgs): Promise<T> {
  console.warn(`[mock] invoke("${cmd}") — running outside Tauri`);
  if (cmd === "get_entries") return [] as T;
  throw new Error(`"${cmd}" is not available outside the Tauri runtime`);
}

export const invoke: <T>(cmd: string, args?: InvokeArgs) => Promise<T> =
  isTauri ? tauriInvoke : mockInvoke;
