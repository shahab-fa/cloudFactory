import { InputFieldBuilder } from "../inputFieldBuilder/inputFieldBuilder.js";
import { showDialog } from "../dialog/dialog.js";
import { Field } from "../inputFieldBuilder/fieldTypes.js";
import { useForm } from "../../hooks/useForm.js";
import { createButton } from "../../shared/ui/button.js";

export const formBuilderState = useForm<Field[]>();

export class FormBuilder {
  private inputFieldBuilder: InputFieldBuilder;

  constructor(
    private container: HTMLElement,
    initialFields: Field[] = [],
  ) {
    Object.assign(this.container.style, {
      border: "1px solid #ccc",
      padding: "0 16px 16px",
      borderRadius: "4px",
    });

    const header = document.createElement("h2");
    header.textContent = "Construction Panel";

    const inputContainer = document.createElement("div");
    inputContainer.style.marginTop = "16px";

    this.inputFieldBuilder = new InputFieldBuilder(
      inputContainer,
      initialFields,
    );

    this.inputFieldBuilder.onChange((fields) =>
      formBuilderState.setState(fields),
    );

    const updateBtn = createButton(
      "Update Preview",
      () => this.handleUpdate(),
      {
        styles: { marginTop: "12px" },
      },
    );

    const exportBtn = createButton("Export JSON", () => this.handleExport(), {
      styles: { marginTop: "12px", marginLeft: "8px" },
    });

    this.container.append(header, inputContainer, updateBtn, exportBtn);
  }

  private getFieldsAndSync(): Field[] {
    const fields = this.inputFieldBuilder.getValue();
    formBuilderState.setState(fields);
    return fields;
  }

  private handleUpdate() {
    this.getFieldsAndSync();
  }

  private handleExport() {
    const json = JSON.stringify(this.getFieldsAndSync(), null, 2);
    showDialog("Form Configuration JSON", json);
  }

  public getFields(): Field[] {
    return this.inputFieldBuilder.getValue();
  }
}
