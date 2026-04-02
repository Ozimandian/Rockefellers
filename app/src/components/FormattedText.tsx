import React from 'react';

interface FormattedTextProps {
  content: string;
  className?: string;
}

export default function FormattedText({ content, className = '' }: FormattedTextProps) {
  // Parse markdown-like formatting
  const parseContent = (text: string): React.ReactNode[] => {
    const parts: React.ReactNode[] = [];
    let key = 0;

    // Split by lines first
    const lines = text.split('\n');

    lines.forEach((line, lineIndex) => {
      const lineParts: React.ReactNode[] = [];

      // Process bold text (**text**)
      const processBold = (text: string): React.ReactNode[] => {
        const result: React.ReactNode[] = [];
        const boldRegex = /\*\*(.*?)\*\*/g;
        let lastIndex = 0;
        let match;

        while ((match = boldRegex.exec(text)) !== null) {
          // Add text before match
          if (match.index > lastIndex) {
            result.push(text.slice(lastIndex, match.index));
          }
          // Add bold text
          result.push(
            <strong key={`bold-${key++}`} className="text-white font-bold">
              {match[1]}
            </strong>
          );
          lastIndex = match.index + match[0].length;
        }

        // Add remaining text
        if (lastIndex < text.length) {
          result.push(text.slice(lastIndex));
        }

        return result.length > 0 ? result : [text];
      };

      // Process italic text (*text* but not **)
      const processItalic = (nodes: React.ReactNode[]): React.ReactNode[] => {
        return nodes.map((node, idx) => {
          if (typeof node !== 'string') return node;

          const result: React.ReactNode[] = [];
          const italicRegex = /(?<!\*)\*(?!\*)(.*?)\*(?!\*)/g;
          let lastIndex = 0;
          let match;

          while ((match = italicRegex.exec(node)) !== null) {
            if (match.index > lastIndex) {
              result.push(node.slice(lastIndex, match.index));
            }
            result.push(
              <em key={`italic-${key++}`} className="italic text-gray-300">
                {match[1]}
              </em>
            );
            lastIndex = match.index + match[0].length;
          }

          if (lastIndex < node.length) {
            result.push(node.slice(lastIndex));
          }

          return result.length > 0 ? <React.Fragment key={`frag-${idx}`}>{result}</React.Fragment> : node;
        });
      };

      // Process inline code (`text`)
      const processCode = (nodes: React.ReactNode[]): React.ReactNode[] => {
        return nodes.map((node, idx) => {
          if (typeof node !== 'string') return node;

          const result: React.ReactNode[] = [];
          const codeRegex = /`(.*?)`/g;
          let lastIndex = 0;
          let match;

          while ((match = codeRegex.exec(node)) !== null) {
            if (match.index > lastIndex) {
              result.push(node.slice(lastIndex, match.index));
            }
            result.push(
              <code key={`code-${key++}`} className="bg-[#262626] px-1.5 py-0.5 rounded text-red-400 font-mono text-sm">
                {match[1]}
              </code>
            );
            lastIndex = match.index + match[0].length;
          }

          if (lastIndex < node.length) {
            result.push(node.slice(lastIndex));
          }

          return result.length > 0 ? <React.Fragment key={`code-frag-${idx}`}>{result}</React.Fragment> : node;
        });
      };

      // Apply all transformations
      let processed = processBold(line);
      processed = processItalic(processed);
      processed = processCode(processed);

      lineParts.push(...processed);

      // Add line break after each line except the last
      if (lineIndex < lines.length - 1) {
        parts.push(
          <React.Fragment key={`line-${lineIndex}`}>
            {lineParts}
            <br />
          </React.Fragment>
        );
      } else {
        parts.push(<React.Fragment key={`line-${lineIndex}`}>{lineParts}</React.Fragment>);
      }
    });

    return parts;
  };

  return (
    <div className={`whitespace-pre-wrap ${className}`}>
      {parseContent(content)}
    </div>
  );
}
