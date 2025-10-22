const overlay = document.getElementById("overlay");

export function showError(message) {
  const iconType = message === "Нет задач" ? "info" : "error";
  const titleType = message === "Нет задач" ? "Информация" : "Ошибка";
  const textType = message === "Нет задач" ? "Добавьте новые задачи" : message;

  Swal.fire({
    title: titleType,
    text: textType,
    icon: iconType,
    showConfirmButton: true,
  });
}

export function showLoader() {
  overlay.style.display = "flex";
}

export function hideLoader() {
  overlay.style.display = "none";
}
