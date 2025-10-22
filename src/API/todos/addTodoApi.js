import { host } from "../host.js";

export async function addTodo(newTodo) {
  try {
    const response = await fetch(`${host}.json`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newTodo),
    });

    if (!response.ok) {
      throw new Error(`Задача не создана. Статус: ${response.status}`);
    }

    const data = await response.json();
    console.log("Задача создана", data);
    return true;
  } catch (err) {
    // console.error(`Ошибка добавления задачи: ${err.message}`);
    throw err;
  }
}
