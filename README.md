# BE Singrauli

Android and iPhone app for the Business Excellence Assessment at NTPC Singrauli, 03 – 09 Jan 2027. Built with Expo (React Native).

## Change what the app shows

| What | Where |
| --- | --- |
| Schedule and announcements | `content/schedule.json` |
| Welcome message, team, contacts, site guide, places, about | `content/content.ts` |
| Plant and guest house pins | `siteLocations` in `content/content.ts` |
| PDFs | put the file in `documents/`, then set `file: require('../documents/<name>.pdf')` in `content/content.ts` |

Each schedule entry needs a unique `id`, a `title` and a `start` with its time zone, such as `2027-01-03T08:30:00+05:30`. `end`, `venue` and `details` are optional.

## Reminders

Each phone schedules its own notification 24 hours before every schedule entry. No server is needed, and reminders arrive offline and after a restart. Android may deliver them a little late to save battery.

By default the schedule is fixed when the app is built. To change it on installed phones, host `schedule.json` at a public HTTPS address and set that as `extra.scheduleUrl` in `app.json` before building. Raise `version` in the file with every change. Phones pick it up the next time the app is opened.

## Build

- **Android APK:** every push to `main` builds one. Open the run under Actions and download `BE-Singrauli-apk`. Raise `versionCode` in `app.json` for each release.
- **iPhone:** `npx eas-cli@latest build -p ios --profile production`, then `npx eas-cli@latest submit -p ios` for TestFlight. Needs a paid Apple Developer account.

The APK uses Expo's default signing key, which is fine for sharing the file directly. Google Play needs your own key.

## Run locally

```
npm install
npm start
npm run check   # types and reminder tests
```
