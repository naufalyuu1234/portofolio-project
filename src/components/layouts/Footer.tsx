import { PROFILE } from "../../constant/profile";

export default function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-neutral-200/80 bg-canvas">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-6 py-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-12 xl:px-16">
        <p>{PROFILE.copyright}</p>
        <button
          type="button"
          onClick={handleBackToTop}
          className="inline-flex w-fit cursor-pointer items-center gap-1 font-bold text-ink transition-colors hover:text-accent"
        >
          Back to Top <span aria-hidden="true">↑</span>
        </button>
      </div>
    </footer>
  );
}
