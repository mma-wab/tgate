import { useI18n } from '../../i18n';
import { faqItems } from '../../i18n/content';
import { Accordion } from '../ui/Accordion';
import { Container, Section, SectionHeading } from '../ui/LayoutPrimitives';

export function HowPreview() {
  const { t } = useI18n();
  const steps = [
    t('home.how.step1.title'),
    t('home.how.step2.title'),
    t('home.how.step3.title'),
  ];

  return (
    <Section id="how-it-works" className="scroll-mt-20 border-t border-line/70 py-10 sm:py-14">
      <Container>
        <SectionHeading eyebrow={t('home.how.eyebrow')} title={t('home.how.title')} />

        <ol className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-5">
          {steps.map((title, index) => (
            <li
              key={title}
              className="flex items-center gap-3 border-t border-line pt-4 sm:flex-col sm:items-start sm:gap-2"
            >
              <span className="num font-mono text-xs font-semibold text-brand shrink-0">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-[15px] font-bold leading-snug text-ink sm:text-[15.5px]">
                {title}
              </h3>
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
    <Section id="faq" className="scroll-mt-20 border-t border-line/70 py-10 sm:py-14">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow={t('home.faq.eyebrow')} title={t('home.faq.title')} />
        <Accordion items={items} defaultOpenFirst className="mt-6 sm:mt-7" />
      </Container>
    </Section>
  );
}
