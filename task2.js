// Task 2: listUsers()

import { getServerURL } from "./task1.js";

export async function listUsers() {
  try {
    const res = await fetch(`${getServerURL()}/users`);
    if (!res.ok) {
      console.error(`listUsers() -> HTTP ${res.status} ${res.statusText}`);
      return;
    }
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error("listUsers() -> Error de conexión o fetch:", err?.message || err);
  }
}
