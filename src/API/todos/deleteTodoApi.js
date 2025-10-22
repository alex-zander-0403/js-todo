import { host } from "../host.js";

export async function deleteTodo(id) {
  try {
    const response = await fetch(`${host}/${id}.json`, { method: "DELETE" });
    if (!response.ok) {
      throw new Error(`Задача не удалена. Статус: ${response.status}`);
    }

    console.log(`Задача ${id} удалена`);
    return true;
    // loadData();
  } catch (err) {
    // console.error(`Ошибка удаления задачи: ${err.message}`);
    throw err;
  }
}
