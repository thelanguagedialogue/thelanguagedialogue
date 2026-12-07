import type { Metadata } from "next";
import { Fragment } from "react";
import { file, site } from "@/lib/content";
import { breadcrumbSchema, jsonLd, pageMeta } from "@/lib/schema";
import { bookAct } from "@/lib/links";
import { PageHead, Cta } from "@/components/Sections";
import { T } from "@/components/Text";
import { Btn, Arr, JsonLd, d } from "@/components/Ui";
import { Img } from "@/components/Img";

// Free phrase sheet for the Instagram "comment ITALIA" reels: Valentina sends this link by DM.
// Text: content/italy-phrases.json. The PDF in public/media/ is printed from the same text
// (~/tasks/valentina/phrases_2026-12-08/), so a change to the phrases needs a new PDF too.
const c = file("italy-phrases.json");
const PATH = "/italy-phrases/";

type Item = { it: string; say: string; en: string; tip?: string };
type Group = { title: string; note: string; items: Item[] };

// keep each respelled word whole on a phone: never break "ree-PEH-teh-reh" at a hyphen
const Say = ({ v }: { v: string }) => <>{v.split(" ").map((w, i) => <Fragment key={i}>{i ? " " : ""}<span className="w">{w}</span></Fragment>)}</>;

export const metadata: Metadata = pageMeta({ title: c.metaTitle, description: c.metaDescription, path: PATH });

const groups = c.groups as Group[];
// where each group's numbering starts: 1, 5, 12, 17
const starts = groups.map((_, i) => groups.slice(0, i).reduce((sum, g) => sum + g.items.length, 1));

export default function ItalyPhrases() {
  return (
    <>
      <JsonLd data={jsonLd(breadcrumbSchema([{ label: "Italian phrases", href: PATH }]))} />
      <PageHead
        hero={c.hero}
        crumb="Italian phrases"
        actions={<>
          <a className="btn olive" href={c.pdf.href} download>{c.pdf.label} <Arr /></a>
          <Btn act={bookAct()} className="btn light">{site.buttons.book}</Btn>
        </>}
      />
      <section className="phrases">
        <div className="wrap">
          <p className="pz-how type" data-reveal="">{c.how}</p>
          {groups.map((g, gi) => (
            <div className="group" key={g.title}>
              <div className="ghead">
                <h2 data-reveal=""><T v={g.title} /></h2>
                {g.note && <p data-reveal=""><T v={g.note} /></p>}
              </div>
              <ol className="pz-list" start={starts[gi]}>
                {g.items.map((p, i) => {
                  const n = starts[gi] + i;
                  return (
                    <li className="pz-item" key={p.it} data-reveal="" style={d((i % 3) * 80)}>
                      <span className="n">{String(n).padStart(2, "0")}</span>
                      <div className="body">
                        <p className="it" lang="it">{p.it}</p>
                        <p className="say type"><Say v={p.say} /></p>
                        <p className="en">{p.en}</p>
                        {p.tip && <p className="tip"><T v={p.tip} /></p>}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
          <div className="from" data-reveal="">
            <div className="ph-frame"><Img src={c.from.image} alt={c.from.imageAlt} sizes="9rem" /></div>
            <p><T v={c.from.text} /></p>
          </div>
          <div className="words">
            <h2 data-reveal=""><T v={c.words.title} /></h2>
            <ul>
              {(c.words.items as Item[]).map((w) => (
                <li key={w.it} data-reveal="">
                  <p className="it" lang="it">{w.it}</p>
                  <p className="say type"><Say v={w.say} /></p>
                  <p className="en">{w.en}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="get" data-reveal="">
            <a className="btn solid" href={c.pdf.href} download>{c.pdf.label} <Arr /></a>
            <p>{c.pdf.note}</p>
          </div>
          <p className="ps" data-reveal=""><span className="caps">P.S.</span> <T v={c.ps} /></p>
        </div>
      </section>
      <Cta />
    </>
  );
}
