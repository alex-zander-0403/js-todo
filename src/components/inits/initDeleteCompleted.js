import { deleteCompletedTodos } from "../../API/index.js";
import { showError } from "../../utils/helpers.js";
import { loadData } from "../index.js";

import { container } from "../index.js";
import { deleteCompletedButton } from "../index.js";

// обертка
export function initDeleteCompleted() {
  //
  // удаление всех выполненных задач
  deleteCompletedButton.addEventListener("click", async () => {
    const { isConfirmed } = await Swal.fire({
      title: "Вы уверенны?",
      text: "Удалить все выполненные задачи?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      confirmButtonText: "Удалить",
      cancelButtonColor: "#d33",
      cancelButtonText: "Отмена",
    });

    if (!isConfirmed) {
      return;
    }

    try {
      await deleteCompletedTodos(container);
      await loadData();
    } catch (err) {
      console.error(err.message);
      showError("Не удалось удалить все выполненные задачи");
    }
  });
}
