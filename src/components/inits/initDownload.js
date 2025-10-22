import { loadData } from "../index.js";

export const downloadButton = document.getElementById("download-button");

// получение задач
export async function initDownload() {
  downloadButton.addEventListener("click", loadData);
}
