type Props = { title: string; subtitle?: string };

export function SectionHeader({ title, subtitle }: Props) {
  return (
    <div className="mb-6 md:mb-8">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900">{title}</h2>
      {subtitle ? <p className="mt-2 text-slate-600 max-w-3xl">{subtitle}</p> : null}
    </div>
  );
}
