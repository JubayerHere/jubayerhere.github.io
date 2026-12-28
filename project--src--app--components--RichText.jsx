import { LINKS } from "@/data/site";

// Turns **bold**, *italic*, {{label}}, {{label|address}} and [[a note]]
// into elements.
const MARKUP = /(\{\{.+?\}\}|\[\[.+?\]\]|\*\*.+?\*\*|\*.+?\*)/g;

export const TextLink = ({ href, children, ...rest }) => {
  const isElsewhere = href.startsWith("http");
  return (
    <a
      href={href}
      target={isElsewhere ? "_blank" : undefined}
      rel={isElsewhere ? "noopener noreferrer" : undefined}
      {...rest}
    >
      {children}
    </a>
  );
};

export default function RichText({ text }) {
  return text.split(MARKUP).map((part, i) => {
    if (part.startsWith("{{")) {
      const [label, address] = part.slice(2, -2).split("|");
      return (
        <TextLink key={i} href={address ?? LINKS[label]}>
          {label}
        </TextLink>
      );
    }
    if (part.startsWith("[[")) {
      return (
        <span key={i} className="note">
          {part.slice(2, -2)}
        </span>
      );
    }
    if (part.startsWith("**"))
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.length > 2 && part.startsWith("*")) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}
