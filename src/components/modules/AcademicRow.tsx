import type { AcademicResource } from "@/lib/types";

export default function AcademicRow({ resource }: { resource: AcademicResource }) {
  const href = resource.externalUrl ?? resource.fileUrl;
  const body = (
    <>
      <div>
        <h3>{resource.title}</h3>
        {resource.description && <p>{resource.description}</p>}
      </div>
      {resource.courseCode && <span className="code">{resource.courseCode}</span>}
    </>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="res">{body}</a>
  ) : (
    <div className="res">{body}</div>
  );
}
