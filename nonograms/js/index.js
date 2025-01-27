import { Component } from "./component.js";
import { TABLE, winnerPoints, data } from "./levels/basic.js";

const BODY = document.body;
const main = new Component({ tag: "main", className: "main" });
// console.log('run')
main.append(TABLE);

BODY.appendChild(main.getNode());

document.querySelector(".contactButton").addEventListener("click", () => {
    console.log(winnerPoints());
});

window.addEventListener("click", () => {
    const winners = data.basic.winnersCells;
    console.log(winners);
    console.log(
        "click",
        winnerPoints(),
        winners,
        winnerPoints().join(",") === winners.join(","),
    );
    if (winnerPoints().join(",") === winners.join(",")) alert("You win!");
});
