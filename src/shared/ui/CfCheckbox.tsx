interface Props {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}
const CfCheckbox = ({ label, checked, onChange }: Props) => {
  return (
    <label style={{ display: "block", marginTop: "4px" }}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e: Event) =>
          onChange((e.target as HTMLInputElement).checked)
        }
      />
      {label}
    </label>
  );
};
export default CfCheckbox;
