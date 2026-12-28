import React, { useEffect, useState } from 'react';

type Section = {
  id: string;
  text: string;
  isSub: boolean;
};

const slugify = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const getHeadings = () =>
  Array.from(document.querySelectorAll<HTMLElement>('.doc-container h2, .doc-container h3'));

// Table of contents built from the h2/h3 headings of the current doc page, so
// new sections appear here without any extra setup. Links look like
// `#/docs/<page>/<section>`; App.tsx scrolls to the section in the hash.
const DocSidebar: React.FC<{ pageId: string }> = ({ pageId }) => {
  const [sections, setSections] = useState<Section[]>([]);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const seen: Record<string, number> = {};
    setSections(
      getHeadings().map((heading) => {
        const text = heading.textContent || '';
        const slug = slugify(text);
        seen[slug] = (seen[slug] || 0) + 1;
        heading.id = seen[slug] > 1 ? `${slug}-${seen[slug]}` : slug;
        return { id: heading.id, text, isSub: heading.tagName === 'H3' };
      })
    );
  }, [pageId]);

  // Highlight the last heading that has scrolled past the top of the window.
  useEffect(() => {
    const updateActive = () => {
      const headings = getHeadings();
      if (!headings.length) return;
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = headings.filter((h) => h.getBoundingClientRect().top <= 80);
      const current = atBottom ? headings[headings.length - 1] : passed[passed.length - 1] || headings[0];
      setActiveId(current.id);
    };
    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [pageId]);

  return (
    <nav className="doc-sidebar" aria-label="On this page">
      <ul>
        {sections.map(({ id, text, isSub }) => (
          <li key={id} className={isSub ? 'sub' : undefined}>
            <a
              href={`#/docs/${pageId}/${id}`}
              aria-current={id === activeId ? 'location' : undefined}
              // Clicking the link that is already in the URL fires no hashchange.
              onClick={() => document.getElementById(id)?.scrollIntoView()}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default DocSidebar;
