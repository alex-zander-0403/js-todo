import { loadData } from "../index.js";
import { addTodo } from "../../API/index.js";
import { showError } from "../../utils/helpers.js";

// добавление новой todo
export async function addNewTodo(newTaskInput) {
  const newTodoText = newTaskInput.value.trim();
  if (!newTodoText) {
    alert("введите текст новой задачи");
    return;
  }

  const newTodo = {
    text: newTodoText,
    createdAt: Date.now(),
    completed: false,
  };

  try {
    await addTodo(newTodo);
    newTaskInput.value = "";
    await loadData();
  } catch (err) {
    console.error(err.message);
    showError("Не удалось добавить задачу");
  }
}
