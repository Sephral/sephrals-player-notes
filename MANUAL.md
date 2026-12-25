# Sephral’s Player Notes Manual

This manual covers the details. For a quick overview see the [README](README.md).

## What the module is for

Player Notes is designed for the kind of information that is easy for a GM to forget between sessions:

* story hooks tied to one character
* secrets the GM is holding back
* promises, debts and owed rewards
* backstory details that should matter later
* unresolved character scenes
* spotlight reminders for upcoming sessions
* prep items for the next session for specific party members

It is intentionally not a generic note module for every document type, and it does not try to replace Journals or become a full campaign wiki.

## Core workflow

* Open the dashboard with the Player Notes button in the Actor Directory, the Player Notes tool in the token controls, the shortcut Ctrl+Shift+N or the button in the module settings
* Open Player Notes from the window menu (the three dots) of an actor sheet, the entry shows the number of open notes
* Open Player Notes from the context menu of the Actor Directory
* Make a note from a chat message: the context menu entry *Note for the Character* (GM only), see [Note from a chat message](#note-from-a-chat-message)
* Optionally open Player Notes from the Token HUD (setting *Token HUD button*)
* Write a quick note for the selected token with the Quick Player Note tool in the token controls
* Use the global Player Notes Dashboard to review all tracked campaign notes
* Create notes from the dashboard, the notes window of an actor, the shortcut for a selected token or the actor sheet
* Export notes as JSON or session prep as Markdown from one export dialog
* Import notes with a preview that detects missing actors

## Features

* GM notes attached to actors
* Statuses: Open, Next Session, Resolved, Archived
* Priorities: Low, Normal, High, Urgent
* Included and custom tags
* A notes window per actor with quick actions
* Global dashboard with status, tag, priority, actor and text filters
* Dashboard views for actor grouping, detailed list review, compact scanning and session prep
* Indicators in the Actor Directory for open notes and notes for the next session
* Optional token indicators for urgent notes and notes for the next session
* A shortcut for the selected token that opens the full Create Player Note editor
* Import preview with missing actor references and duplicate detection
* One export dialog for the JSON export and the Markdown session prep export
* Orphan storage and cleanup for notes of deleted or missing actors
* Saved window sizes for the dashboard, the actor notes window and the module dialogs (per browser)
* API for macros and other modules to create, read and update notes
* A gear in the title bar of the dashboard and the notes window opens the module settings
* A self test in the module settings checks the stored notes, the windows and the buttons. Run it after every Foundry update. When a newer Foundry than the tested one is installed, the GM gets a notice once
* *Save debug file* in the module settings saves a file for bug reports, see [Debug file](#debug-file)

Note text supports Foundry links and readable formatting. Token indicators are intentionally lightweight and only visible to the GM.

## Note from a chat message

Right click a chat message and choose *Note for the Character*. The module takes the character the message belongs to: the speaker's actor, else the actor of the speaker's token, else the character the sending player plays. When none of them exists, a small window asks which character the note is for and offers the characters that a player owns. Then the note editor opens with the text of the message (without markup, lines kept, trimmed) and a link to the message below it. The title is the first line. Nothing is saved until you press *Save*, so you can change everything first. A click on the link in the note scrolls to the message in the chat log and lets it flash. A message that is no longer in the log is said so. Cards without text, such as a roll, give only the link and a title with the speaker's name.

## Privacy

* Only GMs can create, edit, archive, delete, import or export notes.
* The module hides GM notes from players in its interface.
* The module never posts note contents to the chat or shows them in any window players see.
* Notes are saved on the actor and are not encrypted. Foundry sends actor data to every connected client, so a player who opens the browser console can read them. Do not keep secrets in notes that players must never see.

## Settings

* *Sephral’s Modules* opens the window for all of Sephral’s modules in the world, see [Sephral’s Modules](#sephrals-modules).
* *Sephral’s Player Notes* opens the dashboard.
* *Show tips (Did you know?)* shows a short tip at the top of the dashboard about a feature this browser has not used yet in this world, for example the note from a chat message or the export. *Show me* points at the button, the arrow shows the next tip, the cross hides a tip for good, *No tips* switches the line off. Personal setting, on by default. Nothing is sent anywhere.
* *Run self test* checks the stored notes, the windows and the buttons.
* *Save debug file* saves a file for bug reports, see [Debug file](#debug-file).
* *Actor Directory button*, *Actor Directory indicators*, *Token indicators*, *Token HUD button* and *Actor sheet header buttons* switch the buttons and indicators the GM sees. The Token HUD button has its own setting. A world that had switched the token indicators off keeps the HUD button off after the update. *Actor sheet header buttons* controls the Player Notes entry in the sheet's window menu. World settings, all on by default.
* *Default note status* is the status of new notes. World setting, *Open* by default.
* *Hide archived by default* keeps archived notes out of the dashboard and the notes windows until you show them. Personal setting, on by default.
* *Default dashboard view* is the view the dashboard opens with. Personal setting.
* *Session reminder popup* shows the notes for the next session in a small window when the world opens. Personal setting, off by default.
* *Module language* follows Foundry or uses English or German. Personal setting.
* *Debug mode* writes details about checks, imports and cleanups to the browser console. Personal setting, off by default.

## Module tools

When Sephral's modules bring more than two tools, one button in the token controls on the left collects them: *Sephral’s Module Tools* (grid icon). A click opens a small window that lists every tool by name, sorted into categories. With many modules it has a tab for each category, a search and the tools used last. It only shows what this user may use.

The star behind a name keeps a tool in the bar, right below the button, and another click takes it out again. Every user decides this for themselves. Until then a few tools are chosen. Switches that show a state, for example a running recording, always stay in the bar, and so do the buttons of all other modules.

Arrow keys move through the list, Enter opens a tool and Escape closes the window. With one or two tools there is no such button, and the modules keep their own buttons in the bar.

## Debug file

For bug reports, the GM saves one file about all of Sephral’s modules in this world: `Save debug file` in the module settings, or `Save Debug File (Sephral’s Modules)` in the context menu of a chat message. It holds the versions of Foundry, the system and the active modules, the settings of the modules and what they recorded, for Player Notes how many notes the characters have per status and visibility, the tracked characters, the custom tags and the orphaned notes, counted only. The text of the notes is left out. Macros call `game.modules.get("sephrals-player-notes").api.saveDebugFile()`.

It starts with a short summary and also lists where the world runs, the errors and warnings of the session from every source and the core and system settings the module depends on. The file contains chat text, whispers and error messages. Check it before you share it.

## Sephral’s Modules

The first button in the module settings, *Sephral’s Modules* (GMs only), opens one window for all of Sephral's modules in the world: the version, self test, settings, manual and demo video of each, a button that switches on an installed module that is off (Foundry then reloads the world for everyone), and the debug file. Below, *More from Sephral* lists other modules that fit the game system of the world, shown only after a click, each with its demo video and an *Install* button. Foundry installs modules only on its setup screen, so the button copies the module's link (manifest URL) and shows the steps with a short clip. When the GM launches the world again, the window opens once with the new module and its *Enable* button. The list is part of the module. Only a video you start is loaded, from the module page on GitHub. If the GM agreed to the usage statistics, the window also counts how it is used: opened, the other modules shown, a video or install link of one of them, a module installed or switched on from it. It never records which module.

## Usage statistics

The module can take part in a small usage report shared by all of Sephral’s modules. Nothing is counted or sent until the GM agrees: shortly after the world starts, the active GM is asked, and the question comes back at every start until there is an answer. The answer counts for all of Sephral’s modules in the world. *Share usage statistics* in the module settings turns the report on or off at any time, and *Manage statistics* below it shows what the report contains right now.

With the GM’s consent only the active GM’s browser counts, and it sends at most one report a day. The counts are kept in a hidden world setting, so all browsers and computers of the GM count together, and turning the statistics off deletes them. A copy of a world gets its own world ID. The question lists everything the report contains, from the Foundry version to a random world ID. For Player Notes it holds:

* on how many of the last 30 days the module was used
* how often notes are created, edited, resolved or archived, quick notes are taken for selected tokens, notes are made from a chat message, notes are exported or imported and characters are added to or hidden from the tracking
* the settings *Default dashboard view*, *Token indicators* and *Session reminder popup* (only the chosen option)
* where errors occur in the module code: file, line, error type and whether the error arose in the module itself, in Foundry, in the game system or in another module, never the error message or the name of another module

No names, chat messages, notes, dice results or other content of the world are sent.

## Export and import

* JSON and Markdown exports are downloaded by your browser when you use the export dialog. Nothing is exported automatically.
* Exports remember which character each note belongs to. The import preview shows notes whose character is missing in this world and notes that already exist.
* Notes of deleted characters are kept as orphans, so you can assign them to another character or clean them up.

## Macros

GMs can work with notes from macros or other modules through `game.modules.get("sephrals-player-notes").api`. Each function takes an actor, a token, an actor UUID or the id of a world actor. Calls from players throw an error.

| Function | What it does |
| --- | --- |
| `createNote(actor, data)` | Creates a note. `data` can contain `title`, `body`, `tags`, `status`, `priority` and `visibility`. Returns the new note. |
| `getNotes(actor, { status })` | Returns the notes of the actor. With `status`, only notes with that status are returned. |
| `updateNote(actor, noteId, changes)` | Changes the same fields as `createNote`. Returns the updated note, or `null` if the actor has no note with that id. |
| `runSelfTest()` | Runs the self test and returns the problems it found. |
| `saveDebugFile()` | Saves the debug file, see [Debug file](#debug-file). |
| `samples()` | Lists sample windows (dashboard, notes window, dialogs, buttons and badges) filled with made-up notes, each with an `open()` that shows it. Nothing is saved, so translators and testers see every text without writing notes first. |

Valid statuses are `open`, `next-session`, `resolved` and `archived`. Valid priorities are `low`, `normal`, `high` and `urgent`. Visibility is `gm-only` or `player-visible`. Other values throw an error.

```js
const api = game.modules.get("sephrals-player-notes").api
const actor = canvas.tokens.controlled[0]?.actor
await api.createNote(actor, { title: "Owes the smith 50 gp", tags: ["debt"], status: "next-session", priority: "high" })
```
