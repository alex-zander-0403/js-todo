import { getTodos } from "../../API/index.js";
import { renderData } from "../index.js";
import { showError, showLoader } from "../../utils/helpers.js";

//
export async function loadData() {
  showLoader();
  try {
    const todos = await getTodos();
    renderData(todos);
  } catch (err) {
    console.error(err.message);
    if (err.message === "Нет задач") {
      showError("Нет задач");
    } else {
      showError("Не удалось загрузить задачи");
    }
  }
}
