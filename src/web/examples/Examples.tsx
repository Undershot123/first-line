/**
 * Exhibits: realistic artifacts drawn in HTML, each in its own native UI (an email client, a text
 * thread, a link inspector, a sign-in prompt), set inside one evidence card. Parts named by the
 * content's `marks` carry numbered evidence markers; the findings list below names each one, and
 * hovering or focusing a finding lights up its part. In the quiz, markers appear only after a ruling.
 */
import { createContext, useContext, useState, type ComponentType, type ReactNode } from 'react';
import type { Example, ExampleKind } from '../../course/types.ts';
import './examples.css';

type Of<K extends ExampleKind> = Extract<Example, { kind: K }>;

interface MarkState {
  numberOf(at: string): number | null;
  active: string | null;
  reveal: boolean;
}

const Marks = createContext<MarkState>({ numberOf: () => null, active: null, reveal: false });

/** A part of an exhibit a marker can point at. */
function Part({ at, as: Tag = 'span', className = '', children }: { at: string; as?: 'span' | 'p' | 'li' | 'div' | 'code'; className?: string; children: ReactNode }) {
  const { numberOf, active, reveal } = useContext(Marks);
  const n = reveal ? numberOf(at) : null;
  const classes = [className, n !== null ? 'is-marked' : '', n !== null && active === at ? 'is-active' : ''].filter(Boolean).join(' ');
  return (
    <Tag className={classes || undefined} data-part={at}>
      {children}
      {n !== null && (
        <span className="tent" aria-hidden="true">{n}</span>
      )}
      {n !== null && <span className="sr-only"> (marker {n})</span>}
    </Tag>
  );
}

function initials(name: string): string {
  return name.replace(/[^A-Za-z ]/g, '').split(/\s+/).filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase() || '?';
}

function EmailExample({ example }: { example: Of<'email'> }) {
  return (
    <div className="ex-email">
      <div className="ex-email-head">
        <span className="ex-avatar" aria-hidden="true">{initials(example.fromName)}</span>
        <div className="ex-email-from">
          <span className="ex-email-name">{example.fromName}</span>
          <Part at="from" className="ex-email-address">&lt;{example.fromAddress}&gt;</Part>
        </div>
      </div>
      <Part at="subject" as="p" className="ex-email-subject"><span className="sr-only">Subject: </span>{example.subject}</Part>
      <div className="ex-email-body">
        {example.body.map((line, i) => <Part key={i} at={`body-${i + 1}`} as="p">{line}</Part>)}
      </div>
    </div>
  );
}

function SmsExample({ example }: { example: Of<'sms'> }) {
  return (
    <div className="ex-sms">
      <Part at="sender" as="p" className="ex-sms-sender"><span className="sr-only">Message from </span>{example.sender}</Part>
      <ul className="ex-sms-thread">
        {example.messages.map((message, i) => <Part key={i} at={`message-${i + 1}`} as="li" className="ex-bubble">{message}</Part>)}
      </ul>
    </div>
  );
}

function LinkExample({ example }: { example: Of<'link'> }) {
  return (
    <div className="ex-link">
      <p className="ex-link-row">
        <span className="ex-link-label">The link says</span>
        <Part at="shown" className="ex-link-shown">{example.shownText}</Part>
      </p>
      <p className="ex-link-row">
        <span className="ex-link-label">It really opens</span>
        <Part at="actual" as="code" className="ex-link-actual">{example.actualUrl}</Part>
      </p>
    </div>
  );
}

function PromptExample({ example }: { example: Of<'prompt'> }) {
  return (
    <div className="ex-prompt">
      <Part at="app" as="p" className="ex-prompt-app">{example.app}</Part>
      <Part at="message" as="p" className="ex-prompt-message">{example.message}</Part>
      <Part at="detail" as="p" className="ex-prompt-detail">{example.detail}</Part>
      <div className="ex-prompt-actions" aria-hidden="true">
        <span className="ex-prompt-button">Deny</span>
        <span className="ex-prompt-button approve">Approve</span>
      </div>
    </div>
  );
}

const RENDERERS: { [K in ExampleKind]: ComponentType<{ example: Of<K> }> } = {
  email: EmailExample,
  sms: SmsExample,
  link: LinkExample,
  prompt: PromptExample,
};

const KIND_LABELS: Record<ExampleKind, string> = {
  email: 'Email',
  sms: 'Text messages',
  link: 'Link',
  prompt: 'Sign-in prompt',
};

interface ExhibitProps {
  example: Example;
  /** The code on the evidence tape, e.g. "EX-02" or "Q-04". */
  code: string;
  /** Markers show only when true; the quiz reveals them after a ruling. */
  reveal?: boolean;
}

export function Exhibit({ example, code, reveal = true }: ExhibitProps) {
  const [active, setActive] = useState<string | null>(null);
  const order = example.marks.map((m) => m.at);
  const numberOf = (at: string) => {
    const i = order.indexOf(at);
    return i === -1 ? null : i + 1;
  };
  // Each renderer is keyed by its own kind; TypeScript cannot follow that through the lookup.
  const Renderer = RENDERERS[example.kind] as ComponentType<{ example: Example }>;
  const showMarks = reveal && example.marks.length > 0;

  return (
    <figure className={`exhibit exhibit-${example.kind}`}>
      <figcaption className="exhibit-tape">
        <span className="exhibit-tape-word">Evidence</span>
        <span className="exhibit-tape-kind">{KIND_LABELS[example.kind]}</span>
        <span className="exhibit-tape-code">{code}</span>
      </figcaption>
      <div className="exhibit-stage">
        <Marks.Provider value={{ numberOf, active, reveal }}>
          <Renderer example={example} />
        </Marks.Provider>
      </div>
      {showMarks && (
        <div className="findings">
          <p className="findings-title">Marked on this exhibit</p>
          <ol className="findings-list">
            {example.marks.map((mark, i) => (
              <li
                key={`${mark.at}-${i}`}
                tabIndex={0}
                onMouseEnter={() => setActive(mark.at)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(mark.at)}
                onBlur={() => setActive(null)}
              >
                <span className="tent" aria-hidden="true">{i + 1}</span>
                <span><span className="sr-only">Marker {i + 1}: </span>{mark.note}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </figure>
  );
}
