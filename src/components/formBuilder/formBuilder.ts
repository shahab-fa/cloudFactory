import { InputFieldBuilder } from "../inputFieldBuilder/inputFieldBuilder.js";
import { Field } from "../inputFieldBuilder/fieldTypes.js";
import { useForm } from "../../hooks/useForm.js";

export const formBuilderState = useForm<Field[]>();

export class FormBuilder {
  private inputFieldBuilder: InputFieldBuilder;
  private updateButton: HTMLButtonElement;
  private exportButton: HTMLButtonElement;

  constructor(
    private container: HTMLElement,
    initialFields: Field[] = [],
  ) {
    const header = document.createElement("h2");
    header.textContent = "Construction Panel";
    this.container.appendChild(header);
    this.container.style.border = "1px solid #ccc";
    this.container.style.padding = "0 16px 16px 16px";
    this.container.style.borderRadius = "4px";

    const inputContainer = document.createElement("div");
    inputContainer.style.marginTop = "16px";
    this.container.appendChild(inputContainer);

    this.inputFieldBuilder = new InputFieldBuilder(
      inputContainer,
      initialFields,
    );

    this.inputFieldBuilder.onChange((fields) => {
      formBuilderState.setState(fields);
    });

    this.updateButton = document.createElement("button");
    this.updateButton.textContent = "Update Preview";
    this.updateButton.type = "button";
    this.updateButton.style.marginTop = "12px";
    this.updateButton.onclick = () => this.handleUpdate();

    this.exportButton = document.createElement("button");
    this.exportButton.textContent = "Export JSON";
    this.exportButton.type = "button";
    this.exportButton.style.marginTop = "12px";
    this.exportButton.style.marginLeft = "8px";
    this.exportButton.onclick = () => this.handleExport;

    this.container.appendChild(this.updateButton);
    this.container.appendChild(this.exportButton);
  }

  private handleUpdate(): void {
    const fields = this.inputFieldBuilder.getValue();
    formBuilderState.setState(fields);
  }

  private handleExport(): void {
    const fields = this.inputFieldBuilder.getValue();
    const json = JSON.stringify(fields, null, 2);
    alert("Form Configuration JSON:\n" + json);
  }

  // ---------- Public API ----------
  public getFields(): Field[] {
    return this.inputFieldBuilder.getValue();
  }
}
