## Install the original release

Use the exact version for the React Native and Expo components or the standalone date engine. An unversioned install selects the newer release.

```bash
npm i --save-exact np-calendar@VERSION
npm ls np-calendar
```

## Verify the result

Save as check.mjs and run `node check.mjs`. The expected Gregorian result is 2026-04-14.

```typescript
import { bsToAd, iso } from 'np-calendar/core'
console.log(iso(bsToAd({ year: 2083, month: 1, day: 1 })))
```

## Supported imports

Use `np-calendar` in a React Native or Expo app and `np-calendar/core` for JavaScript. Switch to version 2.0.0 in the header for web components and native platform packages.
