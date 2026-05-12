export default function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.25em] text-vermilion">{eyebrow}</p>}
      <h2 className="mt-3 font-display text-3xl font-semibold text-earth-800 md:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-earth-600">{text}</p>}
    </div>
  );
}
