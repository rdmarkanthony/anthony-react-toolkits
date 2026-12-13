// joins truthy class names
// usage: className={_cx("px-4", active && "active", className)}
export const _cx = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");
