import "../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js";
import { render } from "./functions.js";

const firstModal = {
    classes: ["modal", "fade"],
    attributes: {
        id: "myModal",
        tabindex: "-1",
        "data-bs-backdrop": "static",
        "aria-labelledby": "exampleModalLabel",
        "aria-hidden": "true",
        "data-bs-keyboard": "false",
    },
    child: {
        classes: ["modal-dialog", "modal-dialog-centered"],
        child: {
            class: "modal-content",
            children: {
                header: {
                    class: "modal-header",
                    children: [
                        {
                            tag: "h5",
                            class: "modal-title",
                            attribute: { id: "exampleModalLabel" },
                            text: "welcome",
                        },
                        {
                            tag: "button",
                            class: "btn-close",
                            attributes: {
                                type: "button",
                                "data-bs-dismiss": "modal",
                                "aria-label": "Close",
                            },
                        },
                    ],
                },
                body: {
                    class: "modal-body",
                    child: {
                        class: "dropdown",
                        children: {
                            button: {
                                tag: "button",
                                classes: [
                                    "btn",
                                    "btn-secondary",
                                    "dropdown-toggle",
                                ],
                                attributes: {
                                    type: "button",
                                    id: "dropdownMenu2",
                                    "data-bs-toggle": "dropdown",
                                    "aria-expanded": "false",
                                },
                                text: "Select",
                            },
                            list: {
                                tag: "ul",
                                class: "dropdown-menu",
                                attribute: {
                                    "aria-labelledby": "dropdownMenu2",
                                },
                                children: [
                                    {
                                        tag: "li",
                                        child: {
                                            tag: "button",
                                            class: "dropdown-item",
                                            attribute: { type: "button" },
                                            text: "Basic",
                                            onClick: () => {
                                                myModal.hide();
                                            },
                                        },
                                    },
                                    {
                                        tag: "li",
                                        child: {
                                            tag: "button",
                                            class: "dropdown-item",
                                            text: "Advanced",
                                            attribute: { type: "button" },
                                            onClick: () => {
                                                myModal.hide();
                                            },
                                        },
                                    },
                                    {
                                        tag: "li",
                                        child: {
                                            tag: "button",
                                            class: "dropdown-item",
                                            text: "Basic",

                                            attribute: { type: "button" },

                                            onClick: () => {
                                                myModal.hide();
                                            },
                                        },
                                    },
                                ],
                            },
                        },
                    },
                },
                footer: {
                    class: "modal-footer",
                    children: [
                        {
                            tag: "button",
                            classes: ["btn", "btn-secondary"],
                            text: "Close",
                        },
                        {
                            tag: "button",
                            classes: ["btn", "btn-primary"],
                            text: "Start".toUpperCase(),
                            onClick: () => {
                                myModal.hide();
                            },
                        },
                    ],
                },
            },
        },
    },
};
document.body.appendChild(render(firstModal).getNode());

const myModal = new bootstrap.Modal(document.getElementById("myModal"));

export { myModal };
