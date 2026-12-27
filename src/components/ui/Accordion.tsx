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
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 text-start text-[14.5px] font-semibold text-ink transition-colors hover:text-brand sm:gap-4 sm:py-5 sm:text-[15px] [&::-webkit-details-marker]:hidden">
            <span className="min-w-0 leading-snug">{item.question}</span>
            <ChevronDownIcon className="size-4.5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180 group-open:text-brand" />
          </summary>
          <div className="pb-4 pe-4 text-[13.5px] leading-relaxed text-muted sm:pb-5 sm:pe-8 sm:text-[14px]">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
