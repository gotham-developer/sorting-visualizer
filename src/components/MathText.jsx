import katex from 'katex';
import 'katex/dist/katex.min.css';

function MathText({ expression }) {
  /* Ensure the expression is a valid non-empty string */
  const isValid = typeof expression === 'string' && expression.trim().length > 0;
  if (!isValid) return <span>-</span>; // {/* Fallback for missing values */}

  try {
    /* Render KaTeX inline expression */
    const html = katex.renderToString(expression, {
      throwOnError: false, // {/* Do not break UI on invalid LaTeX */}
      displayMode: false, // {/* Inline rendering */}
    });

    return (
      <span
        className='math-text'
        dangerouslySetInnerHTML={{ __html: html }} // {/* Safely render KaTeX HTML */}
      />
    );
  } catch {
    /* Fallback to plain text for malformed expressions */
    return <span>{expression}</span>;
  }
}

export default MathText;
