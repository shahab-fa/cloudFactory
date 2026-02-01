import CfButton from "../../shared/ui/CfButton.js";

export function showDialog(title: string, text: string) {
  const close = () => {
    dialog?.parentElement?.removeChild(dialog);
  };

  const copy = () => {
    navigator.clipboard.writeText(text).then(() => alert("Copied!"));
  };

  const dialog: HTMLElement = (
    <div
      style={{
        position: "fixed",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: "1000",
      }}
      onClick={(e: MouseEvent) => {
        if (e.target === dialog) close();
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "8px",
          width: "400px",
          maxHeight: "60%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h3 style={{ marginBottom: "10px" }}>{title}</h3>
        <div
          style={{
            flex: "1",
            overflowY: "auto",
            border: "1px solid #ccc",
            padding: "10px",
            borderRadius: "4px",
            marginBottom: "10px",
            whiteSpace: "pre-wrap",
          }}
        >
          {text}
        </div>
        <div
          style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}
        >
          {[
            <CfButton text="Copy" onClick={copy} />,
            <CfButton text="Close" onClick={close} />,
          ]}
        </div>
      </div>
    </div>
  );
  document.body.appendChild(dialog);
}
