export function withTimestamp(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;
  descriptor.value = function (...args: any[]) {
    const timestamp = new Date().toISOString().replace("T", " ").split(".")[0];
    args[0] = `[${timestamp}] ${args[0]}`;
    return originalMethod.apply(this, args);
  };
}

export function uppercase(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;
  descriptor.value = function (...args: any[]) {
    args[0] = args[0].toUpperCase();
    return originalMethod.apply(this, args);
  };
}
