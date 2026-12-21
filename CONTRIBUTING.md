# Contributing to MyPortfolio

Thank you for taking the time to contribute or report issues!

## Development Workflow

1. Fork the repository and create a feature branch from `main`.
2. Install dependencies with `npm install` (Node.js `>= 20`).
3. Make focused, minimal changes following the existing TypeScript, Tailwind CSS v4, and bilingual (`id` / `en`) data conventions.
4. Run all verification checks before opening a Pull Request:
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build:spa
   ```
5. Open a Pull Request describing the change and attaching verification output.

## Bilingual Copy Guidelines

- Keep Indonesian (`id`) and English (`en`) copy synchronized in meaning, tone, and factual accuracy.
- Use standard KBBI spelling for Indonesian text and clear, concise professional English.
- Never include placeholder values (`TBD`, `Lorem ipsum`) or unverified metrics.
