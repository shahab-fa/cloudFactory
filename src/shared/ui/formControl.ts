export function labeledInput(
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

  const input = document.createElement("input");
  input.type = type;
  input.value = value;
  input.oninput = () => onChange(input.value);

  wrapper.append(span, input);
  return wrapper;
}

export function labeledCheckbox(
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

  wrapper.append(input, " " + label);
  return wrapper;
}
