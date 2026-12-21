import { parseRichText, type LinkTargets } from "../lib/richText";

interface RichTextProps {
  text: string;
  targets: LinkTargets;
}

/** Renders story text, turning [[Label|project:id]] markers into internal links. */
export function RichText({ text, targets }: RichTextProps) {
  return (
    <>
      {parseRichText(text, targets).map((segment, index) =>
        segment.type === "link" ? (
          <a
            key={index}
            href={segment.href}
            className="text-accent underline decoration-accent/40 underline-offset-4 transition-colors duration-200 hover:text-accent-bright hover:decoration-accent-bright"
          >
            {segment.text}
          </a>
        ) : (
          <span key={index}>{segment.text}</span>
        ),
      )}
    </>
  );
}
