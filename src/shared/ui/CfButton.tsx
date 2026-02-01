interface Props {
  text: string;
  onClick: () => void;
  options?: {
    className?: string;
    styles?: Partial<CSSStyleDeclaration>;
  };
}

const CfButton = ({ text, onClick, options }: Props) => {
  return (
    <button
      type="button"
      className={options?.className}
      style={options?.styles}
      onClick={onClick}
    >
      {text}
    </button>
  );
};

export default CfButton;
