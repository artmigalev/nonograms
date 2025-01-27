import { Component } from './component.js';
import { TABLE } from './levels/basic.js';

const main = new Component({ tag: 'main', className: 'main' });
console.log('run');
main.append(TABLE);

document.body.appendChild(main.getNode());
window.onload = () => {};
