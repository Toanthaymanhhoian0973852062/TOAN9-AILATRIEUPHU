import React from 'react';
import katex from 'katex';

interface LatexRendererProps {
  text: string;
}

const LatexRenderer: React.FC<LatexRendererProps> = ({ text }) => {
  if (!text) return null;

  // Split text by '$' delimiter. 
  // Example: "Solve $x^2$ now" -> ["Solve ", "x^2", " now"]
  // Even indices are text, Odd indices are LaTeX.
  const parts = text.split('$');

  return (
    <span>
      {parts.map((part, index) => {
        if (index % 2 === 0) {
          // Regular text
          return <span key={index}>{part}</span>;
        } else {
          // LaTeX part
          try {
            // Force displaystyle to make fractions and symbols larger and clearer
            // even in inline mode.
            const latex = '\\displaystyle ' + part;
            const html = katex.renderToString(latex, {
              throwOnError: false,
              displayMode: false, // Keep it inline but use display style inside
              output: 'html', // Ensure only HTML is output (no MathML if causing layout issues)
            });
            return (
              <span 
                key={index} 
                dangerouslySetInnerHTML={{ __html: html }} 
                className="mx-1 inline-block align-middle"
              />
            );
          } catch (e) {
            console.error("KaTeX error:", e);
            return <span key={index} className="text-red-500 font-mono text-sm">{part}</span>;
          }
        }
      })}
    </span>
  );
};

export default LatexRenderer;