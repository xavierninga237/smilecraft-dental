import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { ServiceIcon } from "@/components/ui/Icons";
import { getService, services, serviceHref } from "@/data/services";

export function ServiceDetail({ slug }: { slug: string }) {
  const s = getService(slug);
  if (!s) notFound();

  return (
    <>
      <PageHero eyebrow="Service" title={s.title} lead={s.excerpt} />
      <section className="pad">
        <Container>
          <FadeIn>
            <div className="svc-detail">
              <div>
                <span className="eyebrow">Overview</span>
                <h2 className="h-sec h-sm">What to expect</h2>
                <p className="lead" style={{ marginBottom: 26 }}>{s.description}</p>

                <div className="panel" style={{ marginBottom: 24 }}>
                  <h3>Benefits</h3>
                  <ul className="checklist">
                    {s.benefits.map((b) => (
                      <li key={b}><Check size={18} strokeWidth={2.4} />{b}</li>
                    ))}
                  </ul>
                </div>

                <div className="panel">
                  <h3>The process</h3>
                  <ol className="steps">
                    {s.process.map((p) => <li key={p}>{p}</li>)}
                  </ol>
                </div>
              </div>

              <aside className="svc-aside">
                <div className="panel">
                  <h3>At a glance</h3>
                  <div className="meta">
                    <div className="it"><span>Typical duration</span><b>{s.duration}</b></div>
                    <div className="it"><span>Recovery</span><b>{s.recovery}</b></div>
                  </div>
                  <div style={{ marginTop: 22 }}>
                    <Button variant="gold" book className="w-full justify-center">Book this treatment</Button>
                  </div>
                </div>
                <div className="panel related">
                  <h3>Other treatments</h3>
                  {services.filter((o) => o.slug !== s.slug).map((o) => (
                    <Link key={o.slug} href={serviceHref(o.slug)}>
                      <span className="mi"><ServiceIcon name={o.icon} width={18} height={18} /></span>
                      <span>{o.title}</span>
                      <ArrowRight size={15} className="go" />
                    </Link>
                  ))}
                </div>
              </aside>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
