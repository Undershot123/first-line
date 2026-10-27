/**
 * The progress rail: one evidence-marker tent per exhibit or question. Done ones are filled,
 * the rest are empty outlines (designed absence), and the current one stands raised.
 */
import { href } from '../useHashRoute.ts';

interface Item {
  label: string;
  done: boolean;
}

interface Props {
  label: string;
  section: 'lesson' | 'quiz';
  items: readonly Item[];
  current: number;
}

export function Rail({ label, section, items, current }: Props) {
  return (
    <nav className="rail" aria-label={label}>
      <ol>
        {items.map((item, i) => (
          <li key={i}>
            <a
              href={href(section, i + 1)}
              aria-current={i === current ? 'step' : undefined}
              aria-label={`${item.label}${item.done ? ' (done)' : ''}`}
              className={i === current ? 'is-current' : undefined}
            >
              <span className={item.done ? 'tent' : 'tent ghost'} aria-hidden="true">{i + 1}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
