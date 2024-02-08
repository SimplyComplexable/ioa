export const classNames = (...args: Array<string | false | null | undefined>) =>
  args.filter(Boolean).join(" ");
