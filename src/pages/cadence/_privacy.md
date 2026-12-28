*Last updated 28 December 2026.*

Cadence shows your training from [intervals.icu](https://intervals.icu). There is no Cadence account. Cadence's only server sends notifications and keeps nothing about your training. This page says plainly what Cadence sends, and what it doesn't.

## What Cadence sends, and to whom

- **intervals.icu** gets your sign-in and the changes you make, such as a calendar entry or how a session felt. Your training lives there, under its own [privacy policy](https://www.intervals.icu/privacy-policy/). Cadence is an independent app, not made by intervals.icu.
- **TelemetryDeck** gets anonymous usage counts and error reports, so the developer can see how many people use Cadence, which features matter, and what to fix. Each one holds:
  - what happened: the app was opened, a feature was used, what is set up (such as which widgets), or an error;
  - the app version, iOS version, iPhone or iPad model, and the language Cadence is shown in;
  - a random ID (see below).

  This is on by default. Turn it off in Profile › Settings › Share usage and error reports.
- **Cadence's notification server** gets your intervals.icu athlete ID, the notification addresses Apple gives the app and its widgets, and which notifications you turned on, so it can tell you about a new activity or a new best and keep the widgets up to date. To learn your athlete ID it asks intervals.icu once, with your sign-in, which it doesn't keep. intervals.icu tells it when something changes in your account, such as a new activity, and it passes that on to your iPhone through Apple. It keeps nothing else: the text of a notification is written on your iPhone, which fetches the activity from intervals.icu itself. The server runs on Cloudflare, and what it keeps is stored in the EU.
- **wavio.co**, the developer's site, is checked for app updates and for public plans removed after a report. No account data is sent.
- **Apple** delivers notifications and widget updates, draws maps (your iPhone loads the map tiles), and gets crash reports only if you allowed that in your iPhone's settings or in TestFlight.
- **The developer** gets an email only if you choose Send feedback. The draft includes the app version, iOS version, iPhone model and the last week's diagnostics log, and you can edit or remove any of it before sending.

## What Cadence never sends or tracks

- Your training, activities, notes or numbers, to anyone but intervals.icu. Not even the notification server gets them.
- Your name, email, account or sign-in, to anyone but intervals.icu.
- What you look at or tap, or how long you spend on a screen.
- Anything for advertising. No tracking across apps or websites, and your data is never sold or shared.

## The random ID

The ID lets the developer count people without knowing who they are. It is made on your iPhone and isn't linked to your intervals.icu account, your name or anything else about you. It is deleted when you delete the app or turn sharing off.

## What stays on your iPhone

- Your sign-in, in the iOS Keychain.
- A copy of recent data, so the app and widgets open quickly. Signing out removes it.
- A diagnostics log of the last seven days, without keys, emails, or activity names or notes. It only leaves your iPhone if you share it.
- Authors you blocked and items you reported.

## How long data is kept

Usage counts and error reports stay with TelemetryDeck, a German company that keeps its data in the EU, and may be kept for years. They can't be traced to you, so they can't be found and deleted one by one. TelemetryDeck doesn't store IP addresses; its own [privacy policy](https://telemetrydeck.com/privacy/) applies. What the notification server keeps is deleted when you sign out, when Apple reports the app was removed, or after 90 days without hearing from your iPhone. Emails you send are kept only as long as needed to answer you, and you can ask for them to be deleted.

## Your choices

- **Turn off usage and error reports** in Profile › Settings › Share usage and error reports.
- **Choose notifications** in Profile › Notifications, or turn them off for Cadence in your iPhone's Settings.
- **Sign out** in Profile, which removes your sign-in, the copy on your iPhone and your iPhone from the notification server.
- **Stop Cadence's access** by deleting your API key on intervals.icu (Settings › Developer Settings), or removing the app's access if you signed in with intervals.icu.

## Contact

Questions about this policy: cadence@wavio.co

## Changes

If this policy changes, this page will show the new version and its date.
