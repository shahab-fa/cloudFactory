import { Field } from "../inputFieldBuilder/fieldTypes.js";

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
      fieldset.appendChild(legend);

      field.children.forEach((child) => {
        const childEl = this.renderField(child);
        fieldset.appendChild(childEl);
      });

      return fieldset;
    } else {
      const wrapper = document.createElement("div");
      wrapper.style.marginBottom = "10px";

      const label = document.createElement("label");
      label.htmlFor = field.id;
      label.textContent =
        (field.label || "New Field") + (field.required ? " *" : "");
      wrapper.appendChild(label);

      const input = document.createElement("input");
      input.id = field.id;
      input.name = field.id;
      input.type = field.type;
      input.required = field.required;

      if (field.type === "number" && field.min !== undefined) {
        input.min = field.min.toString();
      }

      input.style.display = "block";
      input.style.marginTop = "4px";

      wrapper.appendChild(input);
      return wrapper;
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
