import { useEffect } from 'react';
import { EMAIL } from './Sections';

/** Interactive Graphic Design Case File portfolio page, embedded cleanly below the portfolio header. */
export function GraphicDesignPage() {
  useEffect(() => {
    const previous = document.title;
    document.title = 'Graphic Design Portfolio | M. Shri Lakshmi';
    window.scrollTo({ top: 0, behavior: 'instant' });
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden bg-[#0c0a09] text-white">
      <header className="cs-header shrink-0">
        <a href="#work" className="cs-back">
          <span aria-hidden="true">&larr;</span> Back to my work
        </a>
        <a href="#top" className="cs-home" style={{ fontFamily: 'var(--font-heading)' }}>
          Shri Lakshmi®
        </a>
        <div className="flex items-center gap-3 sm:gap-4">
          <a href="/graphic-design/index.html" target="_blank" rel="noreferrer" className="cs-back">
            Full view <span aria-hidden="true">&#8599;</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={`mailto:${EMAIL}`} className="cs-mail hidden sm:inline">
            Get in touch
          </a>
        </div>
      </header>
      <main className="min-h-0 flex-1 w-full">
        <iframe
          src="/graphic-design/index.html"
          title="Graphic Design Case File Portfolio — Shri Lakshmi"
          className="block h-full w-full border-0 bg-[#0c0a09]"
          allowFullScreen
        />
      </main>
    </div>
  );
}
