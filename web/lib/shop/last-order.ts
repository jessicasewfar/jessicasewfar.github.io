// Lets the order page offer the downloads without asking for the email again. Gone when the tab is closed.
const KEY = "jsf-order";

export function rememberOrder(id: string, email: string) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ id, email }));
  } catch {}
}
export function emailFor(id: string): string {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    return saved?.id === id ? String(saved.email) : "";
  } catch {
    return "";
  }
}
