type SectionShellProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
};

export function SectionShell({ eyebrow, title, description, children }: SectionShellProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
      <div className="mb-8 max-w-3xl sm:mb-10">
        {eyebrow ? <span className="eyebrow mb-5">{eyebrow}</span> : null}
        <h2 className="section-title">{title}</h2>
        {description ? <p className="mt-4 text-base leading-7 text-muted sm:mt-5 sm:text-lg sm:leading-8">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}
