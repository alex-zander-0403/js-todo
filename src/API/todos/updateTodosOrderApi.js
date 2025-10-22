import { host } from "../host.js";

export async function updateTodosOrderOnServer(todoId, order) {
  try {
    const response = await fetch(`${host}/${todoId}.json`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ order }),
    });

    if (!response.ok) {
      throw new Error(`Порядок задач не обновлен. Статус: ${response.status}`);
    }
  } catch (err) {
    // console.error("Не удалось обновить порядок задач", err.message);
    throw err;
  }
}
