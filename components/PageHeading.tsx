interface PageHeadingProps {
  eyebrow?: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export default function PageHeading({ eyebrow, title, description, action }: PageHeadingProps) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">{eyebrow}</p>}
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">{description}</p>
      </div>
      {action}
    </div>
  );
}
