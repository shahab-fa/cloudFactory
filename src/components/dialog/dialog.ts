import { createButton } from "../../shared/ui/button.js";

export function showDialog(title: string, text: string) {
  const dialog = document.createElement("div");
  Object.assign(dialog.style, {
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
  });

  const content = document.createElement("div");
  Object.assign(content.style, {
    background: "#fff",
    padding: "20px",
    borderRadius: "8px",
    width: "400px",
    maxHeight: "60%",
    display: "flex",
    flexDirection: "column",
  });

  const titleEl = document.createElement("h3");
  titleEl.innerText = title;
  titleEl.style.marginBottom = "10px";

  const textEl = document.createElement("div");
  textEl.innerText = text;
  Object.assign(textEl.style, {
    flex: "1",
    overflowY: "auto",
    border: "1px solid #ccc",
    padding: "10px",
    borderRadius: "4px",
    marginBottom: "10px",
    whiteSpace: "pre-wrap",
  });

  const buttons = document.createElement("div");
  Object.assign(buttons.style, {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
  });

  const copyBtn = createButton("Copy", () => {
    navigator.clipboard
      .writeText(textEl.innerText)
      .then(() => alert("Copied!"))
      .catch(() => alert("Failed to copy."));
  });

  const closeBtn = createButton("Close", () => {
    document.body.removeChild(dialog);
  });

  buttons.appendChild(copyBtn);
  buttons.appendChild(closeBtn);

  content.appendChild(titleEl);
  content.appendChild(textEl);
  content.appendChild(buttons);
  dialog.appendChild(content);

  dialog.onclick = (e) => {
    if (e.target === dialog) document.body.removeChild(dialog);
  };

  document.body.appendChild(dialog);
}
