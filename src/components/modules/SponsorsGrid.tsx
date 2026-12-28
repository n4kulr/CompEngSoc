import type { Sponsor } from "@/lib/types";
import { urlForImage } from "@/sanity/lib/image";

type Props = { sponsors: Sponsor[]; contactEmail: string | null };

export default function SponsorsGrid({ sponsors, contactEmail }: Props) {
  return (
    <>
      {sponsors.length > 0 && (
        <section className="band paper" aria-label="Our sponsors">
          <div className="wrap rows">
            {sponsors.map((s) => (
              <a key={s._id} href={s.website} target="_blank" rel="noopener noreferrer" className="sponsor">
                <h2>
                  {s.logo?.asset?._ref ? (
                    // eslint-disable-next-line @next/next/no-img-element -- intrinsic width varies per logo; Sanity's CDN already resizes
                    <img src={urlForImage(s.logo).height(168).url()} alt={s.alt || s.name} />
                  ) : (
                    s.name
                  )}
                </h2>
                {s.blurb && <p>{s.blurb}</p>}
              </a>
            ))}
          </div>
        </section>
      )}
      {contactEmail && (
        <section className="band purple cta">
          <div className="wrap">
            <h2>Sponsor us</h2>
            <a className="btn" href={`mailto:${contactEmail}`}>Email us</a>
          </div>
        </section>
      )}
    </>
  );
}
