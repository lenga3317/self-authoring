# Self Authoring

![Self Authoring icon](assets/icon.png)

A private, local system for doing a Future Authoring style goal-setting exercise, built by Gome Samson Lenga.

## What I did, and why

I wanted to do the Self Authoring / Future Authoring exercise properly: write about my ideal future, write about a future to avoid, then break that future into specific goals and strategise about them.

The official program is a paid product. I had the exercise instructions in a Word document, but reading a document and typing answers in separate places was messy, easy to lose, and hard to resume. I also did not want my private writing sitting on someone else's server.

So I built this instead, as a new project in Google Antigravity on my laptop:

- A guided, step-by-step system for Stage 1 and Stage 2
- Writing timers, 2 minutes for the opening questions, 15 minutes for the Ideal Future and Future to Avoid
- Autosave on my own device only, no account, no upload, no tracking
- A Destiny progress meter: words written, goals defined, and goal strategy completed, with an animated path from an open book to a North Star as you progress
- Goal prioritising, then motives, impact, strategies, obstacles and monitoring for each goal, in priority order
- A final report I can print or export as Markdown, plus a JSON backup I can import later
- A desktop shortcut on Windows, so I double-click and write, no terminal needed
- Theme picker: North Star Navy, Forest, Ember Sunset, Royal Purple, Ocean Teal and Light Paper, saved on your device
- A designed icon: an open book, a winding path, and a compass star to aim at

I am sharing the code so other people can run it locally, learn from it, and do the writing exercise in private, on their own machine.

## Important note on the exercise

This is my own implementation, inspired by the Future Authoring exercise structure. It is not the official Self Authoring Program, and it is not affiliated with or endorsed by its creators.

The Word document I worked from is **not** included in this repository, because that material is not mine to redistribute. If you want the official program, with its full instructions and research behind it, please support the creators and get it from the official Self Authoring site.

The prompts in this code are short, functional questions written for this local system. Your answers are yours, and they never leave your device unless you export and share them yourself.

## Run it

You need Node.js, or just a browser.

### Easiest, Windows

Double-click the **Self Authoring** desktop shortcut if you have set one up, or double-click:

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

**Stage 1, day one**

1. Eight opening questions: what you could do better, what to learn, habits, social life, leisure, family life, career, and qualities you admire
2. Fifteen minutes writing your Ideal Future, continuously, without editing
3. Fifteen minutes writing a Future to Avoid
4. Stage 1 summary and export

Sleep before Stage 2 if you can.

**Stage 2, day two**

1. Title and describe your ideal future as a whole
2. Break it into 8 specific goals, minimum 6
3. Prioritise the goals
4. For each goal, in priority order: motives, broad impact, detailed strategies, obstacles and solutions, and monitoring progress
5. Future steps, final report, print or export

Total time is about two and a half hours, over two or more days.

## Progress meters and the North Star

- **Words written**, target 5,000 words across the whole exercise
- **Goals defined**, out of 8
- **Goal strategy**, out of 40 sections, 5 per goal
- **Destiny**, overall progress, animated as a traveller moving along a winding path from an open book toward a pulsing North Star

## Privacy

- No account, no login, no upload, no analytics, no network calls in the app
- Writing autosaves in browser local storage on your device only
- Export Markdown for your report, export JSON as a backup you can import later
- Do not commit exported reports or backups to GitHub, they are private, and `.gitignore` excludes them
- Clearing browser site data for localhost will delete saved writing, so export backups

## Files

- `index.html` page shell and Destiny meter
- `css/style.css` modern, calm, mobile-first styling, plain CSS
- `js/app.js` exercise steps, autosave, timers, meters, North Star animation, report, export
- `server.js` tiny Node static server, no dependencies, port 3001
- `assets/icon.png`, `assets/self-authoring.ico` designed icon
- `Start-SelfAuthoring.ps1`, `Start Self Authoring.bat` Windows launcher, no npm typing needed

## Tech

Plain HTML, CSS and JavaScript. Tiny Node server. No React, no Tailwind, no Bootstrap, no build step, no dependencies. This keeps it fast, low-data, easy to read, and easy to edit in Antigravity, VS Code, or any editor.

## Antigravity prompt for future edits

```
Work on this Self Authoring project only.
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
