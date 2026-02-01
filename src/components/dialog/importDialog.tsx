import type { Field } from "../inputFieldBuilder/fieldTypes.js";

export async function showImportDialog(): Promise<Field[] | null> {
  const overlay = document.createElement("div");
  Object.assign(overlay.style, {
    position: "fixed",
    inset: "0",
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: "10000",
  });

  const box = document.createElement("div");
  Object.assign(box.style, {
    background: "#fff",
    padding: "16px",
    borderRadius: "8px",
    width: "640px",
    maxWidth: "90%",
    maxHeight: "80%",
    display: "flex",
    flexDirection: "column",
  });

  const title = document.createElement("h3");
  title.textContent = "Import Configuration (JSON)";
  title.style.margin = "0 0 8px 0";

  const textarea = document.createElement("textarea");
  Object.assign(textarea.style, {
    width: "100%",
    height: "240px",
    resize: "vertical",
    fontFamily: "monospace",
    fontSize: "13px",
    marginBottom: "8px",
  });
  textarea.placeholder =
    '[ { "id": "...", "type":"number", "label":"", "required":true, "min": 0 } ]';

  const errorEl = document.createElement("div");
  errorEl.style.color = "red";
  errorEl.style.fontSize = "13px";
  errorEl.style.minHeight = "18px";
  errorEl.style.marginBottom = "8px";

  const btnRow = document.createElement("div");
  Object.assign(btnRow.style, {
    display: "flex",
    gap: "8px",
    justifyContent: "flex-end",
  });

  const importBtn = document.createElement("button");
  importBtn.type = "button";
  importBtn.textContent = "Import";
  importBtn.style.padding = "6px 10px";

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.textContent = "Cancel";
  cancelBtn.style.padding = "6px 10px";

  btnRow.appendChild(cancelBtn);
  btnRow.appendChild(importBtn);

  box.appendChild(title);
  box.appendChild(textarea);
  box.appendChild(errorEl);
  box.appendChild(btnRow);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  return await new Promise((resolve) => {
    const cleanup = () => {
      overlay.remove();
    };

    cancelBtn.addEventListener("click", () => {
      cleanup();
      resolve(null);
    });

    importBtn.addEventListener("click", () => {
      const raw = textarea.value.trim();
      if (!raw) {
        errorEl.textContent = "Please paste JSON configuration.";
        return;
      }
      try {
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
          errorEl.textContent = "JSON must be an array of field objects.";
          return;
        }

        const ok = parsed.every((p) => p && typeof p.type === "string");
        if (!ok) {
          errorEl.textContent =
            "Each item must be an object with a 'type' string.";
          return;
        }
        cleanup();
        resolve(parsed as Field[]);
      } catch (err) {
        errorEl.textContent = "Invalid JSON: " + (err as Error).message;
      }
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        cleanup();
        window.removeEventListener("keydown", onKey);
        resolve(null);
      }
    };
    window.addEventListener("keydown", onKey);
  });
}
