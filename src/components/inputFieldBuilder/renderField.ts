import { Field, GroupField } from "./fieldTypes.js";
import { createButton } from "../../shared/ui/button.js";
import { labeledInput, labeledCheckbox } from "../../shared/ui/formControl.js";

interface FieldActions {
  moveUp(): void;
  moveDown(): void;
  delete(): void;
}

export function renderField(
  field: Field,
  siblings: Field[],
  index: number,
  actions: FieldActions,
  renderChildren: (group: GroupField) => HTMLElement,
): HTMLElement {
  const fieldEl = document.createElement("div");
  fieldEl.className = "ifb-field";
  fieldEl.style.border = "1px solid #ccc";
  fieldEl.style.borderRadius = "4px";
  fieldEl.style.padding = "8px";
  fieldEl.style.margin = "6px 0";

  // ---------- Header ----------
  const header = document.createElement("div");
  header.style.display = "flex";
  header.style.gap = "6px";
  header.style.alignItems = "center";

  const typeBadge = document.createElement("strong");
  typeBadge.textContent = field.type.toUpperCase();
  header.appendChild(typeBadge);

  header.appendChild(createButton("↑", actions.moveUp));
  header.appendChild(createButton("↓", actions.moveDown));

  const delBtn = createButton("Delete", actions.delete);
  delBtn.style.marginLeft = "auto";
  header.appendChild(delBtn);

  fieldEl.appendChild(header);

  // ---------- Common Fields ----------
  fieldEl.appendChild(
    labeledInput("Label", field.label, (v) => {
      field.label = v;
    }),
  );

  fieldEl.appendChild(
    labeledCheckbox("Required", field.required, (v) => {
      field.required = v;
    }),
  );

  // ---------- Number Specific ----------
  if (field.type === "number") {
    fieldEl.appendChild(
      labeledInput(
        "Min",
        field.min?.toString() ?? "",
        (v) => {
          field.min = v === "" ? undefined : Number(v);
        },
        "number",
      ),
    );

    fieldEl.appendChild(
      labeledInput(
        "Max",
        field.max?.toString() ?? "",
        (v) => {
          field.max = v === "" ? undefined : Number(v);
        },
        "number",
      ),
    );
  }

  // ---------- Group Children ----------
  if (field.type === "group") {
    const childrenWrapper = document.createElement("div");
    childrenWrapper.style.marginLeft = "16px";
    childrenWrapper.style.marginTop = "8px";

    // Delegate child rendering to parent layer
    childrenWrapper.appendChild(renderChildren(field));

    fieldEl.appendChild(childrenWrapper);
  }

  return fieldEl;
}
