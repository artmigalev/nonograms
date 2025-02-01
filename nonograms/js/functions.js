// import bootstrap from "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Component, Button } from "./component.js";
import { main } from "./levels/basic.js";

function checkingTable() {
    const cells = document.querySelectorAll(".cell");
    const mapPoints = Array.from(cells).map(
        (cell, i) => cell.classList.contains("active") && i,
    );
    return mapPoints.filter((element) => element !== false);
}

export default checkingTable;

const getLevel = (level) => {
    switch (level) {
        case "basic":
            document.body.appendChild(main.getNode());
            break;
        case "advanced":
            break;
        case "expert":
            break;
        default:
            break;
    }
};

function render(obj) {
    const modal = new Component({ tag: obj.tag });
    function setPropperty(prop) {
        let node;
        if (prop.tag === "button") {
            node = new Button({ tag: "button" });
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
    modal.append(setPropperty(obj));
    return modal;
}

export { getLevel, render };
