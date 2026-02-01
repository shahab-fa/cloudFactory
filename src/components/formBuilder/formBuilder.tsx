import { InputFieldBuilder } from "../inputFieldBuilder/inputFieldBuilder.js";
import { showDialog } from "../dialog/exportDialog.js";
import { Field } from "../inputFieldBuilder/fieldTypes.js";
import { useForm } from "../../hooks/useForm.js";
import CfButton from "../../shared/ui/CfButton.js";

export const formBuilderState = useForm<Field[]>();

export class FormBuilder {
  private inputFieldBuilder: InputFieldBuilder;
  private containerContent: HTMLElement;

  constructor(
    private container: HTMLElement,
    initialFields: Field[] = [],
  ) {
    Object.assign(this.container.style, {
      border: "1px solid #ccc",
      padding: "0 16px 16px",
      borderRadius: "4px",
    });

    this.containerContent = (
      <div>
        <h2>Construction Panel</h2>
        {(() => {
          const el = <div style={{ marginTop: "16px" }}></div>;
          this.inputFieldBuilder = new InputFieldBuilder(el, initialFields);
          this.inputFieldBuilder.onChange((fields) =>
            formBuilderState.setState(fields),
          );
          return el;
        })()}

        <div style={{ marginTop: "12px", display: "flex", gap: "8px" }}>
          <CfButton text="Update Preview" onClick={() => this.handleUpdate()} />
          <CfButton text="Export JSON" onClick={() => this.handleExport()} />
        </div>
      </div>
    );

    this.container.appendChild(this.containerContent);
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
