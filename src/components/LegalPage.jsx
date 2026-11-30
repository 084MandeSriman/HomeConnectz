import { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import '../styles/legal.css';

export default function LegalPage({ title, path, intro, children }) {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    const previousTitle = document.title;
    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = new URL(path, 'https://homeconnectz.com').href;
    document.head.append(canonical);
    document.title = `${title} | HomeConnectz`;

    return () => {
      canonical.remove();
      document.title = previousTitle;
    };
  }, [path, title]);

  if (pathname !== path) {
    return <Navigate to={{ pathname: path, search, hash }} replace />;
  }

  return (
    <article className="legal-page section container narrow" aria-labelledby="legal-title">
      <header className="legal-header">
        <h1 id="legal-title">{title}</h1>
        <p>{intro}</p>
      </header>
      <aside className="legal-draft" aria-label="Draft status">
        <p><strong>Draft for legal review.</strong> Bracketed items require confirmation before final publication.</p>
        <p>Effective date [Insert approved effective date]</p>
      </aside>
      {children}
    </article>
  );
}
