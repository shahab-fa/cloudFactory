type Child = Node | string | number | boolean | null | undefined | Child[];

type Props = {
  [key: string]: any;
  children?: Child;
};

export const Fragment = (props: { children?: Child }) => {
  const frag = document.createDocumentFragment();
  appendChildren(frag, props.children);
  return frag as unknown as HTMLElement;
};

export function h(
  tag: string | ((props: Props) => HTMLElement),
  props: Props | null,
  ...children: Child[]
): HTMLElement {
  props = props || {};

  let actualChildren: Child;
  if (children.length === 0) {
    actualChildren = props.children as Child;
  } else if (children.length === 1) {
    actualChildren = children[0];
  } else {
    actualChildren = children as Child[];
  }

  if (typeof tag === "function") {
    return tag({ ...props, children: actualChildren });
  }

  const el = document.createElement(tag);

  for (const [key, value] of Object.entries(props)) {
    if (key === "children" || value == null || value === false) continue;

    if (key.startsWith("on") && typeof value === "function") {
      const eventName = key.slice(2).toLowerCase();
      el.addEventListener(eventName, value as EventListener);
      continue;
    }

    if (key === "className") {
      el.className = value;
      continue;
    }

    if (key === "style") {
      if (typeof value === "string") el.setAttribute("style", value);
      else if (typeof value === "object") Object.assign(el.style, value);
      continue;
    }

    if (typeof value === "boolean") {
      if (value) el.setAttribute(key, "");
      continue;
    }

    el.setAttribute(key, String(value));
  }

  appendChildren(el, actualChildren);

  return el;
}

function appendChildren(parent: Node, children: Child) {
  if (Array.isArray(children)) {
    // flatten recursively
    children.forEach((child) => appendChildren(parent, child));
    return;
  }

  if (
    children === null ||
    children === undefined ||
    children === false ||
    children === true
  )
    return;

  if (children instanceof Node) {
    parent.appendChild(children);
  } else {
    parent.appendChild(document.createTextNode(String(children)));
  }
}

// aliases for JSX
export { h as jsx, h as jsxs, h as jsxDEV };
