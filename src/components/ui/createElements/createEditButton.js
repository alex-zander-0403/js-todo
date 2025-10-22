import { editTask } from "../../index.js";

export function createEditButton(item) {
  const editButton = document.createElement("button");
  editButton.classList.add("button-option");
  const editIcon = document.createElement("img");
  editIcon.src = "./assets/icons/square-pen.svg";
  editIcon.title = "редактировать";
  editIcon.alt = "редактировать";
  editButton.append(editIcon);
  editButton.addEventListener("click", () => editTask(item));

  return editButton;
}
