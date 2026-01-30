import { Field, GroupField } from "./fieldTypes.js";

export type RenderFieldFn = (
  field: Field,
  siblings: Field[],
  index: number,
  parent?: GroupField,
) => HTMLElement;

export function renderFieldList(
  fields: Field[],
  renderField: RenderFieldFn,
  parent?: GroupField,
): HTMLElement {
  const wrapper = document.createElement("div");
  wrapper.className = "ifb-field-list";

  fields.forEach((field, index) => {
    const fieldElement = renderField(field, fields, index, parent);
    wrapper.appendChild(fieldElement);
  });

  return wrapper;
}
