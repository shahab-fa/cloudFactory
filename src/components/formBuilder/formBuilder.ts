import { InputFieldBuilder } from "../inputFieldBuilder/inputFieldBuilder.js";
import { Field } from "../inputFieldBuilder/fieldTypes.js";
import { useForm } from "../../hooks/useForm.js";

export const formBuilderState = useForm<Field[]>();

export class FormBuilder {
  private inputFieldBuilder: InputFieldBuilder;
  private submitButton: HTMLButtonElement;

  constructor(
    private container: HTMLElement,
    initialFields: Field[] = [],
  ) {
    const header = document.createElement("h2");
    header.textContent = "Build Your FormBuilder By Adding Fields Below";
    this.container.appendChild(header);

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

    this.submitButton = document.createElement("button");
    this.submitButton.textContent = "Export FormBuilder";
    this.submitButton.type = "button";
    this.submitButton.style.marginTop = "12px";
    this.submitButton.onclick = () => this.handleSubmit();

    this.container.appendChild(this.submitButton);
  }

  private handleSubmit(): void {
    const fields = this.inputFieldBuilder.getValue();
    formBuilderState.setState(fields);
  }

  // ---------- Public API ----------
  public getFields(): Field[] {
    return this.inputFieldBuilder.getValue();
  }
}
