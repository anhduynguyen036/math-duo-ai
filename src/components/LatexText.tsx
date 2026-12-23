import katex from "katex";

export interface LatexTextProps {
  text: string;
  className?: string;
}

type LatexSegment =
  | { type: "text"; content: string }
  | { type: "inline"; content: string }
  | { type: "block"; content: string };

function parseLatexSegments(input: string): LatexSegment[] {
  const segments: LatexSegment[] = [];
  // Match $$...$$ (display) or $...$ (inline), skipping escaped \$ and leading/trailing spaces inside $...$
  const pattern =
    /(?<!\\)(\$\$[\s\S]+?\$\$|\$(?!\s)(?:\\.|[^$\\])+?(?<!\s)\$)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: "text",
        content: input.slice(lastIndex, match.index),
      });
    }

    const token = match[0];
    if (token.startsWith("$$") && token.endsWith("$$") && token.length > 4) {
      segments.push({
        type: "block",
        content: token.slice(2, -2).trim(),
      });
    } else {
      segments.push({
        type: "inline",
        content: token.slice(1, -1),
      });
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < input.length) {
    segments.push({
      type: "text",
      content: input.slice(lastIndex),
    });
  }

  return segments;
}

export function LatexText({ text, className }: LatexTextProps) {
  if (!text) {
    return null;
  }

  if (!text.includes("$")) {
    return <span className={className}>{text}</span>;
  }

  const segments = parseLatexSegments(text);

  return (
    <span className={className}>
      {segments.map((segment, index) => {
        if (segment.type === "text") {
          return <span key={index}>{segment.content}</span>;
        }

        const isDisplayMode = segment.type === "block";
        const html = katex.renderToString(segment.content, {
          displayMode: isDisplayMode,
          throwOnError: false,
          strict: "ignore",
          trust: false,
        });

        if (isDisplayMode) {
          return (
            <span
              key={index}
              className="my-2 block max-w-full overflow-x-auto py-1 text-center"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }

        return (
          <span key={index} dangerouslySetInnerHTML={{ __html: html }} />
        );
      })}
    </span>
  );
}

export default LatexText;
