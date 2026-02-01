interface Props {
  label: string;
  value?: string;
  onChange: (v: string) => void;
  type?: string;
  min?: number;
  max?: number;
}

const CfInput = ({
  label,
  value,
  onChange,
  type = "text",
  min,
  max,
}: Props) => {
  return (
    <label style={{ display: "block", marginTop: "4px" }}>
      <span>{label + ": "}</span>
      <input
        type={type}
        value={value || ""}
        onInput={(e: Event) => onChange((e.target as HTMLInputElement).value)}
        {...(type === "number"
          ? {
              min: min !== undefined ? min : undefined,
              max: max !== undefined ? max : undefined,
            }
          : {})}
      />
    </label>
  );
};

export default CfInput;
