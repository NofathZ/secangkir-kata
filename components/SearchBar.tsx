export function SearchBar({
  action,
  placeholder,
  buttonLabel,
  defaultValue = "",
  size = "md",
}: {
  action: string;
  placeholder: string;
  buttonLabel: string;
  defaultValue?: string;
  size?: "md" | "lg";
}) {
  const inputSize = size === "lg" ? "px-5 py-3.5 text-base" : "px-4 py-2.5 text-sm";

  return (
    <form
      action={action}
      method="get"
      role="search"
      className="flex w-full flex-col gap-2 sm:flex-row"
    >
      <label htmlFor="q" className="sr-only">
        {buttonLabel}
      </label>
      <input
        id="q"
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder={placeholder}
        autoComplete="off"
        maxLength={200}
        className={`w-full flex-1 rounded-full border border-zinc-300 bg-white text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 ${inputSize}`}
      />
      <button
        type="submit"
        className={`rounded-full bg-zinc-900 font-medium text-white transition-colors hover:bg-zinc-700 ${inputSize}`}
      >
        {buttonLabel}
      </button>
    </form>
  );
}
