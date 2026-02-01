import { Field, GroupField } from "./fieldTypes.js";
import CfButton from "../../shared/ui/CfButton.js";
import CfCheckbox from "../../shared/ui/CfCheckbox.js";
import CfInput from "../../shared/ui/CfInput.js";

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

  header.appendChild(CfButton({ text: "↑", onClick: actions.moveUp }));
  header.appendChild(CfButton({ text: "↓", onClick: actions.moveDown }));

  const delBtn = CfButton({ text: "Delete", onClick: actions.delete });
  delBtn.style.marginLeft = "auto";
  header.appendChild(delBtn);

  fieldEl.appendChild(header);

  // ---------- Common Fields ----------
  fieldEl.appendChild(
    CfInput({
      label: "Label",
      value: field.label,
      onChange: (v) => {
        field.label = v;
      },
    }),
  );

  fieldEl.appendChild(
    CfCheckbox({
      label: "Required",
      checked: field.required || false,
      onChange: (v) => {
        field.required = v;
      },
    }),
  );

  // ---------- Number Specific ----------
  if (field.type === "number") {
    fieldEl.appendChild(
      CfInput({
        label: "Min",
        value: field.min?.toString() ?? "",
        onChange: (v) => {
          field.min = v === "" ? undefined : Number(v);
        },
        type: "number",
      }),
    );

    fieldEl.appendChild(
      CfInput({
        label: "Max",
        value: field.max?.toString() ?? "",
        onChange: (v) => {
          field.max = v === "" ? undefined : Number(v);
        },
        type: "number",
      }),
    );
  }

  // ---------- Group Children ----------
  if (field.type === "group") {
    const childrenWrapper = document.createElement("div");
    childrenWrapper.style.marginLeft = "16px";
    childrenWrapper.style.marginTop = "8px";
    childrenWrapper.appendChild(renderChildren(field));

    fieldEl.appendChild(childrenWrapper);
  }

  return fieldEl;
}
