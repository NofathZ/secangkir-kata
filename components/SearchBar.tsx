"use client";

import { searchConfig } from "@/lib/config/search";

type SearchBarProps = {
  action: string;
  label: string;
  placeholder: string;
  buttonLabel: string;
  defaultValue?: string;
  variant?: "hero" | "inline";
  hint?: string;
};

export function SearchBar({
  action,
  label,
  placeholder,
  buttonLabel,
  defaultValue = "",
  variant = "inline",
  hint,
}: SearchBarProps) {
  if (variant === "hero") {
    return (
      <form
        action={action}
        method="get"
        role="search"
        className="rounded-[20px] border border-card-edge bg-surface p-5 pb-4 text-left"
      >
        <label
          htmlFor="q"
          className="mb-2 block text-sm font-semibold text-muted"
        >
          {label}
        </label>
        <textarea
          id="q"
          name="q"
          rows={3}
          defaultValue={defaultValue}
          placeholder={placeholder}
          maxLength={searchConfig.maxQueryLength}
          onKeyDown={(event) => {
            if (
              event.key === "Enter" &&
              !event.shiftKey &&
              !event.nativeEvent.isComposing
            ) {
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }
          }}
          className="block w-full resize-none bg-transparent font-serif text-[22px] leading-[1.45] text-ink placeholder:text-muted/70 focus:outline-none"
        />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          {hint ? <span className="text-sm text-muted">{hint}</span> : <span />}
          <button
            type="submit"
            className="inline-flex min-h-12 items-center rounded-full bg-accent px-7 font-semibold text-white transition-colors hover:bg-accent-strong"
          >
            {buttonLabel}
          </button>
        </div>
      </form>
    );
  }

  return (
    <form
      action={action}
      method="get"
      role="search"
      className="flex flex-wrap gap-3"
    >
      <label htmlFor="q" className="sr-only">
        {label}
      </label>
      <input
        id="q"
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder={placeholder}
        autoComplete="off"
        maxLength={searchConfig.maxQueryLength}
        className="min-h-14 min-w-0 flex-1 basis-72 rounded-full border border-edge bg-surface px-6 font-serif text-xl text-ink placeholder:text-muted/70"
      />
      <button
        type="submit"
        className="inline-flex min-h-14 items-center justify-center rounded-full bg-accent px-7 font-semibold text-white transition-colors hover:bg-accent-strong"
      >
        {buttonLabel}
      </button>
    </form>
  );
}
