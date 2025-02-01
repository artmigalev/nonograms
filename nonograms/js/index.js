import { myModal } from "./modal.js";

// import checkingTable from "./functions.js";

export const BODY = document.body;

myModal.show();
window.addEventListener("load", () => {
    console.log("Страница полностью загружена");
});

// window.addEventListener("click", () => {
//     const winnerCells = data.basic.winnersCells;
//     if (checkingTable().length === winnerCells.length) {
//         checkingTable().every((_, i, arr) => arr[i] === winnerCells[i])
//             ? alert("Отлично! Вы решили нонограмму!")
//             : false;
//     }
// });

// export { myModal };
