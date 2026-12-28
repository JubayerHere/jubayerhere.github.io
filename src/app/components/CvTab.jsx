import { CV, CV_PDF } from "@/data/site";
import RichText, { TextLink } from "./RichText";

export default function CvTab() {
  return (
    <>
      <h1>CV</h1>
      {CV_PDF && (
        <p>
          <TextLink href={CV_PDF} download>
            Download CV (PDF)
          </TextLink>
        </p>
      )}
      {CV.map(({ heading, items }) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <ul className="pairs">
            {items.map(({ when, what, where, text }) => (
              <li key={what ?? when}>
                <span className="soft">{when}</span>
                <div>
                  {what && <strong>{what}</strong>}
                  {where && <p className="soft">{where}</p>}
                  {text && (
                    <p>
                      <RichText text={text} />
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
