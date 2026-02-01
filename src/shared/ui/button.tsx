export function createButton(
  text: string,
  onClick: () => void,
  options?: {
    className?: string;
    styles?: Partial<CSSStyleDeclaration>;
  },
): HTMLButtonElement {
  return (
    <button
      type="button"
      className={options?.className}
      style={options?.styles}
      onClick={onClick}
    >
      {text}
    </button>
  ) as HTMLButtonElement;
}
