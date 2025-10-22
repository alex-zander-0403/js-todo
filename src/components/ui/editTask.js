import { editTodo } from "../../API/index.js";
import { loadData } from "../index.js";
import { showError } from "../../utils/helpers.js";

// редактирование todo
export async function editTask(item) {
  const { value: newText } = await Swal.fire({
    title: "Редактирование",
    input: "text",
    inputLabel: "Введите новую задачу",
    inputValue: item.text,
    showCancelButton: true,
    confirmButtonText: "Сохранить",
    cancelButtonText: "Отмена",
    inputValidator: (value) => {
      if (!value) {
        return "Поле не может быть пустым";
      }
    },
  });

  if (newText) {
    try {
      await editTodo(item.id, newText);
      await loadData();
    } catch (err) {
      console.error(err.message);
      showError("Не удалось редактировать задачу");
    }
  }
}
