import { Component } from "./component.js";
import { checkingTable } from "./functions.js";
import { TABLE, data } from "./levels/basic.js";

const BODY = document.body;
const main = new Component({ tag: "main", className: "main" });
main.append(TABLE);

BODY.appendChild(main.getNode());

window.addEventListener("click", () => {
    let winnerCells = data.basic.winnersCells;
    if (checkingTable().length === winnerCells.length) {
        checkingTable().every((_, i, arr) => arr[i] === winnerCells[i])
            ? alert("Отлично! Вы решили нонограмму!")
            : false;
    }
});
