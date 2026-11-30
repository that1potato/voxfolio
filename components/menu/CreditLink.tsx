import { site } from "@/site.config";

const VOXFOLIO_REPO_URL = "https://github.com/that1potato/voxfolio";

/**
 * Small "made with voxfolio" link in the corner of the home screen.
 * Turn it off with `credit: false` in site.config.ts.
 */
export function CreditLink({ hidden = false }: { hidden?: boolean }) {
  if (!site.credit) return null;

  return (
    <a
      href={VOXFOLIO_REPO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`glass-pill glass-pill--small${hidden ? " glass-pill--hidden" : ""}`}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
    >
      <CubeIcon className="glass-pill__icon" />
      <span className="glass-pill__label">made with voxfolio</span>
    </a>
  );
}

function CubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7Z" />
      <path d="M3.5 7 12 11.5 20.5 7" />
      <path d="M12 11.5v10" />
    </svg>
  );
}
