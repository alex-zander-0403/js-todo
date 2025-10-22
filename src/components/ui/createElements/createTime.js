export function createTime(item) {
  const timeEl = document.createElement("p");
  timeEl.textContent = new Date(item.createdAt).toLocaleDateString("ru-RU", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return timeEl;
}
