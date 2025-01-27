import { Component } from "../component.js";
async function getData() {
    let response = await fetch("assets/data.json");
    return response.json();
}
const data = await getData();

//-----------       GENERATE TABLE       -----------//

const header = data.basic.header;
const left = data.basic.left;
const TABLE = new Component({ tag: "div", className: "table" });
for (let r = 0; r <= left.length; r++) {
    const row = new Component({ tag: "div", className: "row" });
    for (let c = 0; c <= header.length; c++) {
        const cell = new Component({ tag: "div", className: "cell" });
        cell.addListener("click", () => {
            const cls = cell.node.classList;
            console.log(Array.from(cls));
            if (
                Array.from(cls).every(
                    (element) =>
                        element !== "left-side" && element !== "header",
                )
            ) {
                if (cls.contains("active")) {
                    cell.toggleClass("active");
                    cell.toggleClass("active-double");
                } else if (cls.contains("active-double")) {
                    cell.toggleClass("active-double");
                } else {
                    cell.toggleClass("active");
                }
            } else {
                if (!cls.contains("cell-duplex")) {
                    cell.toggleClass("cross");
                }
            }
        });
        if (r === 0) {
            cell.toggleClass("header");
        }
        if (c === 0 && r > 0) {
            cell.toggleClass("left-side");
            if (Array.isArray(left[r - 1])) {
                cell.toggleClass("cell-duplex");

                left[r - 1].forEach((element) => {
                    const text = new Component({
                        tag: "span",
                        className: "header-text",
                        text: element,
                    });
                    text.addListener("click", () => {
                        text.toggleClass("cross");
                    });
                    cell.append(text);
                });
            } else {
                cell.setText(left[r - 1]);
            }
        }
        if (r === 0 && c > 0) {
            if (Array.isArray(header[c - 1])) {
                cell.toggleClass("cell-duplex");
                header[c - 1].forEach((element) => {
                    const text = new Component({
                        tag: "span",
                        className: "header-text",
                        text: element,
                    });
                    text.addListener("click", () => {
                        text.toggleClass("cross");
                    });
                    cell.append(text);
                });
            } else {
                cell.setText(header[c - 1]);
            }
        }
        row.append(cell);
    }
    TABLE.append(row);
}

export function winnerPoints() {
    const cells = document.querySelectorAll(".cell");
    const mapPoints = Array.from(cells).map(
        (cell, i) => cell.classList.contains("active") && i,
    );
    return mapPoints.filter((element) => element !== false);
}

export { TABLE, header, left, data };
