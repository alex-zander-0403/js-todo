import { host } from "../host.js";

export async function editTodo(id, newText) {
  try {
    const response = await fetch(`${host}/${id}.json`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: newText }),
    });
    if (!response.ok) {
      throw new Error(`Задача не отредактирована. Статус: ${response.status}`);
    }

    console.log("Задача отредактирована");
    // loadData();
    return true;
    //
  } catch (err) {
    // console.error(`Ошибка редактирования задачи:, ${err.message}`);
    throw err;
  }
}
