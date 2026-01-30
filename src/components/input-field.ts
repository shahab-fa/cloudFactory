type FieldType = "text" | "number" | "group";

interface BaseField {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
}

export interface TextField extends BaseField {
  type: "text";
}

export interface NumberField extends BaseField {
  type: "number";
  min?: number;
  max?: number;
}

export interface GroupField extends BaseField {
  type: "group";
  children: Field[];
}

export type Field = TextField | NumberField | GroupField;

export class InputFieldBuilder {
  private root: HTMLElement;
  private fields: Field[];

  constructor(root: HTMLElement, initialFields: Field[] = []) {
    this.root = root;
    this.fields = initialFields;
    this.render();
  }

  // ---------- Public API ----------
  public getValue(): Field[] {
    return this.fields;
  }

  // ---------- Rendering ----------
  private render() {
    this.root.innerHTML = "";
    const container = document.createElement("div");
    //container.className = "ifb-root";

    container.appendChild(this.renderFieldList(this.fields));
    container.appendChild(this.createAddButtons(this.fields));

    this.root.appendChild(container);
  }

  private renderFieldList(fields: Field[], parent?: GroupField): HTMLElement {
    const wrapper = document.createElement("div");
    wrapper.className = "ifb-field-list";

    fields.forEach((field, index) => {
      wrapper.appendChild(this.renderField(field, fields, index, parent));
    });

    return wrapper;
  }

  private renderField(
    field: Field,
    siblings: Field[],
    index: number,
    parent?: GroupField,
  ): HTMLElement {
    const fieldEl = document.createElement("div");
    fieldEl.className = "ifb-field";
    fieldEl.style.border = "1px solid #ccc";
    fieldEl.style.padding = "8px";
    fieldEl.style.margin = "6px 0";

    // --- Header row ---
    const header = document.createElement("div");
    header.style.display = "flex";
    header.style.gap = "6px";
    header.style.alignItems = "center";

    const typeBadge = document.createElement("strong");
    typeBadge.textContent = field.type.toUpperCase();
    header.appendChild(typeBadge);

    // Move Up
    const upBtn = this.button("↑", () => {
      if (index > 0) {
        [siblings[index - 1], siblings[index]] = [
          siblings[index],
          siblings[index - 1],
        ];
        this.render();
      }
    });
    header.appendChild(upBtn);

    // Move Down
    const downBtn = this.button("↓", () => {
      if (index < siblings.length - 1) {
        [siblings[index + 1], siblings[index]] = [
          siblings[index],
          siblings[index + 1],
        ];
        this.render();
      }
    });
    header.appendChild(downBtn);

    // Delete
    const delBtn = this.button("Delete", () => {
      siblings.splice(index, 1);
      this.render();
    });
    delBtn.style.marginLeft = "auto";
    header.appendChild(delBtn);

    fieldEl.appendChild(header);

    // --- Common properties ---
    const labelInput = this.labeledInput("Label", field.label, (v) => {
      field.label = v;
    });
    fieldEl.appendChild(labelInput);

    const requiredCheckbox = this.labeledCheckbox(
      "Required",
      field.required,
      (v) => {
        field.required = v;
      },
    );
    fieldEl.appendChild(requiredCheckbox);

    // --- Type-specific ---
    if (field.type === "number") {
      const minInput = this.labeledInput(
        "Min",
        field.min?.toString() ?? "",
        (v) => {
          field.min = v === "" ? undefined : Number(v);
        },
        "number",
      );
      const maxInput = this.labeledInput(
        "Max",
        field.max?.toString() ?? "",
        (v) => {
          field.max = v === "" ? undefined : Number(v);
        },
        "number",
      );
      fieldEl.appendChild(minInput);
      fieldEl.appendChild(maxInput);
    }

    if (field.type === "group") {
      const childrenContainer = document.createElement("div");
      childrenContainer.style.marginLeft = "16px";
      childrenContainer.style.marginTop = "8px";

      childrenContainer.appendChild(
        this.renderFieldList(field.children, field),
      );
      childrenContainer.appendChild(this.createAddButtons(field.children));

      fieldEl.appendChild(childrenContainer);
    }

    return fieldEl;
  }

  // ---------- Field Creation ----------
  private createAddButtons(targetArray: Field[]): HTMLElement {
    const wrapper = document.createElement("div");
    wrapper.style.marginTop = "8px";
    wrapper.style.display = "flex";
    wrapper.style.gap = "6px";

    wrapper.appendChild(
      this.button("+ Text", () => {
        targetArray.push(this.newField("text"));
        this.render();
      }),
    );

    wrapper.appendChild(
      this.button("+ Number", () => {
        targetArray.push(this.newField("number"));
        this.render();
      }),
    );

    wrapper.appendChild(
      this.button("+ Group", () => {
        targetArray.push(this.newField("group"));
        this.render();
      }),
    );

    return wrapper;
  }

  private newField(type: FieldType): Field {
    const base: BaseField = {
      id: crypto.randomUUID(),
      type,
      label: "",
      required: false,
    };

    if (type === "group") {
      return { ...base, type: "group", children: [] };
    }

    if (type === "number") {
      return { ...base, type: "number" };
    }

    return { ...base, type: "text" };
  }

  // ---------- Helpers ----------
  private labeledInput(
    label: string,
    value: string,
    onChange: (v: string) => void,
    type: string = "text",
  ): HTMLElement {
    const wrapper = document.createElement("label");
    wrapper.style.display = "block";
    wrapper.style.marginTop = "4px";

    const span = document.createElement("span");
    span.textContent = label + ": ";
    wrapper.appendChild(span);

    const input = document.createElement("input");
    input.type = type;
    input.value = value;
    input.oninput = () => onChange(input.value);
    wrapper.appendChild(input);

    return wrapper;
  }

  private labeledCheckbox(
    label: string,
    checked: boolean,
    onChange: (v: boolean) => void,
  ): HTMLElement {
    const wrapper = document.createElement("label");
    wrapper.style.display = "block";
    wrapper.style.marginTop = "4px";

    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = checked;
    input.onchange = () => onChange(input.checked);

    wrapper.appendChild(input);
    wrapper.append(" " + label);

    return wrapper;
  }

  private button(text: string, onClick: () => void): HTMLButtonElement {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = text;
    btn.onclick = onClick;
    return btn;
  }
}
