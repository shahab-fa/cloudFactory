import { Field } from "../inputFieldBuilder/fieldTypes.js";
import { labeledInput } from "../../shared/ui/formControl.js";

export class FormVisualizer {
  private container: HTMLElement;
  private config: Field[];

  constructor(container: HTMLElement, config: Field[]) {
    this.container = container;
    this.config = config;
    this.render();
  }

  private renderField(field: Field): HTMLElement {
    if (field.type === "group") {
      const fieldset = document.createElement("fieldset");
      const legend = document.createElement("legend");
      legend.textContent = field.label || "New Group";
      fieldset.style.borderRadius = "4px";
      fieldset.appendChild(legend);

      field.children.forEach((child) => {
        const childEl = this.renderField(child);
        fieldset.appendChild(childEl);
      });

      return fieldset;
    } else {
      const type = field.type === "number" ? "number" : "text";
      const value = "";
      return labeledInput(
        field.label || "New Field",
        value,
        (v) => {
          console.log(`Field ${field.id} changed to`, v);
        },
        type,
      );
    }
  }

  public render() {
    const header = document.createElement("h2");
    header.textContent = "Preview Panel";

    this.container.innerHTML = "";
    this.container.style.border = "1px solid #ccc";
    this.container.style.marginTop = "16px";
    this.container.style.padding = "0 16px 16px 16px";
    this.container.style.borderRadius = "4px";
    this.container.style.backgroundColor = "#f9f9f9";

    this.container.appendChild(header);

    this.config.forEach((field) => {
      const fieldEl = this.renderField(field);
      this.container.appendChild(fieldEl);
    });
  }
}
