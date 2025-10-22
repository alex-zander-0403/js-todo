import { deleteTodo } from "../../API/index.js";
import { loadData } from "../index.js";
import { showError } from "../../utils/helpers.js";

//
export async function initDelete(item, deleteButton) {
  deleteButton.addEventListener("click", async () => {
    try {
      await deleteTodo(item.id);
      await loadData();
    } catch (err) {
      console.error(err.message);
      showError("Не удалось удалить задачу");
    }
  });
}
