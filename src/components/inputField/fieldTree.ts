import { Field, FieldType } from "./fieldTypes.js";
import { createField } from "./fieldFactory.js";

export class FieldTree {
  constructor(public fields: Field[] = []) {}

  getValue() {
    return this.fields;
  }

  add(target: Field[], type: FieldType) {
    target.push(createField(type));
  }

  delete(target: Field[], index: number) {
    target.splice(index, 1);
  }

  moveUp(target: Field[], index: number) {
    if (index > 0) {
      [target[index - 1], target[index]] = [target[index], target[index - 1]];
    }
  }

  moveDown(target: Field[], index: number) {
    if (index < target.length - 1) {
      [target[index + 1], target[index]] = [target[index], target[index + 1]];
    }
  }
}
