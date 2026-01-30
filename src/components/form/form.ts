import { InputFieldBuilder } from "../inputFieldBuilder/inputFieldBuilder.js";
import { Field } from "../inputFieldBuilder/fieldTypes.js";
import { useForm } from "../../hooks/useForm.js";

export const formState = useForm<Field[]>();

export class Form {
  private inputFieldBuilder: InputFieldBuilder;
  private submitButton: HTMLButtonElement;

  constructor(
    private container: HTMLElement,
    initialFields: Field[] = [],
  ) {
    const header = document.createElement("h2");
    header.textContent = "Build Your Form By Adding Fields Below";
    this.container.appendChild(header);

    const inputContainer = document.createElement("div");
    inputContainer.style.marginTop = "16px";
    this.container.appendChild(inputContainer);

    this.inputFieldBuilder = new InputFieldBuilder(
      inputContainer,
      initialFields,
    );

    this.inputFieldBuilder.onChange((fields) => {
      formState.setState(fields);
    });

    this.submitButton = document.createElement("button");
    this.submitButton.textContent = "Export Form";
    this.submitButton.type = "button";
    this.submitButton.style.marginTop = "12px";
    this.submitButton.onclick = () => this.handleSubmit();

    this.container.appendChild(this.submitButton);
  }

  private handleSubmit(): void {
    const fields = this.inputFieldBuilder.getValue();
    formState.setState(fields);
  }

  // ---------- Public API ----------
  public getFields(): Field[] {
    return this.inputFieldBuilder.getValue();
  }
}
