import { Form } from "./components/form/form.js";
import { Field } from "./components/inputField/fieldTypes.js";

const root = document.getElementById("app");
if (!root) throw new Error("Root element not found");

const initialFields: Field[] = [];

new Form(root, initialFields);
