import { BookMarked, FileText, Github, Linkedin, Mail } from "lucide-react";
import {
  CLOSING,
  CV_PDF,
  INTRO,
  LINKS,
  NEWS,
  OUTSIDE,
  PROFILE,
  SKETCHES_LINK,
  WORKING_ON,
} from "@/data/site";
import PhotoCard from "./PhotoCard";
import RichText, { TextLink } from "./RichText";

const CONTACT = [
  { Icon: Mail, label: PROFILE.email, href: `mailto:${PROFILE.email}` },
  {
    Icon: BookMarked,
    label: "Google Scholar",
    href: LINKS["Google Scholar"],
  },
  { Icon: Linkedin, label: "LinkedIn", href: LINKS.LinkedIn },
  { Icon: Github, label: "GitHub", href: LINKS.GitHub },
  CV_PDF
    ? { Icon: FileText, label: "CV (PDF)", href: CV_PDF, download: true }
    : { Icon: FileText, label: "CV", href: "#cv" },
];

export default function HomeTab() {
  return (
    <>
      <div className="hello">
        <div>
          <h1>{PROFILE.name}</h1>
          <p className="role">
            <RichText text={PROFILE.role} />
          </p>
          <ul className="contact">
            {CONTACT.map(({ Icon, label, ...link }) => (
              <li key={label}>
                <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                <TextLink {...link}>{label}</TextLink>
              </li>
            ))}
          </ul>
        </div>
        <PhotoCard />
        {INTRO.map((paragraph) => (
          <p key={paragraph} className="intro">
            <RichText text={paragraph} />
          </p>
        ))}
      </div>

      <section>
        <h2>What I’m working on</h2>
        <ul className="dots">
          {WORKING_ON.map((text) => (
            <li key={text}>
              <RichText text={text} />
            </li>
          ))}
        </ul>
        <p>
          <RichText text={SKETCHES_LINK} />
        </p>
      </section>

      <section>
        <h2>Outside the lab</h2>
        {OUTSIDE.map((paragraph) => (
          <p key={paragraph} className="whitespace-pre-line">
            <RichText text={paragraph} />
          </p>
        ))}
      </section>

      <section>
        <h2>News</h2>
        {NEWS.map(({ year, items }) => (
          <div key={year}>
            <h3>{year}</h3>
            <ul className="news">
              {items.map(({ emoji, month, text }) => (
                <li key={text}>
                  <span aria-hidden="true">{emoji}</span>
                  <p>
                    {month && <strong>{month} </strong>}
                    <RichText text={text} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <p className="closing">{CLOSING}</p>
    </>
  );
}
