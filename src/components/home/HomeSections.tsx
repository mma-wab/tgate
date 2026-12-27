import { useI18n } from '../../i18n';
import { faqItems } from '../../i18n/content';
import { Accordion } from '../ui/Accordion';
import { Container, Section, SectionHeading } from '../ui/LayoutPrimitives';

export function HowPreview() {
  const { t } = useI18n();
  const steps = [
    { title: t('home.how.step1.title'), body: t('home.how.step1.body') },
    { title: t('home.how.step2.title'), body: t('home.how.step2.body') },
    { title: t('home.how.step3.title'), body: t('home.how.step3.body') },
  ];

  return (
    <Section id="how-it-works" className="scroll-mt-20 border-t border-line/70 py-12 sm:py-16">
      <Container>
        <SectionHeading
          eyebrow={t('home.how.eyebrow')}
          title={t('home.how.title')}
          description={t('home.how.subtitle')}
        />

        <ol className="mt-8 grid gap-7 sm:mt-9 md:grid-cols-3 md:gap-6">
          {steps.map((step, index) => (
            <li key={step.title} className="space-y-2.5">
              <span className="num font-mono text-xs font-semibold text-brand">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-[15.5px] font-bold text-ink">{step.title}</h3>
              <p className="text-[13.5px] leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

export function FaqPreview() {
  const { t, lang } = useI18n();
  const items = faqItems[lang].slice(0, 3).map((item, index) => ({
    id: `home-faq-${index}`,
    question: item.q,
    answer: item.a,
  }));

  return (
    <Section id="faq" className="scroll-mt-20 border-t border-line/70 py-12 sm:py-16">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow={t('home.faq.eyebrow')} title={t('home.faq.title')} />
        <Accordion items={items} defaultOpenFirst className="mt-7" />
      </Container>
    </Section>
  );
}
