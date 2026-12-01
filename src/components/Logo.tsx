/** Static wordmark in the heading font. */
export default function Logo({ text }: { text: string }) {
  return <span className="font-display text-xl text-ink md:text-2xl rtl:font-bold">{text}</span>;
}
