const events = new Map();

export function subscribe(eventName, callback) {
  if (!events.has(eventName)) events.set(eventName, new Set());
  events.get(eventName).add(callback);

  return () => unsubscribe(eventName, callback);
}

export function emit(eventName, payload) {
  events.get(eventName)?.forEach((callback) => callback(payload));
}

export function unsubscribe(eventName, callback) {
  const listeners = events.get(eventName);
  if (!listeners) return;
  listeners.delete(callback);
  if (listeners.size === 0) events.delete(eventName);
}
