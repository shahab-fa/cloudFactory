import {
  FormBuilder,
  formBuilderState,
} from "./components/formBuilder/formBuilder.js";
import { Field } from "./components/inputFieldBuilder/fieldTypes.js";

const root = document.getElementById("app");
if (!root) throw new Error("Root element not found");

const initialFields: Field[] = [];

new Form(root, initialFields);
