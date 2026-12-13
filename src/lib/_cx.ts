// joins truthy class names
export const _cx = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");
