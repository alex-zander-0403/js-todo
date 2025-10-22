import { initDelete } from "../../index.js";

export function createDeleteButton(item) {
  const deleteButton = document.createElement("button");
  deleteButton.classList.add("button-option");
  const deleteIcon = document.createElement("img");
  deleteIcon.src = "./assets/icons/trash.svg";
  deleteIcon.title = "удалить";
  deleteIcon.alt = "удалить";
  deleteButton.append(deleteIcon);
  initDelete(item, deleteButton);

  return deleteButton;
}
