// Task 4: delUser(number)

import { getServerURL } from "./task1.js";

export async function delUser(id) {
  const url = `${getServerURL()}/users/${String(id)}`;
  const res = await fetch(url, { method: "DELETE" });

  if (res.status === 404) {
    console.log(`No existe el usuario con id=${id}`);
    return null;
  }
  if (!res.ok) throw new Error(`DELETE falló: ${res.status}`);

  const data = await res.json().catch(() => null);
  console.log(data ?? `Usuario ${id} eliminado`);
  return data;
}