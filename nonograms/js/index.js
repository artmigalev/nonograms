import { Component } from "./component.js";
import { TABLE } from "./levels/basic.js";

const BODY = document.body;
const main = new Component({ tag: "main", className: "main" });
// console.log('run')
main.append(TABLE);

BODY.appendChild(main.getNode());
// window.onload = () => {};
