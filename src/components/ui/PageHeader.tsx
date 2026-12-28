import LogicGate from "./LogicGate";

export default function PageHeader({ title }: { title: string }) {
  return (
    <header className="pageHead">
      <div className="wrap">
        <h1>{title}</h1>
        <LogicGate page={title} />
      </div>
    </header>
  );
}
