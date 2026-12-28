import type { ExecMember } from "@/lib/types";
import { DuotoneImage } from "@/components/ui/DuotoneImage";

const SOCIAL_LABELS: Record<string, string> = {
  linkedin: "LinkedIn",
  github: "GitHub",
  email: "Email",
  instagram: "Instagram",
  discord: "Discord",
  youtube: "YouTube",
  website: "Website",
  facebook: "Facebook",
};

export default function TeamMemberProfile({ member }: { member: ExecMember }) {
  const socials = member.socials ?? [];
  return (
    <article className="person">
      {member.photo?.asset?._ref && (
        <DuotoneImage image={member.photo} alt={member.name} duotone="none" aspectClass="aspect-[4/5]" className="shot" />
      )}
      <h2>{member.name}</h2>
      <p className="role">{member.role}</p>
      {member.bio && <p className="bio">{member.bio}</p>}
      {socials.length > 0 && (
        <ul role="list">
          {socials.map((s) => (
            <li key={s.platform}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">{SOCIAL_LABELS[s.platform] ?? s.platform}</a>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
