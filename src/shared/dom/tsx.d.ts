import { Fragment } from "./dom.js";

declare global {
  namespace JSX {
    type Element = HTMLElement;

    interface IntrinsicElements {
      [elemName: string]: any;
    }

    interface ElementChildrenAttribute {
      children: {};
    }

    interface IntrinsicAttributes {
      key?: any;
    }
  }
}

export { Fragment };
