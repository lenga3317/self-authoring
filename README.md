# WriteRaft

WriteRaft is an independent, original-branding implementation inspired by self-authoring exercises. It is not affiliated with or endorsed by the creators of the Self Authoring Suite, and it is not monetised.

**Private, local-first reflective writing for Past, Present and Future Authoring, goal setting, North Star progress and weekly review. No account. No upload. Your writing stays in your browser.**

[![Try the live demo](https://img.shields.io/badge/Try_the_live_demo-1455d9?style=for-the-badge)](https://lenga3317.github.io/self-authoring/)
[![Download v1.1.13](https://img.shields.io/badge/Download_v1.1.13-0b1e4b?style=for-the-badge)](https://github.com/lenga3317/self-authoring/releases/tag/v1.1.13)
[![License: MIT](https://img.shields.io/badge/License-MIT-d9a441?style=for-the-badge)](LICENSE)

![WriteRaft app preview](assets/screenshot.png)

Built by Gome Samson Lenga. Write your past, face your present, specify your future, then review weekly and live it.

## Quick start

- **Try it now:** open the [live demo](https://lenga3317.github.io/self-authoring/). Writing saves in that browser on that device.
- **Windows app:** download `WriteRaft.exe` from the [v1.1.13 release](https://github.com/lenga3317/self-authoring/releases/tag/v1.1.13) and open it. Windows 10 or 11, 64-bit, with WebView2 (already on Windows 11 and most Windows 10). The exe is unsigned, so SmartScreen may warn once: choose More info, then Run anyway.
- **Run it locally:** download `self-authoring-v1.1.13.zip` from the same release, unzip it, then double-click `Start Self Authoring.bat` on Windows or run `npm start` and open http://localhost:3001.
- **Keep your writing safe:** export a JSON backup after each stage. Clearing browser site data deletes local writing.

## What I did, and why

I wanted to do the self-authoring exercise properly: first write my life story through the stages and experiences that shaped me, then examine my virtues and faults in the present, then write about my ideal future, a future to avoid, and break that future into specific goals and strategies.

The official program is a paid product. I had the exercise instructions in a Word document, but reading a document and typing answers in separate places was messy, easy to lose, and hard to resume. I also did not want my private writing sitting on someone else's server.

So I built this instead, as a new project in Google Antigravity on my laptop:

- A guided, step-by-step system for Past Authoring, Present Authoring, then Future Authoring Stage 1 and Stage 2
- Present Authoring: Virtues and Faults across five personality domains, select 2 to 10 traits per domain, narrow to a final 6 to 9, rank them, then write a story, alternative outcome and guidelines for each
- Past Authoring: seven stages, up to six significant experiences per stage, impact writing, ten turning points, and deeper analysis of each turning point
- Existing saved writing is preserved when Past and Present Authoring are added: same local storage key, same answers and goals, with Past Authoring stored alongside them
- Writing timers, 2 minutes for the opening questions, 15 minutes for the Ideal Future and Future to Avoid
- Autosave on my own device only, no account, no upload, no tracking
- A Destiny path: an animated path from an open book to a layered golden North Star that grows and glows brighter as you progress, with fine rays strengthening toward completion
- Goal prioritising, then motives, impact, strategies, obstacles and monitoring for each goal, in priority order
- A final report I can print or export as Markdown, plus a JSON backup I can import later
- A desktop shortcut on Windows, so I double-click and write, no terminal needed
- Context videos where they help: an introductory video and significance section on the welcome page, then selected self-authoring playlist clips before Past, Present, Virtues, Faults, Ideal Future, Future to Avoid, goal planning, prioritising and implementation, each with a short attributed quote. Videos load from YouTube only when you press play, so writing stays private and data is not spent on pages you skip
- Completion moment at Destiny 100%: the North Star gains rotating rays, a starburst summary shows words, Past, Present, goals and strategy, with export and weekly review actions. The completion date is saved with your writing
- Achievements: 47 meaningful milestones weighted across Past, Present, Future, goals, strategy, weekly living, depth and completion. Each has a unique archetypal constellation symbol. The Achievements button shows unlocked achievements only; locked ones stay hidden until earned. New unlocks show a banner and sound, already-earned achievements are awarded silently on update, and earned dates persist with your save
- Weekly Review page: date, what moved, what reality taught you, and next week actions. Reviews are saved locally and included in report and Markdown export
- Theme picker: North Star Navy, Forest, Ember Sunset, Royal Purple, Ocean Teal and Light Paper, saved on your device
- Mode: System, Light or Dark, defaulting to your system setting, plus Text size Normal, Large or Extra large
- Soft interface sounds for buttons and navigation, synthesised on your device with no audio files. Next rises, Previous falls, selections and ranking have their own tones. Turn them off any time with Sound in the header More menu; your choice is saved. No typing, hover or autosave sounds
- Search across all your writing from the top bar, with results that jump to the page
- Optional PIN screen lock, off by default. Set a 4 to 6 digit PIN from the header Set PIN button, change it later in More, PIN settings, and use the header Lock button to lock now; it locks on reopen and after 5 minutes idle, with increasing delays after wrong PINs. Watching a context video counts as activity, so it does not lock mid-video; pausing or finishing the video resumes the normal idle timer. It is a screen lock, not encryption, and there is no in-app bypass if you forget it, so keep exported JSON backups safe
- Backup reminder when your last JSON backup is a week old, undo for delete, reset and import replace, edit weekly reviews in place, and a warning if the app is open in two tabs at once
- Export as Markdown report, JSON backup, or PDF through the print dialog. Import accepts the JSON backup the app exports, and only that format: JSON to restore, Markdown and PDF to read
- Icon plus label buttons with hover explanations, with a minimal header, Index, Search, Lock and More, and file, appearance, sound and PIN settings inside More, designed on HCI principles: recognition over recall, consistent icons, natural mapping, large targets, clear primary and destructive actions
- Accessibility: skip link, landmarks, labelled controls, progress bars with values, strong focus outline, 44px targets, reduced motion and Windows High Contrast support, keyboard shortcuts (/ for Search, Alt and arrow keys to move pages)
- A designed icon: an open book, a winding path, and a compass star to aim at

I am sharing the code so other people can run it locally, learn from it, and do the writing exercise in private, on their own machine.

## Important note on the exercise

This is my own implementation, inspired by the Self Authoring Suite created by Jordan B. Peterson, Daniel M. Higgins and Robert O. Pihl. Credit to them for the original work. This is not the official Self Authoring Program, and it is not affiliated with or endorsed by its creators.

The Word document I worked from is **not** included in this repository, because that material is not mine to redistribute. If you want the official program, with its full instructions and research behind it, please support the creators and get it from the [official Self Authoring site](https://www.selfauthoring.com/about).

The prompts and trait labels in this code are short, functional wording written for this local system. Your answers are yours, and they never leave your device unless you export and share them yourself.

## Run it

You need Node.js, or just a browser.

### Easiest, Windows

Double-click the **WriteRaft** desktop shortcut if you have set one up, or double-click:

```
Start Self Authoring.bat
```

It starts the local server if needed and opens http://localhost:3001

### Manual, any system

In this folder:

```
npm start
```

On Windows PowerShell, if npm scripts are blocked:

```
npm.cmd start
```

Then open http://localhost:3001

No `npm install` is needed. There are no dependencies.

You can also open `index.html` directly in your browser, but stick to one method: writing saved under `file://` will not appear under `http://localhost:3001`, and vice versa. Use the localhost method consistently.

## How the exercise works

**Past Authoring, over several days**

1. Divide your life into seven stages
2. In each stage, describe at least four significant experiences, up to six, positive and negative
3. Write how each experience shaped who you are today
4. Choose ten turning points
5. For each turning point, write how it came about and what it changed in your trust, hope, self-value and way of meeting the world
6. Read the Past Authoring summary, export a backup, and sleep on it

**Present Authoring, over one or two days**

1. Virtues first: for extraversion, openness, conscientiousness, emotional stability and agreeableness, select 2 to 10 virtues that apply to you
2. Narrow to a final 6 to 9 virtues and rank them
3. For each virtue, write a short story, an alternative outcome, and guidelines for using it better
4. Faults next, when you are steady enough for honest self-criticism: select 2 to 10 faults per domain, narrow to 6 to 9, rank them
5. For each fault, write a short story, an alternative outcome, and guidelines for guarding against it
6. Read the Present Authoring summary, export a backup, and sleep on it

**Future Authoring Stage 1, day one**

1. Eight opening questions: what you could do better, what to learn, habits, social life, leisure, family life, career, and qualities you admire
2. Fifteen minutes writing your Ideal Future, continuously, without editing
3. Fifteen minutes writing a Future to Avoid
4. Stage 1 summary and export

Sleep before Stage 2 if you can.

**Future Authoring Stage 2, day two**

1. Title and describe your ideal future as a whole
2. Break it into 8 specific goals, minimum 6
3. Prioritise the goals
4. For each goal, in priority order: motives, broad impact, detailed strategies, obstacles and solutions, and monitoring progress
5. Future steps, final report, print or export

Past Authoring can take up to four hours. Present Authoring takes about two to three hours across Virtues and Faults. Future Authoring takes about two and a half hours. Do the whole system over several days, sleeping between sessions when you can.

## Destiny and the North Star

- **Destiny**, overall progress across Past, Present and Future Authoring, animated as a traveller moving along a winding path from an open book toward a golden North Star, with five clean meter cards for words written, goals defined, goal strategy, Past Authoring and Present Authoring that is already bright at low progress and grows larger and more radiant to 100%, with a gentle pulse at 25%, 50% and 75%
- **Achievements** mark real work, not streaks or padding: first stage, ten turning points, virtues and faults faced, ideal future specified, eight goals, full strategy, weekly reviews, backup, PIN lock, 15,000 words, North Star and Magnum Opus. Bronze, Silver, Gold and Mythic tiers are weighted across the whole exercise
- **Words written target: 15,000 words** across Past, Present and Future Authoring. It is a depth milestone for the full suite, not the Destiny completion rule. Destiny still completes from the exercise sections, goals and strategy.

## Privacy

- No account, no login, no upload, no analytics. The only network call is YouTube, and only when you press play on a context video
- Writing autosaves in browser local storage on your device only and is never sent to YouTube
- The Windows exe keeps its own separate storage from the browser version. To move writing between them, export a JSON backup in one and import it in the other
- Export Markdown or PDF for your report, export JSON as a backup you can import later
- Do not commit exported reports or backups to GitHub, they are private, and `.gitignore` excludes them
- Clearing browser site data for localhost will delete saved writing, so export backups

## Files

- `index.html` page shell and Destiny path
- `css/style.css` modern, calm, mobile-first styling, plain CSS
- `js/app.js` exercise steps, autosave, timers, Destiny progress, North Star animation, report, export
- `server.js` tiny Node static server, no dependencies, port 3001
- `assets/icon.png`, `assets/self-authoring.ico` designed icon
- `assets/screenshot.png` app preview for this README
- `assets/social-preview.png` 1280x640 link preview image
- `Start-SelfAuthoring.ps1`, `Start Self Authoring.bat` Windows launcher, no npm typing needed

## Tech

Plain HTML, CSS and JavaScript. Tiny Node server. No React, no Tailwind, no Bootstrap, no build step, no dependencies. This keeps it fast, low-data, easy to read, and easy to edit in Antigravity, VS Code, or any editor.

## Antigravity prompt for future edits

```
Work on this WriteRaft project only.
Stack: plain HTML, CSS and JavaScript, tiny Node server in server.js.
No React, no Tailwind, no Bootstrap, no new npm packages without asking me first.
Keep it private and local: no network calls, no analytics, no account, data only in localStorage.
Keep HCI: large text, 44px buttons, visible focus, labels, mobile first, clear errors.
Do not change the exercise questions or order unless I ask.
Show me files changed and how to test at http://localhost:3001
Feature I want: [write one feature here]
```

## Licence

MIT, see `LICENSE`. The code and icon in this repository are shared under that licence. That licence does not cover the official Self Authoring Program or any third-party exercise material, which are not included here.
