import { Component } from "../component.js";
import { getDataIndex } from "../functions.js";
async function getData() {
    let response = await fetch("assets/data.json");
    return response.json();
}
const data = await getData();

//-----------       GENERATE TABLE       -----------//

const main = new Component({ tag: "main", className: "main" });
const header = data.basic.header[1];
const left = data.basic.left[1];
const TABLE = new Component({ tag: "div", className: "table" });
for (let r = 0; r <= left.length; r++) {
    const row = new Component({ tag: "div", className: "row" });
    for (let c = 0; c <= header.length; c++) {
        const cell = new Component({ tag: "div", className: "cell" });
        cell.addListener("click", () => {
            const cls = cell.node.classList;

            if (
                Array.from(cls).every(
                    (element) =>
                        element !== "left-side" && element !== "header",
                )
            ) {
                cell.toggleClass("active");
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
main.append(TABLE);
// BODY.appendChild(main.getNode());
export { header, left, data, main };
