type Subscriber<T> = (data: T) => void;

export function useForm<T>() {
  let state: T | null = null;
  const subscribers: Subscriber<T>[] = [];

  return {
    getState: () => state,
    setState: (newState: T) => {
      state = newState;
      subscribers.forEach((fn) => fn(state!));
    },
    subscribe: (fn: Subscriber<T>) => {
      subscribers.push(fn);
      return () => {
        const index = subscribers.indexOf(fn);
        if (index > -1) subscribers.splice(index, 1);
      };
    },
  };
}
