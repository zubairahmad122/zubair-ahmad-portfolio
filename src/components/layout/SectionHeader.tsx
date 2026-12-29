type SectionHeaderProps = {
  index: string
  label: string
  title: string
  intro?: string
}

export default function SectionHeader({ index, label, title, intro }: SectionHeaderProps) {
  return (
    <div className="max-w-3xl">
      <p className="text-meta font-mono">
        {index} / {label}
      </p>
      <h2 className="text-section-title mt-4">{title}</h2>
      {intro && (
        <p className="mt-6 max-w-2xl text-[16px] lg:text-[17px] leading-relaxed text-[var(--color-text-secondary)]">
          {intro}
        </p>
      )}
    </div>
  )
}
