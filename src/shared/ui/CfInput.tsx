interface Props {
  label: string;
  value?: string;
  onChange: (v: string) => void;
  type?: string;
}

const CfInput = ({ label, value, onChange, type = "text" }: Props) => {
  return (
    <label style={{ display: "block", marginTop: "4px" }}>
      <span>{label + ": "}</span>
      <input
        type={type}
        value={value || ""}
        onInput={(e: Event) => onChange((e.target as HTMLInputElement).value)}
      />
    </label>
  );
};

export default CfInput;
