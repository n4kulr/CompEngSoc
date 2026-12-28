import type { ExecMember } from "@/lib/types";
import TeamMemberProfile from "@/components/modules/TeamMemberProfile";

const PORTFOLIOS = ["Executive", "Technical", "Industry", "Academic", "Socials", "Marketing"];

// Executive first, unknown portfolios last; the sort is stable within each.
const rank = (m: ExecMember) => {
  const i = PORTFOLIOS.indexOf(m.portfolio ?? "");
  return i < 0 ? PORTFOLIOS.length : i;
};

export default function TeamGrid({ members }: { members: ExecMember[] }) {
  return (
    <section className="band paper" aria-label="Executive team">
      <div className="wrap">
        {members.length > 0 ? (
          <div className="team">
            {[...members].sort((a, b) => rank(a) - rank(b)).map((m) => <TeamMemberProfile key={m._id} member={m} />)}
          </div>
        ) : (
          <h2>New team coming soon</h2>
        )}
      </div>
    </section>
  );
}
