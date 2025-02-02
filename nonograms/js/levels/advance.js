import { getDataIndex, render } from "../functions.js";

const modalToSelectedLevel = {
    classes: ["modal", "fade"],
    attributes: {
        id: "modalCards",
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
                            text: "choose nonograme".toUpperCase(),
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
                    onClick: (event) => {
                        const index = getDataIndex(event);

                        if (!index === false) {
                            selectNonogram.hide();
                        }
                    },

                    children: [
                        {
                            class: "card",
                            children: {
                                image: {
                                    tag: "img",
                                    class: "card-img-top",
                                    attributes: {
                                        src: "assets/img/img-nonograms/Screenshot 2025-01-29 163934.png",
                                        alt: "nono",
                                    },
                                },
                                body: {
                                    class: "card-body",

                                    child: {
                                        tag: "button",
                                        classes: ["btn", "btn-primary"],
                                        attributes: { type: "button" },
                                        text: "Select",
                                    },
                                },
                            },
                        },
                        {
                            class: "card",
                            children: {
                                image: {
                                    tag: "img",
                                    class: "card-img-top",
                                    attributes: {
                                        src: "assets/img/img-nonograms/Screenshot 2025-01-29 163926.png",
                                        alt: "nono",
                                    },
                                },
                                body: {
                                    class: "card-body",
                                    child: {
                                        tag: "button",
                                        classes: ["btn", "btn-primary"],
                                        attributes: { type: "button" },
                                        text: "Select",
                                    },
                                },
                            },
                        },
                        {
                            class: "card",
                            children: {
                                image: {
                                    tag: "img",
                                    class: "card-img-top",
                                    attributes: {
                                        src: "assets/img/img-nonograms/Screenshot 2025-01-29 163945.png",
                                        alt: "nono",
                                    },
                                },
                                body: {
                                    class: "card-body",
                                    child: {
                                        tag: "button",
                                        classes: ["btn", "btn-primary"],
                                        attributes: { type: "button" },
                                        text: "Select",
                                    },
                                },
                            },
                        },
                        {
                            class: "card",
                            attribute: { style: "width: 18rem;" },
                            children: {
                                image: {
                                    tag: "img",
                                    class: "card-img-top",
                                    attributes: {
                                        src: "assets/img/img-nonograms/Screenshot 2025-01-29 163952.png",
                                        alt: "nono",
                                    },
                                },
                                body: {
                                    class: "card-body",
                                    child: {
                                        tag: "button",
                                        classes: ["btn", "btn-primary"],
                                        attributes: { type: "button" },
                                        text: "Select",
                                    },
                                },
                            },
                        },
                    ],
                },
            },
        },
    },
};
const modalSelectedNonogram = render(modalToSelectedLevel);

document.body.appendChild(modalSelectedNonogram.getNode());
const selectNonogram = new bootstrap.Modal(
    document.getElementById("modalCards"),
);
export { selectNonogram };
