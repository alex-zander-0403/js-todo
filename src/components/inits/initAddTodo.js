import { addNewTodo } from "../index.js";

// обертка
export function initAddTodo() {
  //
  const newTaskInput = document.getElementById("task-input");
  const addTaskButton = document.getElementById("add-task-button");

  addTaskButton.addEventListener("click", () => addNewTodo(newTaskInput));

  newTaskInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      addNewTodo(newTaskInput);
    }
  });
}
