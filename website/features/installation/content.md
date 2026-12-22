## Install the package

For React, Next.js, React Native, Expo and JavaScript, run this command in the directory containing your package.json. A fresh install uses the latest npm release.

```bash
npm i np-calendar
```

To reproduce these examples exactly, pin the package and commit your lockfile. The standalone date engine supports Node.js 18 and later. Follow your framework’s Node requirement if it is newer.

```bash
npm i --save-exact np-calendar@VERSION
npm ls np-calendar
```

## Check the installation

Save this file as check.mjs and run `node check.mjs`. The first day of Baisakh 2083 should print 2026-04-14.

```typescript
import { bsToAd, iso } from 'np-calendar/core'

const date = { year: 2083, month: 1, day: 1 }
console.log(iso(bsToAd(date)))
```

## Choose an entry point

Import `np-calendar/react` for React or `np-calendar/next` for Next.js. Both use `np-calendar/styles.css`. React Native and Expo use the root import `np-calendar`. For server code use `np-calendar/core`.

Flutter, SwiftUI, Kotlin and Blazor use their own tools. Choose your platform in Guides for the correct Git dependency or release download.

## Upgrade an existing project

Run the command below to request the current release explicitly. Replace old scoped imports or Git aliases with the corresponding np-calendar entry points. Remove the old dependency once the migration is complete.

```bash
npm i np-calendar@latest
```
