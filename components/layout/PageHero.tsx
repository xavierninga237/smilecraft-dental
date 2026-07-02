import { Container } from "@/components/ui/Container";

interface Props { eyebrow: string; title: string; lead?: string; }

export function PageHero({ eyebrow, title, lead }: Props) {
  return (
    <section className="page-hero">
      <Container>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
      </Container>
    </section>
  );
}
