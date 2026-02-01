import { Field, GroupField } from "./fieldTypes.js";
import { FieldTree } from "./fieldTree.js";
import { renderField } from "./renderField.js";
import { renderFieldList } from "./renderFieldList.js";
import CfButton from "../../shared/ui/CfButton.js";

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

  public getValue(): Field[] {
    return this.tree.getValue();
  }

  public onChange(callback: (fields: Field[]) => void) {
    this.onChangeCallbacks.push(callback);
  }

  private render = () => {
    this.root.innerHTML = "";

    const container = (
      <div className="ifb-root">
        {renderFieldList(this.tree.fields, this.renderFieldBound)}
        {this.createAddButtons(this.tree.fields)}
      </div>
    ) as HTMLElement;

    this.root.appendChild(container);
    this.triggerChange();
  };

  private triggerChange() {
    const fields = this.getValue();
    this.onChangeCallbacks.forEach((fn) => fn(fields));
  }

  private renderFieldBound = (
    field: Field,
    siblings: Field[],
    index: number,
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
        return (
          <div style={{ marginLeft: "16px", marginTop: "8px" }}>
            {renderFieldList(group.children, this.renderFieldBound, group)}
            {this.createAddButtons(group.children)}
          </div>
        ) as HTMLElement;
      },
    );
  };

  private createAddButtons(target: Field[]): HTMLElement {
    return (
      <div style={{ marginTop: "8px", display: "flex", gap: "6px" }}>
        <CfButton
          text="+ Text"
          onClick={() => {
            this.tree.add(target, "text");
            this.render();
          }}
        />
        <CfButton
          text="+ Number"
          onClick={() => {
            this.tree.add(target, "number");
            this.render();
          }}
        />
        <CfButton
          text="+ Group"
          onClick={() => {
            this.tree.add(target, "group");
            this.render();
          }}
        />
      </div>
    ) as HTMLElement;
  }
}
