import { PortableText } from "@portabletext/react";
import type { PortableTextBlock } from "@/lib/types";
import { urlForImage } from "@/sanity/lib/image";

/** Portable Text inside .prose, which styles the plain elements it renders. */
export default function PostBody({ body }: { body: PortableTextBlock[] }) {
  return (
    <div className="prose">
      <PortableText
        value={body}
        components={{
          types: {
            image: ({ value }) =>
              value?.asset ? (
                // eslint-disable-next-line @next/next/no-img-element -- intrinsic ratio is unknown here; Sanity's CDN resizes
                <img src={urlForImage(value).width(1360).quality(80).url()} alt={value.alt ?? ""} loading="lazy" />
              ) : null,
          },
          marks: {
            link: ({ value, children }) => (
              <a
                href={value?.href}
                target={value?.blank ? "_blank" : undefined}
                rel={value?.blank ? "noopener noreferrer" : undefined}
              >
                {children}
              </a>
            ),
          },
        }}
      />
    </div>
  );
}
