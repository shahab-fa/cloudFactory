interface Props {
  message?: string;
  value?: string;
  onValidate?: (value: string) => string | null;
  type?: string;
  min?: number;
  max?: number;
  required?: boolean;
}

const CfInputError = ({
  message,
  value,
  onValidate,
  type = "text",
  min,
  max,
  required = false,
}: Props) => {
  console.log("required", required);
  const compute = (v?: string) =>
    message ??
    (onValidate
      ? onValidate(v ?? value ?? "")
      : validateInput(v ?? value ?? "", type, min, max, required));

  const node = (
    <span
      style={{
        color: "red",
        fontSize: "12px",
        marginTop: "4px",
        display: "block",
      }}
    >
      {compute()}
    </span>
  ) as HTMLElement;

  (node as any).update = (v?: string) => {
    const out = compute(v);
    node.textContent = out ?? "";
    return out;
  };

  return node;
};

export default CfInputError;

export function validateInput(
  value: string,
  type: string,
  min?: number,
  max?: number,
  required = false,
): string | null {
  if (!required) return null;
  if (type === "number") {
    const raw = (value ?? "").toString().trim();
    const num = Number(raw);
    if (Number.isNaN(num)) return "Invalid Type";
    if (min !== undefined && num < min) return "Invalid value";
    if (max !== undefined && num > max) return "Invalid value";
    return null;
  }

  if ((value ?? "").toString().trim() === "") return "Cannot be empty";
  return null;
}
