import {
  FormBuilder,
  formBuilderState,
} from "./components/formBuilder/formBuilder.js";
import { FormVisualizer } from "./components/formVisualizer/formVisualizer.js";
import { Field } from "./components/inputFieldBuilder/fieldTypes.js";

const builderRoot = document.getElementById("formBuilder");
const visualizerRoot = document.getElementById("formVisualizer");

if (!builderRoot || !visualizerRoot) throw new Error("Root elements not found");

const initialFields: Field[] = [];

new FormBuilder(builderRoot, initialFields);

formBuilderState.subscribe((data) => {
  new FormVisualizer(visualizerRoot, data);
});
