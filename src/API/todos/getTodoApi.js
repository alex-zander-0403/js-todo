import { host } from "../host.js";

export async function getTodos() {
  try {
    const response = await fetch(`${host}.json`, {
      method: "GET",
    });
    if (!response.ok) {
      throw new Error(`Данные не получены. Статус: ${response.status}`);
    }

    const data = await response.json();

    if (data.length === 0) {
      throw new Error("Нет задач");
    }

    const todosArr = Object.keys(data).map((key) => ({
      id: key,
      ...data[key],
    }));

    todosArr.sort((a, b) => a.order - b.order);
    console.log("Данные получены:", todosArr);
    return todosArr;
  } catch (err) {
    // console.error("Ошибка загрузки задач:", err.message);
    throw err;
  } finally {
    overlay.style.display = "none";
  }
}
