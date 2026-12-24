import { cn } from '../../lib/cn';
import { ChevronDownIcon } from './SketchIcons';

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

export function Accordion({
  items,
  defaultOpenFirst = false,
  className,
}: {
  items: AccordionItem[];
  defaultOpenFirst?: boolean;
  className?: string;
}) {
  return (
    <div className={cn('divide-y divide-line border-t border-line', className)}>
      {items.map((item, index) => (
        <details key={item.id} className="group" open={defaultOpenFirst && index === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-start text-[15px] font-semibold text-ink transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
            <span className="min-w-0 leading-snug">{item.question}</span>
            <ChevronDownIcon className="size-4.5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180 group-open:text-brand" />
          </summary>
          <div className="pb-5 pe-8 text-[14px] leading-relaxed text-muted">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
