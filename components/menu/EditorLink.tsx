import Link from "next/link";

/**
 * Whether /editor answers on this build: always under `npm run dev`, and in
 * production builds made with NEXT_PUBLIC_ENABLE_EDITOR=1 (both values are
 * inlined at build time, matching the gate in app/editor/layout.tsx).
 */
const EDITOR_REACHABLE =
  process.env.NODE_ENV !== "production" ||
  process.env.NEXT_PUBLIC_ENABLE_EDITOR === "1";

/** "Open editor" pill for the home screen, shown only where /editor works. */
export function EditorLink({ hidden = false }: { hidden?: boolean }) {
  if (!EDITOR_REACHABLE) return null;

  return (
    <Link
      href="/editor"
      prefetch={false}
      className={`glass-pill${hidden ? " glass-pill--hidden" : ""}`}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
    >
      <PencilIcon className="glass-pill__icon" />
      <span className="glass-pill__label">Open editor</span>
    </Link>
  );
}

function PencilIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}
