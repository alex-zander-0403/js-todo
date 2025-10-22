import { initChangeStatus } from "../../index.js";

export function createCheckbox(item) {
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = item.completed;
  initChangeStatus(item, checkbox);

  return checkbox;
}
