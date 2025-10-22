export function createText(item) {
  const todoElText = document.createElement("p");
  todoElText.textContent = item.text;
  todoElText.style.textDecoration = item.completed ? "line-through" : "none";

  return todoElText;
}
