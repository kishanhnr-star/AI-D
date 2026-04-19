# AI-D

Deepfake detection project scaffold for a consumer trust-check product.

## What is done today

Today is intentionally a small step. The repo now has:

- a Next.js + TypeScript foundation
- a minimal app shell in `app/`
- shared detection domain files in `lib/detection/`
- project config ready for tomorrow's API and upload flow work

## Current structure

```text
AI-D/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── lib/
│   └── detection/
│       ├── constants.ts
│       ├── types.ts
│       └── utils.ts
├── .gitignore
├── next.config.ts
├── next-env.d.ts
├── package.json
└── tsconfig.json
```

## Planned next step

Tomorrow we can continue with:

1. upload UI and file submission
2. detection job API routes
3. result polling and verdict cards

## Notes

- Dependencies are declared but not installed yet.
- The current implementation is structure-first; there are no live detection endpoints yet.
