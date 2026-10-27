# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: a portfolio reviewer.** A hiring manager or recruiter for an IT role clicks through the course in a minute or two, from a link on Carlos's portfolio. They judge craft, judgment and whether it would work in a real company.
- **Also: a new hire at a fictional company,** taking the whole course on their first days: eight short lessons, a ten-question quiz, a certificate. It must work end to end as a real course, not just look like one.

## Product Purpose

Teach new hires to recognize the scams that actually reach people (phishing email, lookalike links, scam texts and calls, sign-in prompts they didn't start) and to report fast, in about twenty minutes. Success for the trainee: they pass the quiz and know what to do when something looks wrong. Success for the reviewer: they see a complete, credible, well-made training product.

## Positioning

A course whose content is entirely data: three JSON files, validated at start-up, so another subject or organization is a content edit, not a code change. Its examples are realistic artifacts drawn in HTML (an email, a text thread, a link and its real destination, a sign-in prompt), not stock images, and the quiz asks the trainee to judge the same kind of artifact.

## Operating Context

- Runs entirely in the browser; progress is kept in that browser only. Nothing a trainee types is sent anywhere.
- The certificate prints from the browser (or saves as PDF); there is no email service.
- Served as a static site under a strict Content-Security-Policy: no inline scripts or styles.

## Capabilities and Constraints

- Routes: overview, lessons 1 to 8, quiz questions 1 to 10, results with certificate, Report it.
- Pass mark 80% (8 of 10); answers are final once given, with immediate feedback; retake from results.
- React 19, TypeScript 7, Vite 8, plain CSS; no other dependencies.
- No statistics view: unverifiable figures are not shown (Carlos, 2026-10-27).
- Built as a proposal for a real workplace and never rolled out; the write-up must not claim adoption or results.

## Brand Commitments

- Course name: **First Line** (Carlos, 2026-10-27), subtitle "security basics for new hires".
- Organization: **Example Co.**, fictional. Every name, address and phone number uses reserved fictional values (`example.com`, `.example`, 555-0100 to 555-0199); a test enforces it.
- Nothing from the original module it is based on may be reused: no images, colors, text or company details.

## Evidence on Hand

- The course content in `content/` (8 lessons, 10 questions, Report it steps), written for this rebuild.
- No testimonials, completion data, statistics or customer logos exist; none may be invented.

## Product Principles

1. Honest by construction: no figures, outcomes or claims that can't be checked.
2. Teach the habit, not fear: slow down, check the real address, report fast.
3. The content is the product: every visual serves understanding a scam, never decoration that competes with it.
4. Works for everyone: keyboard, screen reader, phone width, print.

## Accessibility & Inclusion

WCAG 2.2 AA: keyboard-only use, screen readers (focus moved to each view's heading and to quiz feedback), text alongside every status color, reduced motion, forced colors, no sideways scroll at 320 pixels, and a certificate that prints on its own.
