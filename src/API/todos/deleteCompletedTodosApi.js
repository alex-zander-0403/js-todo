import { host } from "../host.js";

export async function deleteCompletedTodos(container) {
  try {
    const completedTodos = Array.from(
      container.querySelectorAll(".todo")
    ).filter((el) => {
      const checkbox = el.querySelector("input[type=checkbox]");
      return checkbox.checked;
    });

    for (const el of completedTodos) {
      const todoId = el.getAttribute("data-id");
      const deleteResponse = await fetch(`${host}/${todoId}.json`, {
        method: "DELETE",
      });

      if (!deleteResponse.ok) {
        throw new Error(
          `Задача ${todoId} не удалена. Статус: ${deleteResponse.status}`
        );
      }

      console.log(`Задача ${todoId} удалена`);
    }
    return true;
    //
  } catch (err) {
    // console.error(`Ошибка удаления выполненных задач: ${err.message}`);
    throw err;
  }
}
