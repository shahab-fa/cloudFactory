import { Field } from "../inputFieldBuilder/fieldTypes.js";
import CfInput from "../../shared/ui/CfInput.js";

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
      return (
        <CfInput
          label={field.label || `New ${field.type} field`}
          onChange={(v) =>
            console.log(
              `Field ${field.id} has required${field.required} and changed to`,
              v,
            )
          }
          type={field.type === "number" ? "number" : "text"}
          min={field.type === "number" ? field.min : undefined}
          max={field.type === "number" ? field.max : undefined}
          required={field.required || false}
        />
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
