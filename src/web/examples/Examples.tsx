/**
 * Realistic artifacts for lessons and questions, drawn in HTML so they stay sharp, readable by
 * screen readers, and editable as text in the course JSON. Each is a figure labelled as an example.
 */
import type { ComponentType } from 'react';
import type { Example, ExampleKind } from '../../course/types.ts';
import './examples.css';

type Of<K extends ExampleKind> = Extract<Example, { kind: K }>;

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
          <span className="ex-email-address">&lt;{example.fromAddress}&gt;</span>
        </div>
      </div>
      <p className="ex-email-subject"><span className="sr-only">Subject: </span>{example.subject}</p>
      <div className="ex-email-body">
        {example.body.map((line, i) => <p key={i}>{line}</p>)}
      </div>
    </div>
  );
}

function SmsExample({ example }: { example: Of<'sms'> }) {
  return (
    <div className="ex-sms">
      <p className="ex-sms-sender"><span className="sr-only">Message from </span>{example.sender}</p>
      <ul className="ex-sms-thread">
        {example.messages.map((message, i) => <li key={i} className="ex-bubble">{message}</li>)}
      </ul>
    </div>
  );
}

/** A link's visible text, and the address it really opens, as a browser shows on hover. */
function LinkExample({ example }: { example: Of<'link'> }) {
  return (
    <div className="ex-link">
      <p className="ex-link-row">
        <span className="ex-link-label">The link says</span>
        <span className="ex-link-shown">{example.shownText}</span>
      </p>
      <p className="ex-link-row">
        <span className="ex-link-label">It really opens</span>
        <code className="ex-link-actual">{example.actualUrl}</code>
      </p>
    </div>
  );
}

function PromptExample({ example }: { example: Of<'prompt'> }) {
  return (
    <div className="ex-prompt">
      <p className="ex-prompt-app">{example.app}</p>
      <p className="ex-prompt-message">{example.message}</p>
      <p className="ex-prompt-detail">{example.detail}</p>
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

const LABELS: Record<ExampleKind, string> = {
  email: 'Example email',
  sms: 'Example message',
  link: 'Example link',
  prompt: 'Example sign-in prompt',
};

export function ExampleFigure({ example }: { example: Example }) {
  // Each renderer is keyed by its own kind; TypeScript cannot follow that through the lookup.
  const Renderer = RENDERERS[example.kind] as ComponentType<{ example: Example }>;
  return (
    <figure className={`example example-${example.kind}`}>
      <figcaption className="example-caption">{LABELS[example.kind]}</figcaption>
      <Renderer example={example} />
    </figure>
  );
}
