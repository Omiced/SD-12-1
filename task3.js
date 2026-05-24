// Task 3: addUser(first_name, last_name, email)

import { getServerURL } from "./task1.js";

export async function addUser(firstName, lastName, email) {
  const usersUrl = `${getServerURL()}/users`;

  const res = await fetch(usersUrl);
  const users = await res.json();

  const maxId = users.length ? Math.max(...users.map(u => Number(u.id))) : 0;

  const newUser = {
    id: maxId + 1,
    firstName,
    lastName,
    email
  };

  const postRes = await fetch(usersUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newUser)
  });

  const created = await postRes.json();
  console.log(created);
  return created;
}