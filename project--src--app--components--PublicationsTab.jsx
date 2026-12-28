import { PROFILE, PUBLICATIONS, PUBLICATIONS_INTRO } from "@/data/site";
import RichText, { TextLink } from "./RichText";

const KINDS = [
  ["pdf", "PDF"],
  ["xplore", "IEEE Xplore"],
];

// Title, authors, where it appeared and links. Also used on the Research page.
export const Paper = ({ paper }) => (
  <>
    <strong>{paper.title}</strong>
    <br />
    <span className="soft">
      {paper.authors.split(PROFILE.name).map((part, i) => (
        <span key={i}>
          {i > 0 && <strong>{PROFILE.name}</strong>}
          {part}
        </span>
      ))}
      <br />
      <em>{paper.venue}</em>
      {paper.status && `, ${paper.status}`}
    </span>
    {KINDS.filter(([key]) => paper[key]).map(([key, label]) => (
      <span key={key} className="paper-link">
        <TextLink href={paper[key]}>{label}</TextLink>
      </span>
    ))}
  </>
);

const PaperList = ({ heading, papers }) => (
  <section>
    <h2>{heading}</h2>
    <ul className="papers">
      {papers.map((paper) => (
        <li key={paper.id}>
          <Paper paper={paper} />
        </li>
      ))}
    </ul>
  </section>
);

const published = PUBLICATIONS.filter((paper) => !paper.status);
const underReview = PUBLICATIONS.filter((paper) => paper.status);
const years = [...new Set(published.map((paper) => paper.year))];

export default function PublicationsTab() {
  return (
    <>
      <h1>Publications</h1>
      <p>
        <RichText text={PUBLICATIONS_INTRO} />
      </p>
      {years.map((year) => (
        <PaperList
          key={year}
          heading={year}
          papers={published.filter((paper) => paper.year === year)}
        />
      ))}
      {underReview.length > 0 && (
        <PaperList heading="Under review" papers={underReview} />
      )}
    </>
  );
}
