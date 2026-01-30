import { BaseField, Field, FieldType } from "./fieldTypes.js";

export function createField(type: FieldType): Field {
  const base: BaseField = {
    id: crypto.randomUUID(),
    type,
    label: "",
    required: false,
  };

  if (type === "group") return { ...base, type: "group", children: [] };
  if (type === "number") return { ...base, type: "number" };

  return { ...base, type: "text" };
}
