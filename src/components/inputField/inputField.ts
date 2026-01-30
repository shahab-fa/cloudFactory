import { Field, GroupField } from "./fieldTypes.js";
import { FieldTree } from "./fieldTree.js";
import { renderField } from "./renderField.js";
import { renderFieldList } from "./renderFieldList.js";
import { createButton } from "../../shared/ui/button.js";

export class InputFieldBuilder {
  private tree: FieldTree;
  private onChangeCallbacks: ((fields: Field[]) => void)[] = [];

  constructor(
    private root: HTMLElement,
    initialFields: Field[] = [],
  ) {
    this.tree = new FieldTree(initialFields);
    this.render();
  }

  // ---------- Public API ----------
  public getValue(): Field[] {
    return this.tree.getValue();
  }

  // ---------- Subscribe to changes in the field structure ----------
  public onChange(callback: (fields: Field[]) => void) {
    this.onChangeCallbacks.push(callback);
  }

  // ---------- Rendering Root ----------
  private render = () => {
    this.root.innerHTML = "";

    const container = document.createElement("div");
    container.className = "ifb-root";

    container.appendChild(
      renderFieldList(this.tree.fields, this.renderFieldBound),
    );

    container.appendChild(this.createAddButtons(this.tree.fields));

    this.root.appendChild(container);
    this.triggerChange();
  };

  private triggerChange() {
    const fields = this.getValue();
    this.onChangeCallbacks.forEach((fn) => fn(fields));
  }

  // ---------- Field Renderer Binding ----------
  private renderFieldBound = (
    field: Field,
    siblings: Field[],
    index: number,
    parent?: GroupField,
  ): HTMLElement => {
    return renderField(
      field,
      siblings,
      index,
      {
        moveUp: () => {
          this.tree.moveUp(siblings, index);
          this.render();
        },
        moveDown: () => {
          this.tree.moveDown(siblings, index);
          this.render();
        },
        delete: () => {
          this.tree.delete(siblings, index);
          this.render();
        },
      },
      (group: GroupField) => {
        const wrapper = document.createElement("div");
        wrapper.style.marginLeft = "16px";
        wrapper.style.marginTop = "8px";

        wrapper.appendChild(
          renderFieldList(group.children, this.renderFieldBound, group),
        );

        wrapper.appendChild(this.createAddButtons(group.children));

        return wrapper;
      },
    );
  };

  // ---------- Add Buttons ----------
  private createAddButtons(target: Field[]): HTMLElement {
    const wrapper = document.createElement("div");
    wrapper.style.marginTop = "8px";
    wrapper.style.display = "flex";
    wrapper.style.gap = "6px";

    wrapper.appendChild(
      createButton("+ Text", () => {
        this.tree.add(target, "text");
        this.render();
      }),
    );

    wrapper.appendChild(
      createButton("+ Number", () => {
        this.tree.add(target, "number");
        this.render();
      }),
    );

    wrapper.appendChild(
      createButton("+ Group", () => {
        this.tree.add(target, "group");
        this.render();
      }),
    );

    return wrapper;
  }
}
