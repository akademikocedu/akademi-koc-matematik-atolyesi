# Akademi Koç Mathematics Workshop

An early-stage, Turkish-language, offline worksheet generator for teachers and students. Developed with AI assistance, it aims to reduce repetitive worksheet preparation and make basic maths practice accessible without accounts, backend services or paid subscriptions.

## Features
- 20 maths topics including fractions, percentages, GCD/LCM, exponents, radicals, statistics, probability, geometry, sequences, linear systems and quadratic equations.
- Three difficulty levels and 1–60 exercises with worked explanations.
- Repeatable worksheets from a seed within the same version, mobile-friendly controls, A4 print/PDF and plain-text export.
- No runtime dependencies or collection of student information.

## Run locally
Download the repository and open `index.html` in a modern browser. Select topics and difficulty, generate a worksheet, and optionally show the worked answers before printing or exporting.

## Contribute
Run `node --test tests/generator.test.js` (Node 22 or newer). Report errors with the application version, seed, topic, level and expected result. Do not submit any student data. See [CONTRIBUTING.md](CONTRIBUTING.md).

This is a new independent educational tool, not an officially endorsed curriculum or a widely adopted project. Teachers should review exercises before classroom use. Real feedback, mathematical correctness, accessibility, and long-term maintenance are priorities.

Licensed under [MIT](LICENSE).
