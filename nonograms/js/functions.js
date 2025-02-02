import { Component, Button, Img } from "./component.js";
import { selectNonogram } from "./levels/advance.js";
import { main } from "./levels/basic.js";
import { myModal } from "./modal.js";

function checkingTable() {
    const cells = document.querySelectorAll(".cell");
    const mapPoints = Array.from(cells).map(
        (cell, i) => cell.classList.contains("active") && i,
    );
    return mapPoints.filter((element) => element !== false);
}

export default checkingTable;

const getLevel = (level) => {
    switch (level.toLowerCase()) {
        case "basic":
            myModal.hide();
            document.body.appendChild(main.getNode());

            break;
        case "advanced":
            myModal.hide();

            selectNonogram.show();
            break;
        case "expert":
            break;
        default:
            alert("Такого уровня не существует");
            break;
    }
};

function render(obj) {
    function setPropperty(prop) {
        let node;
        if (prop.tag === "button") {
            node = new Button({ tag: "button" });
        } else if (prop.tag === "img") {
            node = new Img({ tag: "img" });
        } else {
            node = new Component({ tag: prop.tag ? prop.tag : "div" });
        }
        for (let key of Object.keys(prop)) {
            switch (key) {
                case "class":
                    node.toggleClass(prop[key]);
                    break;
                case "classes":
                    node.appendClasses(prop[key]);
                    break;

                case "attribute":
                    node.setAttributes(prop[key]);
                    break;
                case "attributes":
                    node.setAttributes(prop[key]);
                    break;
                case "text":
                    node.setText(prop[key]);
                    break;
                case "onClick":
                    node.addListener("click", prop[key]);
                    break;
                case "child":
                    node.append(setPropperty(prop[key]));
                    break;
                case "children":
                    const child = prop[key];
                    if (Array.isArray(child)) {
                        child.forEach((item) => {
                            node.append(setPropperty(item));
                        });
                    } else {
                        for (let key of Object.keys(child)) {
                            node.append(setPropperty(child[key]));
                        }
                    }
                    break;
                default:
                    break;
            }
        }
        return node;
    }
    const modal = setPropperty(obj);
    return modal;
}

function getDataIndex(event) {
    if (event.target.classList.contains("btn")) {
        const card = event.target.closest(".card");
        const parent = card.parentElement;
        const index = Array.from(parent.children).indexOf(card);
        console.log(index);
        return index + 1;
    }
    return false;
}

export { getLevel, render, getDataIndex };
