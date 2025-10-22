// init
import { initChangeStatus, initDelete, initDragAndDrop } from "../index.js";
// domEl
import { downloadButton } from "../index.js";
// helpers
import { hideLoader } from "../../utils/helpers.js";
// ui
import { editTask } from "../index.js";
//createEl
import { createCheckbox } from "./createElements/createCheckbox.js";
import { createText } from "./createElements/createText.js";
import { createTime } from "./createElements/createTime.js";
import { createDeleteButton } from "./createElements/createDeleteButton.js";
import { createEditButton } from "./createElements/createEditButton.js";

export const deleteCompletedButton = document.getElementById(
  "delete-completed-button"
);
export const container = document.getElementById("todos-container");

// -----------------------

// рендер
export function renderData(todos) {
  container.innerHTML = "";

  // проверка на выполненные задачи
  const hasCompleted = todos.some((el) => el.completed);
  deleteCompletedButton.style.display = hasCompleted ? "flex" : "none";

  //
  todos.forEach((item) => {
    const todoEl = document.createElement("div");
    todoEl.classList.add("todo");
    todoEl.setAttribute("data-id", item.id); // новый атрибут - data-id

    const todoElText = createText(item);

    const todoElRightBlock = document.createElement("div");
    todoElRightBlock.classList.add("todoElRightBlock");

    const timeEl = createTime(item);
    const deleteButton = createDeleteButton(item);
    const editButton = createEditButton(item);
    const checkbox = createCheckbox(item);

    todoEl.append(todoElText);
    todoElRightBlock.append(timeEl, deleteButton, editButton, checkbox);
    todoEl.append(todoElRightBlock);
    container.append(todoEl);

    hideLoader();
    downloadButton.style.display = "none";
    // downloadButton.hidden = true;

    initDragAndDrop(todoEl, item, container);
  });
}
