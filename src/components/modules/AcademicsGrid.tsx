import type { AcademicResource } from "@/lib/types";
import AcademicRow from "@/components/modules/AcademicRow";

const CATEGORIES = [
  ["notes", "Course notes"],
  ["cheatsheet", "Cheat sheets"],
  ["wiki", "Wiki"],
  ["pcb", "PCB design"],
  ["latex", "LaTeX"],
  ["video", "Videos"],
] as const;

export default function AcademicsGrid({ resources }: { resources: AcademicResource[] }) {
  return (
    <section className="band paper" aria-label="Resources">
      <div className="wrap">
        {resources.length === 0 && <h2>Resources coming soon</h2>}
        {CATEGORIES.map(([key, label]) => {
          const group = resources.filter((r) => r.category === key);
          return group.length > 0 ? (
            <section key={key} className="shelf">
              <h2>{label}</h2>
              <ul role="list">
                {group.map((r) => (
                  <li key={r._id}><AcademicRow resource={r} /></li>
                ))}
              </ul>
            </section>
          ) : null;
        })}
      </div>
    </section>
  );
}
