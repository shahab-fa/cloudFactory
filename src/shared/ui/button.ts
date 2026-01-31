export function createButton(
  text: string,
  onClick: () => void,
  options?: {
    className?: string;
    styles?: Partial<CSSStyleDeclaration>;
  },
): HTMLButtonElement {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = text;
  btn.onclick = onClick;

  if (options?.className) btn.className = options.className;
  if (options?.styles) Object.assign(btn.style, options.styles);

  return btn;
}
