import { InputFieldBuilder } from "./components/input-field.js";
const root = document.getElementById("app");
const builder = new InputFieldBuilder(root, [
    {
        id: crypto.randomUUID(),
        type: "group",
        label: "User Info",
        required: false,
        children: [],
    },
]);
// Expose for debugging in console
// @ts-ignore
window.builder = builder;
