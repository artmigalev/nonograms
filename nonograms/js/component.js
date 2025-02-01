class Component {
    node = null;
    childNode = [];
    constructor(
        { tag = "div", className = "", text = "", id = "" },
        ...childNode
    ) {
        const node = document.createElement(tag);
        node.className = className;
        node.textContent = text;
        if (id) {
            node.id = id;
        }
        this.node = node;

        if (childNode) {
            this.appendChildren(childNode);
        }
    }

    append(child) {
        this.childNode.push(child);
        this.node.append(child.getNode());
    }
    appendChildren(childNode) {
        childNode.forEach((el) => {
            this.append(el);
        });
    }
    appendClasses(child) {
        child.forEach((cls) => {
            this.node.classList.add(cls);
        });
    }
    getNode() {
        return this.node;
    }
    getChild() {
        return this.childNode;
    }
    setText(content) {
        this.node.textContent = content;
    }
    toggleClass(className) {
        this.node.classList.toggle(className);
    }
    setAttributes(attr, val) {
        arguments.length < 2
            ? Object.entries(attr).forEach((a) => {
                  this.node.setAttribute(a[0], a[1]);
              })
            : this.node.setAttribute(attr, val);
    }
    destroy() {
        this.removeChildren();
        this.node.remove();
    }
    removeChildren() {
        this.childNode.forEach((child) => {
            child.destroy();
        });
        this.childNode.length = 0;
    }
    remove() {
        this.removeChildren();
        this.node.remove();
    }
    addListener(event, listener, options = false) {
        this.node.addEventListener(event, listener, options);
    }
    removeListener(event, listener, options = false) {
        this.node.removeEventListener(event, listener, options);
    }
}
class Button extends Component {
    constructor({ className, text, onClick }) {
        super({ tag: "button", className, text });
        if (onClick) {
            this.onClick = onClick;
            this.addListener("click", this.onClick);
        }
    }

    destroy() {
        this.removeListener("click", this.onClick);
        super.destroy();
    }
}
class Img extends Component {
    constructor({ src, alt, className }) {
        super({ tag: "img", src, className });
        this.alt = alt;
    }
}

export { Component, Button, Img };
