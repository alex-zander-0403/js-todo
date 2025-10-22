import { toogleTodoStatus } from "../../API/index.js";
import { showError } from "../../utils/helpers.js";
import { loadData } from "../index.js";

export function initChangeStatus(item, checkbox) {
  checkbox.addEventListener("change", async () => {
    try {
      await toogleTodoStatus(item.id, checkbox.checked);
      await loadData();
    } catch (err) {
      console.error(err.message);
      showError("Не удалось изменить статус задачи");
    }
  });
}
