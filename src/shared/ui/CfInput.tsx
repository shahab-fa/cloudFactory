import CfInputError from "./CfInputError.js";

interface Props {
  label: string;
  value?: string;
  onChange?: (v: string) => void;
  type?: string;
  min?: number;
  max?: number;
  required?: boolean;
  onValidate?: (v: string) => string | null;
}

const CfInput = ({
  label,
  value,
  onChange,
  type = "text",
  min,
  max,
  required = false,
  onValidate,
}: Props) => {
  const inputEl = document.createElement("input");
  inputEl.type = type;
  inputEl.value = value ?? "";

  if (type === "number") {
    if (min !== undefined) inputEl.min = String(min);
    if (max !== undefined) inputEl.max = String(max);
  }

  const errorEl = CfInputError({
    value: inputEl.value,
    onValidate,
    type,
    min,
    max,
    required,
  });

  const errId = `cfinput-error-${Math.random().toString(36).slice(2, 9)}`;
  (errorEl as HTMLElement).id = errId;

  const updateErrorAndStyle = (v: string) => {
    const msg = (errorEl as any).update?.(v) as string | null | undefined;
    inputEl.style.borderColor = msg ? "red" : "";
    if (msg) {
      inputEl.setAttribute("aria-invalid", "true");
      inputEl.setAttribute("aria-describedby", errId);
    } else {
      inputEl.removeAttribute("aria-invalid");
      inputEl.removeAttribute("aria-describedby");
    }
  };

  inputEl.addEventListener("input", (e: Event) => {
    const v = (e.target as HTMLInputElement).value;
    updateErrorAndStyle(v);
    onChange?.(v);
  });

  updateErrorAndStyle(inputEl.value);

  return (
    <label style={{ display: "block", marginTop: "4px" }}>
      <span>{label + ": "}</span>
      {inputEl}
      {errorEl}
    </label>
  ) as HTMLElement;
};

export default CfInput;
