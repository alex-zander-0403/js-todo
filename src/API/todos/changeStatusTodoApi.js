import { host } from "../host.js";

export async function toogleTodoStatus(id, completed) {
  try {
    const response = await fetch(`${host}/${id}.json`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ completed }),
    });
    if (!response.ok) {
      throw new Error(`Статус задачи не изменен. Статус: ${response.status}`);
    }

    // const data = await response.json();
    console.log(`Статус задачи ${id} изменен`);
    return true;
    // loadData();
  } catch (err) {
    // console.error(`Ошибка изменения статуса задачи: ${err.message}`);
    throw err;
  }
}
