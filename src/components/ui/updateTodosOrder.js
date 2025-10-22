import { updateTodosOrderOnServer } from "../../API/index.js";
import { showError } from "../../utils/helpers.js";

// изменение порядка задач
export async function updateTodosOrder(container) {
  const todos = Array.from(container.querySelectorAll(".todo"));
  // const todos = [...container.querySelectorAll(".todo")];
  const updatedOrder = todos.map((todo, i) => {
    return {
      id: todo.getAttribute("data-id"),
      order: i + 1,
    };
  });

  try {
    for (const el of updatedOrder) {
      await updateTodosOrderOnServer(el.id, el.order);
    }
  } catch (err) {
    console.error(err.message);
    showError("Не удалось редактировать задачу");
  }
}
