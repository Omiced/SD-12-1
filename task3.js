// Task 3: addUser(first_name, last_name, email)

import { getServerURL } from "./task1.js";

async function addUser(first_name, last_name, email) {
  try {

    // Obtener usuarios
    const response = await fetch(getServerURL() + "/users");

    // Convertir respuesta a JSON
    const users = await response.json();

    // Obtener el id más alto
    const higestId = users.reduce((max, user) => {
      return user.id > max ? user.id : max;
    }, 0);

    // Crear nuevo usuario
    const newUser = {
      id: Number(higestId) + 1,
      first_name: first_name,
      last_name: last_name,
      email: email,
    };

    // Enviar usuario
    const postResponse = await fetch(getServerURL() + "/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    });

    const data = await postResponse.json();

    console.log("User added successfully:", data);

  } catch (error) {
    console.error("Error adding user:", error);
  }
}

export { addUser };