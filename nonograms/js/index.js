import { Component } from './component'
import { TABLE } from './levels/basic'

const BODY = document.body
const main = new Component({ tag: 'main', className: 'main' })
// console.log('run')
main.append(TABLE)

BODY.appendChild(main.getNode())
// window.onload = () => {};
