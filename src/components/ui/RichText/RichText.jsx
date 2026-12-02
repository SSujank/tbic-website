// Shows article text: blank lines make paragraphs, a line starting "## " is a sub-heading.
import './RichText.css';

export function RichText({ text }) {
  return (
    <div className="rich-text">
      {text
        .split(/\n\n+/)
        .map((block, i) =>
          block.startsWith('## ') ? <h2 key={i}>{block.slice(3)}</h2> : <p key={i}>{block}</p>,
        )}
    </div>
  );
}
