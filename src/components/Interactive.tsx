import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Checkbox as ArcCheckbox } from '@/components/arc/checkbox/checkbox';

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

export function Tabs({
  label,
  items,
  dark = false,
}: {
  label: string;
  items: TabItem[];
  dark?: boolean;
}) {
  return (
    <div
      className={`direct-cards-grid${dark ? ' is-dark' : ''}`}
      role="region"
      aria-label={label}
    >
      {items.map((item) => (
        <div key={item.id} className="direct-cards-cell">
          {item.content}
        </div>
      ))}
    </div>
  );
}

export interface FaqItem {
  q: string;
  a: string;
}

export function FaqList({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faq-list">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className={`faq-item${isOpen ? ' is-open' : ''}`}>
            <button
              type="button"
              className="faq-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
            >
              <span>
                {idx + 1}. {item.q}
              </span>
              <span className="faq-symbol" aria-hidden="true">
                {isOpen ? '−' : '+'}
              </span>
            </button>
            <div className="faq-panel" aria-hidden={!isOpen}>
              <div className="faq-panel-inner">
                <p className="faq-answer">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ArcSelect({
  label,
  name,
  options,
  value,
  onValueChange,
  multiple = false,
  selectedValues = [],
  onToggleMultiple,
  placeholder = 'Select an option',
}: {
  label: string;
  name: string;
  options: string[];
  value?: string;
  onValueChange?: (val: string) => void;
  multiple?: boolean;
  selectedValues?: string[];
  onToggleMultiple?: (opt: string, next: boolean) => void;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onPointerDown);
    };
  }, [open]);

  const displayValue = multiple
    ? selectedValues.length === 0
      ? placeholder
      : selectedValues.length <= 2
        ? selectedValues.join(', ')
        : `${selectedValues.length} areas selected`
    : value || options[0] || placeholder;

  const isPlaceholder = multiple && selectedValues.length === 0;

  return (
    <div className="arc-select-field" ref={rootRef}>
      <span className="arc-select-label">{label}</span>
      <input
        type="hidden"
        name={name}
        value={multiple ? selectedValues.join(', ') : value || options[0] || ''}
      />
      <button
        type="button"
        className={`arc-select-trigger${isPlaceholder ? ' is-placeholder' : ''}`}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="arc-select-value">{displayValue}</span>
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`arc-select-chevron${open ? ' is-open' : ''}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div className="arc-select-menu" role="listbox" aria-multiselectable={multiple || undefined}>
          {options.map((opt) => {
            const active = multiple ? selectedValues.includes(opt) : value === opt;
            if (multiple) {
              return (
                <div key={opt} className="arc-select-option-check">
                  <ArcCheckbox
                    label={opt}
                    checked={active}
                    onCheckedChange={(checked) => onToggleMultiple?.(opt, checked === true)}
                  />
                </div>
              );
            }
            return (
              <button
                key={opt}
                type="button"
                role="option"
                aria-selected={active}
                className={`arc-select-option${active ? ' is-selected' : ''}`}
                onClick={() => {
                  onValueChange?.(opt);
                  setOpen(false);
                }}
              >
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function TechDebtQuiz({ items }: { items: string[] }) {
  const [checked, setChecked] = useState<boolean[]>(() => items.map(() => false));

  const toggle = (idx: number, next: boolean) => {
    setChecked((prev) => prev.map((v, i) => (i === idx ? next : v)));
  };

  const count = checked.filter(Boolean).length;
  let message = '0 selected';
  if (count > 0 && count <= 2) {
    message = `${count} selected. Worth keeping an eye on.`;
  } else if (count >= 3) {
    message = `${count} selected. A tech debt review would likely pay off.`;
  }

  return (
    <div className="quiz">
      {items.map((text, idx) => (
        <div key={text} className={`q-item${checked[idx] ? ' is-checked' : ''}`}>
          <ArcCheckbox
            checked={checked[idx]}
            onCheckedChange={(val) => toggle(idx, val === true)}
            label={text}
          />
        </div>
      ))}
      <p className="quiz-result" aria-live="polite">
        {message}
      </p>
    </div>
  );
}
