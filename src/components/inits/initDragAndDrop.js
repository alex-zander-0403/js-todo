import { updateTodosOrder } from "../index.js";

// DragAndDrop
export function initDragAndDrop(todoEl, item, container) {
  todoEl.draggable = "true";
  todoEl.addEventListener("dragstart", (event) => {
    event.dataTransfer.setData("text/plain", item.id);
    event.currentTarget.classList.add("dragging");
  });

  todoEl.addEventListener("dragover", (event) => {
    event.preventDefault();
    const draggable = document.querySelector(".dragging");
    const overEl = event.currentTarget;

    // определение положения элементов
    if (draggable !== overEl) {
      const rect = overEl.getBoundingClientRect();
      const offset = event.clientY - rect.top;
      if (offset < rect.height / 2) {
        container.insertBefore(draggable, overEl);
      } else {
        container.insertBefore(draggable, overEl.nextSibling);
      }
    }
  });

  todoEl.addEventListener("dragend", (event) => {
    event.currentTarget.classList.remove("dragging");

    updateTodosOrder(container);
  });
}
