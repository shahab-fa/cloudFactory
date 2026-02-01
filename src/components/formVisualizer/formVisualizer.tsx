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
      return (
        <fieldset style={{ borderRadius: "4px", marginTop: "8px" }}>
          <legend>{field.label || "New Group"}</legend>
          {field.children.map((child) => this.renderField(child))}
        </fieldset>
      );
    } else {
      const type = field.type === "number" ? "number" : "text";
      const value = "";
      return labeledInput(
        field.label || "New Field",
        value,
        (v) => console.log(`Field ${field.id} changed to`, v),
        type,
      );
    }
  }

  public render() {
    this.container.innerHTML = "";
    Object.assign(this.container.style, {
      border: "1px solid #ccc",
      marginTop: "16px",
      padding: "0 16px 16px 16px",
      borderRadius: "4px",
      backgroundColor: "#f9f9f9",
    });

    const visualizerTree = (
      <div>
        <h2>Preview Panel</h2>
        {this.config.map((field) => this.renderField(field))}
      </div>
    );

    this.container.appendChild(visualizerTree);
  }
}
