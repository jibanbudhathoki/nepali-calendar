# Contributing

Use Node 22 or 24, Git and pnpm 10.34.10. Install with `pnpm install --frozen-lockfile`. Run `pnpm check`, `pnpm test`, and `pnpm compile`. Commit the generated dist directory together with any source changes. Use `bash scripts/test-install.sh` to install the latest local commit into a fresh consumer with scripts disabled.

Keep civil-date logic independent of React in src/core. Components and navigation hooks live under src/components and src/hooks. Run the Expo example on both platforms when changing UI. Check Nepali font rendering, large text sizes, dark mode and screen reader labels.

For a date correction, include the exact BS and AD dates, a reliable published source, and a failing reference test. Review every later month affected by a changed month length. Keep source attribution and licensing intact.

For releases, update package.json and README installation instructions, rerun all checks and tag the tested commit. Verify installation by tag in a clean Expo project. Never move an existing published tag.
