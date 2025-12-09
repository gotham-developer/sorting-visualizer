import Prism from 'prismjs';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-python';
import 'prismjs/themes/prism.css';
import { useEffect, useMemo, useState } from 'react';

/* Ordered priority for language tabs */
const ORDER = ['c', 'cpp', 'java', 'python', 'javascript'];

/* Human-friendly tab labels */
const LABELS = {
  c: 'C',
  cpp: 'C++',
  java: 'Java',
  python: 'Python',
  javascript: 'JavaScript',
};

function CodeTabs({ algorithm }) {
  const [activeLang, setActiveLang] = useState('c');
  const [copied, setCopied] = useState(false);

  /* Compute which languages are available for this algorithm */
  const availableLangs = useMemo(() => {
    if (!algorithm?.code) return [];
    return ORDER.filter((lang) => algorithm.code[lang]);
  }, [algorithm]);

  /* Ensure activeLang is always valid for the selected algorithm */
  useEffect(() => {
    if (!availableLangs.length) return;

    if (!availableLangs.includes(activeLang)) {
      setActiveLang(availableLangs[0]); // {/* Assign first valid language */}
    }
  }, [availableLangs]);

  /* Retrieve the selected code (already formatted by API) */
  const code = useMemo(() => {
    if (!availableLangs.length) return '';
    return algorithm?.code?.[activeLang] || '';
  }, [activeLang, algorithm, availableLangs]);

  /* Trigger Prism syntax highlighting whenever code or language changes */
  useEffect(() => {
    Prism.highlightAll();
  }, [code, activeLang]);

  /* Copy code to clipboard */
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200); // {/* Timed copy success indicator */}
  };

  if (!availableLangs.length) return null;

  return (
    <section className='card shadow-sm border-0 h-100'>
      <div className='card-body'>
        <h2 className='h6 mb-3 text-uppercase text-muted'>Implementations</h2>

        {/* Tab selector */}
        <ul className='nav nav-tabs small mb-2'>
          {availableLangs.map((lang) => (
            <li className='nav-item' key={lang}>
              <button
                className={`nav-link ${activeLang === lang ? 'active' : ''}`}
                type='button'
                onClick={() => setActiveLang(lang)}>
                {LABELS[lang]}
              </button>
            </li>
          ))}
        </ul>

        {/* Code Display Container */}
        <div className='code-container position-relative border-custom rounded bg-card p-0'>
          {/* Floating Copy Button */}
          <button className='copy-btn position-absolute' onClick={handleCopy}>
            <i className={`bi ${copied ? 'bi-clipboard-check' : 'bi-clipboard'}`}></i>
            {copied ? 'Copied!' : 'Copy'}
          </button>

          {/* Syntax-Highlighted Code */}
          <pre className='m-0 p-3'>
            <code className={`language-${activeLang} whitespace-pre`}>{code}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}

export default CodeTabs;
