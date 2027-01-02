<div align="center">

# Shell Shockers — Better HUD

**A cleaner HUD, a full crosshair editor, match stats and a server picker, built right into the [Shell Shockers](https://shellshock.io) settings menu.**

<br>

[![Install Better HUD](https://img.shields.io/badge/Install_Better_HUD-one_click-2ea44f?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/Virojet/Shell-Shockers-Better-Hud-Mod/main/Shell-Shockers-Better-Hud.user.js)

[![Version](https://img.shields.io/badge/version-8.0.2-0E7697?style=flat-square)](#changelog)
[![License: MIT](https://img.shields.io/badge/license-MIT-lightgrey?style=flat-square)](./LICENSE)
[![Auto-updates](https://img.shields.io/badge/updates-automatic-f79520?style=flat-square)](#updating)
[![Installs](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/Virojet/Shell-Shockers-Better-Hud-Mod/main/traffic/installs/better-hud.json&style=flat-square)](#privacy)
[![Repo views](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/Virojet/Shell-Shockers-Better-Hud-Mod/main/traffic/views-badge.json&style=flat-square)](./traffic/history.json)
[![YouTube](https://img.shields.io/badge/YouTube-Better_HUD-FF0000?style=flat-square&logo=youtube&logoColor=white)](https://www.youtube.com/channel/UC0tvOmAiozrBas9b6ZnCUyw)
[![Discord](https://img.shields.io/badge/Discord-join-5865F2?style=flat-square&logo=discord&logoColor=white)](https://discord.com/invite/yWnDAYKA9n)

[**Install**](#install) &nbsp;·&nbsp; [**What's new**](#whats-new-in-v802) &nbsp;·&nbsp; [**See it in action**](https://virojet.github.io/) &nbsp;·&nbsp; [**Features**](#features) &nbsp;·&nbsp; [**Help**](#troubleshooting) &nbsp;·&nbsp; [**Changelog**](#changelog) &nbsp;·&nbsp; [**Discord**](https://discord.com/invite/yWnDAYKA9n) &nbsp;·&nbsp; [**YouTube**](https://www.youtube.com/channel/UC0tvOmAiozrBas9b6ZnCUyw)

</div>

---

## Install

**About a minute, and free.** Updates install on their own afterwards.

1. **Get Tampermonkey** for your browser: [Chrome](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) · [Edge](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd) · [Firefox](https://addons.mozilla.org/firefox/addon/tampermonkey/) · [Opera GX & others](https://www.tampermonkey.net/) (or use [Violentmonkey](https://violentmonkey.github.io/))
2. **[Click here to install Better HUD](https://raw.githubusercontent.com/Virojet/Shell-Shockers-Better-Hud-Mod/main/Shell-Shockers-Better-Hud.user.js)**, then press **Install** on the page that opens
3. **Open [shellshock.io](https://shellshock.io)** → **Settings** → the new **MODS** and **CROSSHAIR** tabs

> [!TIP]
> **Nothing happens in step 3?** Chrome, Edge, Brave and Opera need one extra switch: open your browser's **Extensions** page → **Tampermonkey** → **Details** → turn on **Allow User Scripts** (on some browsers it's **Developer Mode**, top-right of the Extensions page). Then reload the game. [Step-by-step for each browser ↓](#allow-user-scripts)

<a name="allow-user-scripts"></a>
<details>
<summary><b>Allow user scripts, step by step</b></summary>

<br>

**1. Open the Extensions page**

| Browser | How |
|---|---|
| **Chrome** | ⋮ menu → **Extensions** → **Manage Extensions**, or go to `chrome://extensions` |
| **Edge** | ⋯ menu → **Extensions**, or go to `edge://extensions` |
| **Brave** | ≡ menu → **Extensions**, or go to `brave://extensions` |
| **Opera GX** | Cube icon in the left sidebar, or go to `opera://extensions` |

**2. Turn on Developer Mode** with the toggle near the top-right of the page.

**3. Allow user scripts:** find **Tampermonkey** (or Violentmonkey), click **Details**, and switch **Allow User Scripts** / **Allow Unreviewed Scripts** on.

> [!NOTE]
> On Opera GX, close the window and open a new one for the change to take effect.

</details>

### Updating

If automatic updates are enabled, your userscript manager checks for new versions on its own schedule. Reload the game after updating. Your saved settings and crosshairs carry over. Close **Update installed** to review **Privacy & notices** once. You can open them again under **Settings → MODS → Manage**.

Want it right now? Click the Tampermonkey icon → **Utilities** → **Check for userscript updates**, then **reload the game (F5)**. The **Update** button at the bottom of the MODS tab shows these steps too.

---

## What's new in v8.0.2

In **Better Inventory**, the **Shuffle** button is visible again just to the right of **Search**. Click the crossed arrows or focus the button and press **Enter** or **Space** to shuffle owned items for your current class.

[Full v8.0.2 changelog](./CHANGELOG.md#802)

## What's new in v8.0.1

**Reload each open game tab once after updating.** Turning off **Settings → MODS → Chat → Enable Friend Chat** now disconnects chat in every updated tab on the same game site and browser profile. Turning it back on restores the bubble. Choose **Connect** to join again.

[Full v8.0.1 changelog](./CHANGELOG.md#801)

## What's new in v8.0.0

- Scroll through the MODS sections in one list, or choose a section to move there. Tabs start on the left. Choose **Menus → Section Tabs → Top** to put them above the settings.
- Search with phrases like "Limit FPS" or exclude words with a minus sign. Matching sections keep their icons. Clear the search to return to your spot.
- Try hardware profiles, **Limit FPS** and optional **Adaptive Resolution** in FPS & Ping.
- Undo HUD edits, share a saved profile and preview the crosshair at rest.
- Read about local storage and connections in [Privacy & notices](./PRIVACY.md). Dismissing the notice leaves your choices unchanged.

[Full v8.0.0 changelog](./CHANGELOG.md#800)

## What's new in v7.7.1

**Steady Frames** could cut your FPS in half after a slow start. It now ignores startup delays and checks every second whether your PC can return to full speed. Reload the game after updating. Your settings and chosen FPS limits carry over.

[Full v7.7.1 changelog](./CHANGELOG.md#771)

### Also in v7.7

- **Map rendering.** Better HUD skips more triangles that face away from the camera. It keeps the original drawing path near uncertain edges. Your resolution, shadows and anti-aliasing settings stay the same.
- **Uncap FPS.** Changes made while the game is starting now reach the renderer. On a fast PC, the game can start the next frame sooner when the graphics card is ready. The effect varies by hardware. Higher frame rates can use more power.
- **Better HUD website.** With Better Inventory enabled under MODS → HUD, select **Better HUD** next to FAQ/Feedback to visit [virojet.github.io](https://virojet.github.io/). Better Inventory is still available with its original credit to Infinite Smasher.

[Full v7.7 changelog](./CHANGELOG.md#77)

## What's new in v7.6.1

- **Better Inventory randomize button polish & stamp fix.** Aligned the randomize button 1:1 with the search bar across resolutions (with an unclipped magnifying glass and matching corner radius), added an inward arrow hover animation contained inside the button, and fixed randomized stamps so they show on the 3D egg and select immediately without returning to Home.
- **Rounded Better HUD icon.** Updated the userscript `@icon` logo to a crisp circular badge.
- **Better compatibility with other userscripts.** Improved startup script-hook chaining so Better HUD coexists cleanly with other userscripts hooking `shellshock.js` via `appendChild`, `XMLHttpRequest`, or `fetch`, and cut redundant per-tick work on large inventories.

[Full v7.6.1 changelog](./CHANGELOG.md#761)

## What's new in v7.6

- **Faster rendering & smoother 1% lows.** On NVIDIA cards, Faster Screen Clearing now reuses the scene depth buffer across 8 frames instead of clearing it every frame, and Faster Map Drawing skips redundant graphics state toggles each frame. In 3-round offline 1440p Ultra tests on an RTX 4070 SUPER, unlimited rendering speed rose **+9.9%** over v7.5.0 (**+54.1%** over the plain game) and 1% lows rose **+8.5%** (at 4K: **+9.6%** FPS, **-16.1%** GPU time) with identical visuals.
- **Better Inventory (optional, off by default).** New toggle in **MODS → HUD** porting Infinite Smasher's Better Inventory to Shell Shockers 1.2: 15-tier sorting, item themes, outfit randomizer, collection counts, and synchronized animated icons. Preloads before opening Inventory.
- **Mute Audio in Background (on by default).** New switch in **MODS → Gameplay** that mutes game audio while this browser tab is hidden and restores your volume when you return.
- **Cleaner Settings sidebar.** Account Guard's three controls moved to the bottom of **MODS → Manage** (still enabled by default).
- **King of the Coop Stats & Takeover Audio fix.** Coop time, Captures, Takeovers, and takeover sound cues now recover properly when the game loads before the startup script hook.

[Full v7.6 changelog](./CHANGELOG.md#76)

## What's new in v7.5

- **Uncap FPS is much faster on strong PCs.** An RTX 4070 SUPER at 1440p went from about 730 to about 2,300 FPS in an offline test in Chrome. Firefox gains less. Your screen still shows one picture per refresh, and slower PCs stay at about the same number.
- **Less delay with Uncap FPS on.** On a strong PC, the picture you see is now drawn right when your screen refreshes. On a 320 Hz screen, your aim shows about 3 ms sooner than before, as soon as with Uncap FPS off.
- **Lighter player shadows.** They look the same but take less work on NVIDIA cards, with Uncap FPS on or off.
- **More heat and fan noise:** Uncap FPS works your PC harder than before. If it gets hot or loud, set a **Target FPS** under the gear on Uncap FPS, or turn Uncap FPS off.

[Full v7.5 changelog](./CHANGELOG.md#75)

## What's new in v7.4

- **Update without reinstalling.** Tampermonkey gets new versions by itself. The **Update** button in the MODS tab now shows how to get one right away, instead of opening the install page.
- **A much smaller install file:** about 10 KB, down from over 2 MB. Better HUD's code is now in the [`code` folder](./code), and Tampermonkey downloads it once per version.
- The v7.1 update notes are now in all eight languages.

[Full v7.4 changelog](./CHANGELOG.md#74)

## What's new in v7.3

- **Aim & Smoothness:** Removed extra mod overhead from the mouse-to-engine path, paused closed menu styles during play, and deferred mid-match history saves until you pause, die, or leave so aiming stays steady.
- **HUD Performance:** Rebuilt the in-match kill feed to append lines directly, cut per-frame HUD and audio allocations, skipped idle controller polling, and synced visual HUD updates to your screen refresh.
- **Faster Map Drawing:** Fixed a regression that could drop map splitting back to the full-map draw, and merged adjacent visible map sections into fewer draw calls.
- **Smart Shadows & Shaders:** Skips shadow checks on map sections no player's shadow can reach, optimizes 11 game shaders without changing visuals, and filters out duplicate graphics calls each frame.
- **Disable Player Shadows:** New live switch in **MODS → FPS & Ping** (Advanced view, off by default). Turns off player ground shadows without reloading, matching the game's Minimum detail shadow switch.

[Full v7.3 changelog](./CHANGELOG.md#73)

## What's new in v7.2.1

- Faster map drawing and lower WebGL2 overhead, with less background work on the home screen.
- Faster MODS tabs and search, Friend Chat opening, and Match History with large lists.
- Added badge revocation slash commands and admin badge management on compatible Friend Chat servers.

[Full v7.2.1 changelog](./CHANGELOG.md#721)

## What's new in v7.2

- **Smoother play** on high-refresh displays with Steady Frames. The background optimizer limits hidden tabs to 2 FPS.
- **Sharper menus at lower 3D resolution.** Try Auto or choose 50–100% under **MODS → FPS & Ping**. Center Ultrawide HUD is in **MODS → HUD**.
- **Simpler settings.** Turn on **Advanced Settings** in **MODS → Menus** to see all the controls. Your choices carry over when you switch views.
- **Friend Chat** supports offline member lookups for admins and the owner. The owner can also mention offline players and assign roles or badges.
- **Match stats** follow your current player after a rejoin or name change.

[Read all changes since v7.1.17](./CHANGELOG.md#72)

## What's new in v7

- **Friend Chat** adds direct conversations, unread badges, sounds, and a shared Global Chat room. You and your friends need access to the same compatible chat server.
- **Match History and Friend Chat** appear with the other top-right buttons. Both start on and stay in place when you pause or resume. Use **MODS → Stats → Match History Button** or **MODS → Chat → Friend Chat → Enable Friend Chat** to hide either icon.
- Turn off **MODS → Chat → Message Notification Sounds** to silence incoming chimes while keeping send sounds and unread badges. **Friend Chat Sounds** controls all chat audio.
- **Share from chat** with **+ → Emoji**, **Stats**, or **Invite to Game**. Private invites appear in your conversation. Open a shared scoreboard with **View Stats**. Play YouTube videos when you choose. Link previews require a server that supports them.
- **HUD Editor** lets you move, resize, or hide six HUD elements. Save up to ten layouts and settings combinations under **MODS → Manage → Settings Profiles**.
- **Language** now changes the mod and game menus together. Choose English, Traditional Chinese, Spanish, Brazilian Portuguese, French, German, Russian, or Japanese.
- **Hold to Open Stats Menu** keeps the scoreboard open while you hold the Stats Hotkey. The existing toggle remains available.
- **Match Stats** above the weapon selector opens your current scoreboard when you click it. Enable **Stats Tracker** and **Pin Stats on Pause Menu** under **MODS → Stats**. Press Esc to close.
- Fixed double-counted kills, match history gaps, crosshair profile switching, server list updates, and FPS reports. Improved the Welcome Guide, motion settings, and Account Guard prompts.

### Friend Chat

**Friend Chat uses the community server by default on shellshock.io and www.shellshock.io.** The userscript includes the client only. HUD editing, stats, crosshairs, and the rest of the mod work without a chat server.

1. Sign in at [shellshock.io](https://shellshock.io/) and open the speech bubble. Friend Chat uses your last successful connection on this site or the default community connection. No address or code is needed.
2. If the connection drops, chat retries automatically. If you see **Connect**, select it to retry. A red **Server down** indicator means the connection is unavailable.
3. Right-click a name in **Global Chat** and choose **Direct Message**, or enter a player ID in the sidebar to send a Better HUD friend request. Use the **Requests** tab to accept or decline.
4. To invite someone during a match, select **+ → Invite to Game**. If a room link is available, the recipient can use **Join Game** while the room is open. Invitations in Global Chat are visible to everyone there.

**Offline lookups for staff.** In Global Chat, replace `ID` in `/oldnames @ID` or `/id @ID` with a full player ID and press Enter. The owner and admins can look up players already known to the server. The owner can also type `/mod @` or `/vip @` and part of a name or ID, then click a match or press Tab. Check the ID before granting a role. Offline mentions last only as long as the message remains in recent history.

**Private nicknames** are saved in this browser for your account and chat connection. Right-click a friend and select **Add nickname**. To undo it, right-click again and choose **Reset nickname**. You can search for either name. A nickname for a Better HUD-only conversation may need to be set again if the host restarts and assigns it a new reference.

You can send a message before a game friend first opens Friend Chat. Their browser must confirm the friendship before delivery. The community host holds unconfirmed conversations in memory for up to seven days from the first message. Restarting the host clears pending messages and chat history. Recent history is limited to 100 messages per conversation and may be shorter for large messages.

Closing the panel keeps chat connected. The **Message Notification Sounds** switch starts on and remembers your choice after a reload. Find it alongside **Friend Chat Sounds** and **Enable Friend Chat** under **MODS → Chat → Friend Chat**. Turning off **Enable Friend Chat** hides the bubble, disconnects chat and cancels retries across updated tabs that share this site’s storage. To join again, turn the switch on, open the bubble and choose **Connect**. On supported servers, ten messages in five seconds start a 30-second sending pause.

### What's new in v6.10

- Improved frame pacing with Uncap FPS, Controlled Uncap and Target FPS.
- Added Faster Map Drawing, Faster Screen Clearing for NVIDIA on Windows, and the optional High-Performance GPU setting. High-Performance GPU takes effect after a reload.
- Reduced background work in menus and during play. Particle rendering changes keep 3D player nametags visible.
- Restored the King of the Coop takeover sound when a late frame drops the original cue.

### From v6.9

- **Chat While Dead:** a new fix under **MODS ▸ Gameplay ▸ Game Fixes**, on by default. Pressing Enter right after you die opens chat, without pressing Esc first.
- **Long Chat History:** Infinite Chat History is now **Long Chat History**, with a **Chat History Limit** of `500`, `1,000` or `2,000` lines.
- **Chat Countdown:** up to 3 typed-ahead lines wait at a time. Backspace in an empty box takes the last one back, and **Shift+Backspace** drops them all.
- **Progress Range & Sessions:** Match History's Progress page shows your last `50`, `100` or `250` matches or **All** of them, compares your last 10 matches with the 10 before, and adds a **By session** table.
- **Clickable Links in Chat:** a new switch in **MODS ▸ Chat**, on by default. Web links said in chat (`https://`, `http://`, `www.`, or `discord.gg/...`) are underlined — click a link, confirm the exact address, and it opens in a new tab.
- **Chat Mentions: Tab Badge & Ping Volume:** two new options inside the Chat Mentions gear: **Show Mentions in Tab Title** shows an unread `(N) ` count while you're in another tab (clears on return), and **Ping Volume** adjusts the mention chime from `0%` to `100%` with a preview on release.
- **Discord-Safe Copy as Text:** Match History's **Copy as Text** now stays under Discord's 2,000-character limit even in large King of the Coop matches (progressively shortens names, drops coop columns if still over, or splits teams across two copy steps).
- **Faster Screenshots & Lighter Overhead:** stats screenshots share the Latin-only font embedder, chat features share one ordered chat-line pipeline, and idle home-screen polling was reduced by ~30%.
- **Settings Shade & Menu Sound Fixes:** fixed the dark backdrop behind Settings appearing with noticeable latency, and made menu opening sounds recover cleanly when browser audio is briefly suspended or interrupted.

New in v6.9.4: **Rejoin Last Game**, **Hide Other Players' Names**, **CS2 crosshair codes**, a MODS search that forgives typos, and **Update available** on the Other Mods cards.

Also new in v6.8: Hide HUD Key, Smoother Long Matches and case-sensitive Skip Duplicate Messages. [Full changelog ↓](#changelog)

---

## Features

Want to see it first? The **[Better HUD site](https://virojet.github.io/)** shows the main features in short animated demos.

| Feature | What it does |
|---|---|
| **Crosshair editor** | Build any crosshair with a live preview, save it as a profile, share it as a code (or bring one in from Valorant or CS2), and switch in one click |
| **HUD controls** | FPS / ping display, hide any HUD element or all of it with one key, long chat history, @ mentions in chat, volume and FOV sliders, tab-out key |
| **Effects & FPS** | Hardware profiles, Uncap FPS, Limit FPS, Menu FPS, Steady Frames, Adaptive Resolution and FPS Check, disable anti-aliasing, hide bullets / explosions / splats / particles |
| **Server picker** | Choose your region from the home screen, with live ping |
| **Stats tracker** | Live scoreboards, session K / D / KDR, optional King of the Coop time, captures and takeovers, an end-of-match overlay, league-style pictures, and a match history you can search, filter, chart and export |
| **Inventory favorites** | Star inventory items, list them first, keep them in your backup file and count how many you own |
| **Legacy sounds** | Classic weapon and game sound effects |

<details>
<summary><b>Full feature list</b></summary>

#### HUD & widgets
- **FPS / Ping display** with frametime mode, a session timer counting from page load or match start, an optional see-through box, and customizable values
- **Stack FPS & Ping**: puts Ping back under FPS in the in-game box, as before Shell Shockers 1.2, instead of side by side. Off by default (**MODS ▸ HUD**)
- **Server-region picker** integrated into the home screen with live ping
- **GUI Scale**: a slider for the size of the HUD, menus and chat, weighted toward making them smaller. The crosshair keeps its size
- **Hide individual HUD elements**: chat, kill feed, egg count, player list, ammo, grenade count, HP bar, scope lines, best-streak counters, challenges, the Chick'n Winner button
- **Long Chat History**: keeps older chat lines up to your **Chat History Limit** (500, 1,000 or 2,000 lines); pause or open chat and scroll back. Off keeps the game's newest 5 messages
- **Copy Chat**: a button under **MODS ▸ Chat** that copies the chat the game still has as plain text
- **Join From Chat** lets you confirm a room code in game chat or a Shell Shockers room link in game chat, direct messages or Global Chat.
- **Crosshair Codes in Chat**: a crosshair code said in chat is underlined; hover it to see the crosshair, click it to save it as a profile. On by default
- **Clickable Links in Chat**: web links said in chat (`https://`, `http://`, `www.`, or `discord.gg/...`) are underlined; click to confirm the exact address and open in a new tab. On by default
- **Friend Codes in Chat**: a friend code said in chat (like `ABC-123-DEF`) is underlined; click it and confirm to send that player a friend request. On by default
- **Chat Mentions**: type @ in chat to pick a player's name from a list. When someone says your name, you hear a ping (with adjustable **Ping Volume**) and get an unread `(N) ` tab-title badge while in another tab. The gear toggles ping, `@`-only mode, volume, and tab-title badge. On by default
- **Chat Countdown**: shows how long the game makes you wait before your next chat message, and lets you type ahead: up to 3 lines wait and send themselves as soon as the game allows. Backspace in an empty box takes the last waiting line back; **Shift+Backspace** drops them all. Off by default
- **Skip Duplicate Messages**: stops a chat message that repeats the one you sent right before it, since the game filters repeats out. Capital letters count, as in the game. On by default
- **Rejoin Last Game**: left a match, lost your connection, got kicked or closed the tab? For 5 minutes a **Rejoin** button next to Play shows that match's map and takes you back into it, also after a reload. Its x hides it. On by default (**MODS ▸ Menus ▸ Rejoin Button**)
- **Auto-Accept Friend Requests**: accepts every friend request you get, the same as **Accept** in the game's Friends window, and shows who was added. It checks once a minute on the home screen, never during a match. Off by default (**MODS ▸ Menus**)
- **Instant Chick'n Winner**: one click cracks the egg in the Chick'n Winner egg game instead of six. On for new installs (**MODS ▸ Menus**)
- **Quick Quit**: Quit in the pause menu leaves at once, without the confirm pop-up. Off by default (**MODS ▸ Menus**)
- **Quick Team Switch**: switching teams on the pause screen changes teams at once, without the confirm pop-up. Your score still resets and the game's team-balance rules still apply. Off by default (**MODS ▸ Menus**)
- **Disable Toasts**: hides Better HUD's pop-up messages at the top of the screen, such as "Copied to clipboard." A few warnings still show: a game update breaking part of Better HUD, two copies running at once, and Match History getting too big. Off by default (**MODS ▸ Menus**)
- **Coop Icon Size**: a slider in **MODS ▸ HUD** that makes the King of the Coop marker over the coop smaller, so it covers less of the players on it
- **Hide HUD Key**: a key in **MODS ▸ HUD**, none set by default. In a match it hides the whole HUD at once, for clips and screenshots; press it again to bring it back. The crosshair and the scope stay, and leaving the match turns it off
- **Volume and FOV sliders** added directly to the pause menu, each with a reset button
- **Auto Fullscreen**: clicking into a match goes fullscreen, and in Chrome and Edge Esc only pauses, like F11
- **Tab-out key**: release pointer lock without snapping the camera
- **Chat While Dead** (a Game Fix, on by default): Enter opens chat right after you die, without pressing Esc first

#### Crosshair editor
- **Profiles**: save / load / duplicate / export / import, with a visual **gallery** you can reorder by dragging
- **Valorant codes**: Import also takes a crosshair code copied from Valorant and turns the shape and color of your main crosshair into a profile
- **CS2 codes**: Import also takes CS2 and CS:GO share codes (`CSGO-…`), and a CS2 code said in chat can be clicked like the others. Anything Shell Shockers can't show, like T-style, is named in the import message
- **Starter crosshairs** to try, and a **quick picker** of small previews under GALLERY
- Color, length, width, gap, opacity, rotation, scale, outline (with an on / off switch for the arms and the dot), dot shape, dot outline color and width
- Static (outer) lines, plus-shape dot, rounded dot, and more
- Live preview with Sky, Grey, Dark and White backgrounds
- **Undo / Redo / Revert**, with Ctrl+Z and Ctrl+Y
- **Per Weapon** (off by default): use one of your saved profiles for each weapon, while you hold it

#### Effects & FPS
- **Uncap FPS** lets the game render above the display refresh rate. Set **Limit FPS** to reduce power use or leave it off. The limit works independently of Uncap FPS. Open **FPS & Ping** for hardware profiles, frame pacing and the frametime graph.
- **Hide Bullet Splats:** hide the small bullet wall-impact puff while keeping grenade smoke and rocket trails
- **Stats window:** desktop coop teams side by side, optional **Kill Bars** and **Highlight Your Name**, plus renaming a match by clicking its name/code chip
- **3D Resolution & Ultrawide Scaler** adjusts the 3D view while keeping menus sharp. Use Auto or choose 50–100% with the gear. **Center Ultrawide HUD** requires this scaler.
- **Steady Frames** evens out frame timing on displays running at 120 Hz or more when Uncap FPS and Limit FPS are off. **RAM & Background GPU Optimizer** clears temporary caches and caps hidden rendering at 2 FPS.
- **Light Anti-Aliasing** is under the Disable Anti-Aliasing gear. On Ultra, it reduces sampling from four to two when Disable Anti-Aliasing is off. Reload to apply it.
- **FPS Check**: measures your frame rate, finds common causes of low FPS (the graphics card not in use, a battery saver, the game stuck at half resolution, Graphics Detail lowered by the game) and says how to fix each one. **Copy** puts a picture of the report on your clipboard
- **Disable Anti-Aliasing**: turns off edge smoothing, which can raise FPS on a weak graphics card (press **F5** after changing it)
- **Menu FPS** (Off by default): the frame rate while you aren't in play. Shell Shockers 1.2 draws only half your screen's refresh rate in the pause menu and after you're eliminated; a number up to your refresh rate sets the rate there and on the home screen. No reload needed
- Hide bullet projectile meshes, explosion fire, yolk burst, damage splats or shell-casing burst, or all of them at once with **Disable All Particles** (smoke stays visible)
- Audio thread optimization (reduces GC sweeps and audio-thread stutter)

#### Stats tracker
- **Match History Button** shows the clock at the top right. Click it to open saved matches. Hiding the clock keeps your history intact.
- **Hold to Open Stats Menu** is under **MODS → Stats**. Release the Stats Hotkey to close the menu.
- Local K / D / KDR session tracking with an end-of-match overlay
- **Match History** saves your matches with scoreboards, maps, modes, servers and durations. **Saved Match Limit** keeps the last 40 (the default), 100, 250, 500 or 1000, or Unlimited; matches you keep always stay. Search player names, match names, maps, servers, codes or dates, filter by mode, map and a day or date range, and click a match's name to rename it. Tick matches to keep, unkeep, delete or export them together. Export JSON / CSV, and **Import Stats** brings an export back without touching the matches you have. The match you're playing is the first row. **Show Match FPS** adds measured performance; **Personal Records** shows your best kills and KDR
- **Progress**: the chart button in Match History shows your KDR or kills over your last 50, 100 or 250 matches, or All, with a 5-match average (click a dot to open that match) and your last 10 matches against the 10 before. Below it: your matches, average kills and KDR by map, by mode and **By session** (matches played without a break of more than 30 minutes). It follows the filters
- **Stats Style**: Copy Image and Download draw Better HUD's own picture, or a league's result card: Shell Strike, ShellStrike2, Shell Ranked, Shell Blitz, Shell Drill, OG Stats Mod or Nameless
- **Show Guns** (off by default): each player's gun by their name in the stats window, Match History and the pictures
- **Match Time**: **Time in Lobby** (the default) counts the whole time in the match, waiting, respawns and menus included; **Time Spawned In** counts only time playing
- **Copy as Text**: copies a match as text for Discord, each team's table in a code block so the columns line up
- **Hide Other Players' Names** (off by default, **MODS ▸ Stats**, or the eye button next to Download): Copy Image, Copy as Text and Download show everyone else as Player 1, Player 2 and so on. Your own name, the teams and your Match History keep the real names
- **King of the Coop Stats** (off by default, **MODS ▸ Stats**): each player's time on the coop, captures and takeovers in the King of the Coop scoreboard, match history and CSV export. Matches saved before show a dash. Needs Stats Tracker on
- **When King of the Coop Ends** (off by default, **MODS ▸ Stats**): when a team wins a King of the Coop game, copy the scoreboard picture to the clipboard or download it. Needs Stats Tracker on
- Click **Match Stats** above the weapon selector to open the live scoreboard. You can also focus its title and press Enter or Space.
- Configurable hotkey

#### Visual & audio
- **Legacy Sounds**: classic weapon and game sound effects

#### Other
- Export / import settings as shareable codes
- **Backup File**: save settings, crosshairs, favorites and match history to one file and load it in another browser. Loading asks what to bring back (MODS settings, your current crosshair, each profile, favorites, match history and records) and shows the changes before anything is saved
- **Local Storage**: a card in **MODS ▸ Manage** that shows how much of your browser's storage Better HUD, Match History and your crosshairs use
- **Clear Local Settings & History** clears recognized HUD settings and match history for the current site after confirmation. Chat keys, server records and the install count marker are separate.
- **Favorites First**: the inventory items you've starred come first, ahead of the rest. Off by default (**MODS ▸ Menus**)
- **Inventory Count**: a card with how many hats, stamps, guns, grenades and melee weapons you own, out of everything the game lists. Off by default (**MODS ▸ Menus**)
- Scroll through the sections or select one from the left or top bar. Enable **MODS → Menus → Advanced Settings** for **Effects** and **Gameplay**. The optional **Changed** tab is a separate filter. Search can also find hidden advanced options and Crosshair controls.
- **Advanced Settings**: off by default. Shows the Effects and Gameplay tabs, and explanations under the **MODS ▸ Manage** buttons
- **Game Fixes**: workarounds for bugs in the game itself, in **MODS ▸ Gameplay**. One switch for all, and a gear that opens **Chick'n Winner Fix**, **Early Respawn Guard**, **Blank Egg Fix** and **Chat While Dead** one by one
- **Changed** page (optional): only the settings you've changed, each with its own Reset. Enable **MODS ▸ Menus ▸ Show Changed Tab** to show it; off by default
- **Copy Support Info**: a short report for bug reports (version, browser, graphics card, what failed to load). Nothing is sent anywhere
- **Welcome Guide**: the three-step setup a new install opens with; open it again from **MODS ▸ Manage**
- In-game pop-ups for codes and confirmations instead of browser popups
- **Check for updates** (the arrows button at the bottom of the MODS tab), with **Up to date** beside it, or an **Update** button that shows how to get the new version
- **Update available for other mods**: **MODS ▸ Other Mods** cards say when a newer version of a mod you have installed is out, with an **Update** link
- **Reduced motion**: with your system's reduce-motion setting on, dialogs, toasts and the MODS and Crosshair pages appear without moving
- Settings persist via `localStorage`

</details>

---

## Using it

- **Find everything** under the game's **Settings** menu, in the **MODS** and **CROSSHAIR** tabs.
- **Search** (open Settings and start typing), or pick a section in the left or top bar. Each setting's description is under its name.
- **See what changed** by clicking the **Better HUD** version at the bottom of the MODS tab.

---

## More mods by Virojet

Each one is its own userscript. Install any of them next to Better HUD; they update themselves the same way.

| Mod | What it does | |
|---|---|---|
| **[Smoke Logo](https://github.com/Virojet/Shell-Shockers-Smoke-Logo)** | Add your own logo to grenade and rocket smoke | [Install](https://raw.githubusercontent.com/Virojet/Shell-Shockers-Smoke-Logo/main/Shell-Shockers-Smoke-Logo.user.js) |
| **[Shellstrike Mod](https://github.com/Virojet/Shell-Shockers-Shellstrike-Mod)** | Shellstrike-themed smoke and effects | [Install](https://raw.githubusercontent.com/Virojet/Shell-Shockers-Shellstrike-Mod/main/Shell-Shockers-Shellstrike-Mod.user.js) |
| **[Mod Menu](https://github.com/Virojet/Shell-Shockers-Mod-Menu)** | One menu to switch your mods and themes on or off, with game sounds on every control | [Install](https://raw.githubusercontent.com/Virojet/Shell-Shockers-Mod-Menu/main/Shell-Shockers-Mod-Menu.user.js) |
| **[Gun Sounds](https://github.com/Virojet/Shell-Shockers-Gun-Sounds)** | Pick weapon, meme or your own sounds for shots, melee swings, reloads and the empty click | [Install](https://raw.githubusercontent.com/Virojet/Shell-Shockers-Gun-Sounds/main/Shell-Shockers-Gun-Sounds.user.js) |
| **[Valorant Kill Sounds](https://github.com/Virojet/Shell-Shockers-Valorant-Kill-Sounds)** | Valorant-style kill sounds and banners that climb with your streak, from fifteen packs or your own files | [Install](https://raw.githubusercontent.com/Virojet/Shell-Shockers-Valorant-Kill-Sounds/main/Shell-Shockers-Valorant-Kill-Sounds.user.js) |
| **[Valorant Sensitivity](https://github.com/Virojet/Shell-Shockers-Valorant-Sensitivity)** | Use your Valorant sensitivity, typed in or read from Valorant's settings, from the hip and scoped | [Install](https://raw.githubusercontent.com/Virojet/Shell-Shockers-Valorant-Sensitivity/main/Shell-Shockers-Valorant-Sensitivity.user.js) |
| **[Stats Mod](https://github.com/Virojet/Shell-Shockers-Stats-Mod)** | Better HUD's Match History on its own, for players who don't want the rest. Skip it if you use Better HUD | [Install](https://raw.githubusercontent.com/Virojet/Shell-Shockers-Stats-Mod/main/Shell-Shockers-Stats-Mod.user.js) |
| **[Crosshair Mod](https://github.com/Virojet/Shell-Shockers-Crosshair-Mod)** | Better HUD's crosshair editor on its own, with the same saved crosshairs. It steps aside when Better HUD runs | [Install](https://raw.githubusercontent.com/Virojet/Shell-Shockers-Crosshair-Mod/main/Shell-Shockers-Crosshair-Mod.user.js) |
| **[Blossom V4 Theme](https://github.com/Virojet/Shell-Shockers-Blossom-V4-Theme)** | Black and pink menus over cherry blossom art, a pink HUD and "You blossomed" kill messages | [Install](https://raw.githubusercontent.com/Virojet/Shell-Shockers-Blossom-V4-Theme/main/Shell-Shockers-Blossom-V4.user.js) |
| **[Cherry Blossom Theme](https://github.com/Virojet/Shell-Shockers-Cherry-Blossom-Theme)** | Pink menus, a plum background and falling petals | [Install](https://raw.githubusercontent.com/Virojet/Shell-Shockers-Cherry-Blossom-Theme/main/Shell-Shockers-Cherry-Blossom.user.js) |

---

## Troubleshooting

<details>
<summary><b>The MODS and CROSSHAIR tabs don't appear</b></summary>

<br>

Make sure Tampermonkey is on and **Allow User Scripts** is enabled ([how](#allow-user-scripts)), then reload the game with **F5**. Check that Better HUD is switched on in the Tampermonkey dashboard.

</details>

<details>
<summary><b>An update isn't showing up</b></summary>

<br>

Click the Tampermonkey icon → **Utilities** → **Check for userscript updates**, wait a few seconds, then reload the game with **F5**.

Still on the old version? Tampermonkey skips a script that is switched off, that you edited, or that has its updates turned off. Install again from the [button at the top](#install). Your settings are kept.

</details>

<details>
<summary><b>A message says Better HUD's main file didn't load</b></summary>

<br>

Your script manager couldn't download Better HUD's code from GitHub. Reload the game with **F5** to try again. If this keeps happening, install again from the [button at the top](#install). Your settings are kept.

If your network blocks GitHub, as some schools do, open the game once on another network. The file is saved after that.

</details>

<details>
<summary><b>The game runs at a low FPS</b></summary>

<br>

Open **MODS ▸ FPS & Ping** and press **Run Check** at the bottom. It looks for common causes, like the browser not using your graphics card or a battery saver holding the game to 30 FPS, and tells you how to fix each one. Press **Copy** to share a picture of the report when you ask for help.

</details>

<details>
<summary><b>The game doesn't start, and a message says another userscript changed its code</b></summary>

<br>

Another userscript rewrote the game's code in a way that stops it from loading. Turn your other userscripts off one at a time in Tampermonkey and reload with **F5** each time, until the game starts: the last one you turned off is the cause. Better HUD itself is fine to keep on.

</details>

<details>
<summary><b>Something broke after a Shell Shockers update</b></summary>

<br>

Open **MODS ▸ Manage** and press **Copy Support Info**, then [open an issue](https://github.com/Virojet/Shell-Shockers-Better-Hud-Mod/issues) or post in the [Discord](https://discord.com/invite/yWnDAYKA9n) and paste it. It lists which game patches didn't apply and anything else that failed to load. You can also press **F12**, open **Console**, and look for the `[Better HUD] Game patches:` line: if it ends with `NOT applied: …`, the game changed something the mod relies on. If part of Better HUD can't attach to the updated game, it also shows a short message once per game update, naming the feature.

</details>

---

## Compatibility

Works on **shellshock.io and 70+ mirror domains**, in any browser that runs Tampermonkey or Violentmonkey.

<details>
<summary>Show all domains</summary>

<br>

`shellshock.io`, `algebra.best`, `algebra.vip`, `biologyclass.club`, `deadlyegg.com`, `deathegg.world`, `eggboy.club`, `eggboy.xyz`, `eggcombat.com`, `egg.dance`, `eggfacts.fun`, `egghead.institute`, `eggisthenewblack.com`, `eggsarecool.com`, `geometry.best`, `geometry.monster`, `geometry.pw`, `geometry.report`, `hardboiled.life`, `hardshell.life`, `humanorganising.org`, `mathactivity.xyz`, `mathactivity.club`, `mathdrills.info`, `mathdrills.life`, `mathfun.rocks`, `mathgames.world`, `math.international`, `mathlete.fun`, `mathlete.pro`, `overeasy.club`, `risenegg.com`, `scrambled.tech`, `scrambled.today`, `scrambled.us`, `scrambled.world`, `shellshockers.club`, `shellshockers.life`, `shellshockers.site`, `shellshockers.us`, `shellshockers.world`, `shellshockers.xyz`, `shellsocks.com`, `softboiled.club`, `urbanegger.com`, `violentegg.club`, `violentegg.fun`, `yolk.best`, `yolk.life`, `yolk.rocks`, `yolk.tech`, `yolk.quest`, `yolk.today`, `zygote.cafe`, `shellshockers.best`, `eggboy.me`, `algebra.monster`, `combateggs.com`, `deathegg.life`, `eggbattle.com`, `egggames.best`, `eggshock.com`, `eggshock.me`, `eggshock.net`, `eggshooter.best`, `eggshooter.com`, `eggwarfare.com`, `eggwars.io`, `scrambled.best`, `shellgame.me`, `shellplay.live`, `shellshock.guru`, `shellshockers.ca`, `shellshockers.today`, `shellshockers.website`, `shellshockers.wiki`, `yolk.monster`.

</details>

---

## Privacy

[Privacy & notices](./PRIVACY.md) explains local data, optional connections and reporting. The read-only notice opens after you close the update screen. The first installation still opens the Welcome Guide.

Better HUD stores HUD settings, crosshairs, presets, and match history in your browser. Sharing stats sends the selected scoreboard to the conversation you choose. Check the player names before sharing. HUD backups omit chat keys, messages, and moderation notes.

The mod can read game scripts and language resources from the game site. **Legacy Sounds** downloads audio from a pinned GitHub revision when enabled. Stats and FPS report images can use Google Fonts.

Your script manager downloads Better HUD's code from this repository when you install it, and once for each new version. Tampermonkey checks the file against the hash in the install file and refuses it if it was changed. The Greasy Fork edition downloads only its translations this way.

With optional background checks enabled, the GitHub edition gets version information from this repository and the [Mod Hub catalog](https://github.com/Virojet/virojet.github.io/blob/main/site/catalog.json). These requests can use jsDelivr as a fallback. Automatic checks cache successful results for 30 minutes and one day respectively. The first stats screenshot or FPS Check picture loads the integrity-checked html-to-image library from cdnjs or jsDelivr.

If you choose one-time install reporting, the GitHub edition sends one request to [Abacus](https://abacus.jasoncameron.dev). It omits credentials and the referrer and includes no player ID, settings, or stats. After a successful request, the site’s `ssb-install-counted` setting prevents another count. **Clear Local Settings & History** preserves that setting. Chat browser keys are stored separately in IndexedDB.

### Chat and shared content

Review the server address before choosing Join or Connect. The default server is community-hosted. The connection uses a secure WebSocket through ngrok. The relay and server can process chat traffic. Messages are not end-to-end encrypted. Keep sensitive information out of chat. The mod does not send your game password or sign-in token.

Only connect to a host you trust. After you connect, that server can see your player ID, browser public key, individual friend checks, messages, and shared scoreboards. Connecting shares your Friends display name with Global Chat, or your in-game name if no display name is set. The server keeps observed homepage and Friends display name changes with timestamps across updates, with no automatic expiration. The owner and admins can review these histories, including older names whose source is unknown. The server handles typing and read status in direct messages and remembers your block list. The game friend list stays in your browser. The server stores Better HUD friend requests and accepted contacts. The owner and admins see recent moderation actions including temporary bans. The server can read direct messages. Server operators control access, moderation, and retention.

The browser stores your chat key and last successful connection separately from HUD settings. Returning players can reconnect automatically on the same game site when the saved account and server match. A browser key identifies a returning browser and does not establish ownership of a Shell Shockers account. The owner and admins can see participant IDs and manage timeouts and bans. Ban reasons stay in the browser of the staff member who entered them.

On the community server, you can open links and play YouTube videos. The host does not fetch link previews. On other servers that support previews, **Load preview** asks the host to fetch the page and possibly an image. **Play video** contacts YouTube through its privacy-enhanced player. Opening an external link sends your browser to that site. A supported Shell Shockers room link opens a join prompt in your game when **Join From Chat** is on. Game invites use Shell Shockers’ own invitation feature.

## Changelog

#### v8.0.2 — current

[Fix for the missing Shuffle button beside inventory search](./CHANGELOG.md#802)

#### v8.0.1

[Disconnect Friend Chat across open tabs](./CHANGELOG.md#801)

#### v8.0.0

[Continuous settings navigation, performance profiles, HUD editing and privacy notices](./CHANGELOG.md#800)

#### v7.7.1

[Fix for FPS dropping by half at startup](./CHANGELOG.md#771)

#### v7.7

[Map rendering, Uncap FPS and a link to the Better HUD website](./CHANGELOG.md#77)

#### v7.6.1

[Randomize button alignment, hover animation & stamp preview fix, circular logo, and better coexistence with other userscripts](./CHANGELOG.md#761)

#### v7.6

[Faster rendering (+9.9% unlimited speed, +8.5% 1% lows), Better Inventory for v1.2, background tab audio mute & KotC fixes](./CHANGELOG.md#76)

#### v7.5

[Much faster Uncap FPS on strong PCs, with less delay](./CHANGELOG.md#75)

#### v7.4

[Updates without reinstalling and a smaller install file](./CHANGELOG.md#74)

#### v7.3

[Aim smoothness, HUD & WebGL2 performance upgrades](./CHANGELOG.md#73)

#### v7.2.1

[Performance and Friend Chat changes](./CHANGELOG.md#721)

#### v7.2

- Added Steady Frames, background cleanup, 3D resolution controls, ultrawide HUD centering and Light Anti-Aliasing. Updated Basic and Advanced settings.
- Fixed current-player stats after rejoining. Updated the display name prompt and added offline chat lookups, mentions and role commands for authorized staff.
- [Full v7.2 changelog](./CHANGELOG.md#72)

#### v7.1.17

- **Friend Chat** — Right-click a message to reply in Global Chat or a direct conversation. If your name is blank or Player, you can choose a Friends display name when you join.
- **Badges** — The chat owner can award a gold VIP badge. Show or hide it in Chat settings. The crown now lines up with the other badges.
- **Members** — The member list fills the chat window. Use Back to chat to return to your conversation.

#### v7.1.15

- **Global Chat → Members** groups online and offline members. The owner and admins can search by player ID, Friends display name or in-game name and open a profile even if the player never posted. Offline names come from the last chat connection.
- **Account Guard** waits for Shell Shockers to sign in before attaching. Friend Chat retries when a previous connection is still closing and resumes after returning to a cached game tab.

#### v7.1.14

- Choose **Join chat** on the home screen to connect automatically. Members refreshes while open. Declining keeps you offline until you open chat yourself.
- A browser without the original key opens Global Chat in read-only guest mode. Guests cannot post, read direct messages or appear as the account holder. Choose **Recover chat access** for optional owner verification. The approved browser reconnects automatically.
- In Global Chat, the owner and admins can click a visible YouTube, Twitch, Discord, Greasy Fork or GitHub badge in **Members** or a player profile to open its link in a new tab. Hidden badges and badges without links still show their icons.

#### v7.1.13

- Friend Chat remembers your last successful connection when you switch it off. Open the bubble to reconnect after switching it back on.
- Lost access to your original browser? Choose **Request new browser link**. Send your player ID and the 10-minute code privately to the chat owner. Click **Connect** after approval.
- The owner must verify the player independently. Approval replaces the old browser and clears its temporary private conversations. Friends, badges, name history and moderation records stay on the server. Staff accounts are excluded.

#### v7.1.12

- In Global Chat, the owner and admins can right-click an online player in **Members** and choose **Direct Message**. It works even if the player has never posted. Opening the conversation sends nothing.

#### v7.1.11

- The owner and admins can see all assigned badges in the Global Chat directory and player profiles, including badges hidden from public messages. Active timeouts have a clock and an end time.
- **/dev @player** now accepts GitHub profile and repository links alongside Greasy Fork profile and script links. Developers can show both badges and switch them on or off separately.
- The owner can remove GitHub with **/dev @player github off** or Greasy Fork with **/dev @player off**.

#### v7.1.10

- Discord server owners and Shell Shockers mod developers can display badges next to their names in Global Chat and direct messages.
- The chat owner uses **/dc @player** or **/dev @player**. Add a Discord invite or Greasy Fork profile or script link to make it clickable. Add **off** to remove a badge.
- Switch each badge on or off in Chat settings. Changes apply to new messages.

#### v7.1.9

- Right-click a friend or their direct conversation and choose **Add nickname**. Use **Edit nickname** to change it or **Reset nickname** to restore their display name.
- Search by nickname or display name. Nicknames appear in your Friends list, conversation header and direct messages. Global Chat and mentions keep public names.

#### v7.1.8

- Right-click a name, message or friend for **Direct Message**, **Mute chat** and **Block player**. Staff can choose **Timeout** or **Ban**. Bans require a reason and confirmation.
- Messages show the time they were sent in your local time zone. Badge switches apply immediately to new messages.
- You can send a game friend their first message while they’re offline. It waits for their friends list to confirm the friendship. Returning players see unread counts and recent conversations first.
- Friend Chat connects automatically. A red **Server down** indicator appears during outages. Bans have a separate notice. During a timeout you can read messages and keep your draft while the countdown runs.

#### v7.1.4

- Copy your player ID with the icon inside the right end of the Friends or Requests search box.
- Type **@** and choose a display name to ping someone. Hover over a shield to see **Moderator** or **Admin**, or over the crown and creator badges to identify them. Moderators can hide their shield in Settings.
- Use **+ → Invite to Game** to share your room privately or with everyone in **Global Chat**. Open **Join Game** in the message to return while the room is available.
- Accepted Better HUD friends can receive messages and game links while offline. These remain in recent chat history until the server restarts or the messages age out. Online indicators now reflect chat connections too.
- The typing indicator stays on one line. The owner and admins can page through recorded names. The server keeps new name changes across updates without the previous 50-name limit.

#### v7.1.3

- Switch between **Friends** and **Requests** in one click. **Connected** sits to the left of Settings. Use the top-left arrow to return to chat.
- **Global Chat** and direct messages use your Friends display name, or your in-game name if it is blank. Existing messages keep their original names and badges.
- Open Settings to switch badges on or off. Name colors and optional friend code sharing have been removed. Right-click a player to block them and use **Unblock** on a folded message.
- Moderators can mute or ban players for up to one week. Moderators and admins can open the shield for ban information. Player profiles now separate identity, history and actions.

#### v7.1.2

- **Friend Chat** uses your Friends display name. Change it with the gear in chat. New names and badge settings apply to future messages. Old messages keep their original names and badges while they remain in chat history.
- **Add Friend** lets you enter a player ID. Open **Requests** under search to accept or decline. Click a name in Global Chat to message someone.
- Right-click a chat to mute its alerts or a player to block them. Blocked messages appear as a silent count. Choose **Show messages** to read them.
- Open the gear to show or hide badges. The owner and admins can see player IDs, the connected member list, and separate histories for homepage names and Friends display names. Admins cannot moderate the owner or other admins. Moderators cannot time out admins.

#### v7.1.1

- Connecting to Friend Chat now joins **Global Chat** automatically. Click a name to send a direct message. Enter a player ID in the sidebar to send a Better HUD friend request. Game friend codes still work separately.
- Right-click a chat to mute its alerts. Press **Tab** to complete an @mention. Repeating the same message in one chat has a 30-second wait.
- Creator badges open YouTube or Twitch. The server owner can assign roles and badges. Moderators can issue timeouts of up to a week. Admins can manage bans and longer mutes.
- The owner can see connected members, player IDs and recent display names. Staff with admin access can see moderation records and any friend code you choose to share in Chat settings.

#### v7.1

- Select **•••** on a message to reply, react or block a player. You can edit your text messages and delete your own posts.
- Direct messages show typing dots and **Sent**, **Delivered** or **Read**. The other player sees when you type and when the conversation is open.
- Joining Global Chat shares your display name with the room. Type **@** and choose a player to mention them. The server owner can pin a message above the conversation.
- Open the gear in Friend Chat to choose a color for new messages or unblock a player. Blocking collapses their messages and silences alerts.

These features require an updated chat server. Older clients may keep a copy of a message after you edit or delete it.

#### v7.0.3

Open a Shell Shockers room link in a direct message or Global Chat and choose **Join Game** to play in the same tab. If you're already in a match, choose **Join** to switch or **Stay** to return to your conversation. Manage this in **MODS → Chat → Join From Chat**.

#### v7.0.2

- Global Chat shows player names without the number suffix. If a friends profile has no name, Better HUD looks for the player's in-game name. Messages with no available name show **Player**.
- A gold crown beside a name in Global Chat or a direct message identifies the verified owner of the community server. The owner can turn it on or off in Friend Chat.

#### v7.0.1

Open the speech bubble on [Shell Shockers](https://shellshock.io/) to join the Better HUD community server. A previously saved local or custom server still takes priority. Friend Chat remains optional.

#### v7.0.0

See [what’s new in v7](#whats-new-in-v72) for the new controls, setup, and fixes.

#### v6.10.3

- Moved **Local Storage** to the bottom of **MODS ▸ Manage**, below **Remove All Mod Data**.

#### v6.10.2

- **Account Guard** shows a confirmation pop-up when you choose **Temporary unlock**. Check the duration, then choose **Unlock** or **Cancel**.

#### v6.10.1

- **Account Guard** is on by default. If you previously turned it off, your saved choice carries over.
- Added a hat-and-glasses icon beside **Account Guard** in MODS and a compact **Temporary unlock** button with a lock icon.
- The in-game changelog now groups the **v6.10** performance optimizations together ahead of the takeover sound fix.

#### v6.10.0

See [what's new in v6.10](#whats-new-in-v610) for the performance updates and fixes.

#### v6.9.15

**Account Guard** was introduced in **Settings > MODS > Account Guard** to block supported Firebase email and password changes in this tab. Check the status and recent events there. Confirm a temporary unlock for 1, 3 or 5 minutes to make your own changes. Sign-in and password reset remain available.

Only the switch and duration are saved locally by Account Guard. Events stay in memory. A warning means a monitored method changed. Other scripts can bypass this protection, including by sending requests directly. Never paste untrusted code into the console.

#### v6.9.13

- **Stack FPS & Ping:** New in **MODS ▸ HUD**: puts Ping back under FPS in the in-game box, as before Shell Shockers 1.2, which shows them side by side. Off by default, and it works right away.
- **Menu FPS:** New in **MODS ▸ FPS & Ping**: the frame rate while you aren't in play, like in the pause menu and after you're eliminated. Shell Shockers 1.2 draws only half your screen's refresh rate there; Off keeps that, and a number up to your refresh rate sets it. It works right away, without a reload, and replaces **Uncap Menu FPS**: if that was on, Menu FPS starts at your full refresh rate.
- **Graphics Detail Stays Up With Target FPS:** Fixed **Target FPS** making Shell Shockers 1.2 lower its picture. With the game's **Graphics Detail** on Auto, the uneven gaps between Target FPS's frames looked like slow moments, so the game stepped down to a lower resolution without anti-aliasing (edges looked as if **Disable Anti-Aliasing** were on) and kept that for the next match. Target FPS now gives the game evenly spaced frames. **FPS Check** (**MODS ▸ FPS & Ping**) shows where Graphics Detail is: if it went down, play a minute or so on Auto to let it climb back, or set Graphics Detail to Ultra in the game's Settings.
- **Target FPS Under Uncap FPS's Gear:** **Target FPS** is back under **Uncap FPS**'s gear, next to **Controlled Uncap**, and it's now a simple FPS limit that also works with Uncap FPS off. Under your screen's refresh rate it leaves refreshes out evenly; with Uncap FPS on, it's the most frames Uncap FPS runs, above your refresh rate too. If you had a number saved there with Uncap FPS off, it did nothing before, so it was cleared once: set it again if you want the limit.
- **Jitter While Playing Fixed:** Fixed jitter in matches that came with v6.9.8, with **Uncap FPS** on or off. Better HUD's theme colors made the browser check the whole page again on every small change, like the crosshair spreading or a new kill line, so your mouse movement could reach the game late while the FPS counter looked fine. Those changes now take as long as they do without Better HUD. Themes look the same.
- **Spectate Camera Fix Removed:** Removed **Spectate Camera Fix** from **MODS ▸ Gameplay ▸ Game Fixes**. Since Shell Shockers 1.1 the spectate camera is inside the game's new engine, where the fix can't reach, so it only showed greyed out.

#### v6.9.12

- **Shell Shockers 1.2:** Works with the December 10, 2026 Shell Shockers update.
- **Match History and Stats:** Match History, the stats and the other features that follow the players in a match see them again after the update, and the message that Better HUD couldn't attach to part of the game no longer shows.
- **Uncap Menu FPS Fixed:** Shell Shockers now draws every other frame while your mouse isn't locked (on the death screen and in the pause menu). With **Uncap Menu FPS** on, it keeps your display's full frame rate there again.

#### v6.9.10

- **Pause-Menu FOV Slider:** New in **MODS ▸ Menus** (on by default): a **Field of View** slider with a **Reset FOV** button in the pause menu, under the volume slider when both are on. It changes the game's own FOV setting (60 to 90, default 72): the match shows the change as you drag, and letting go saves it.
- **FOV (Black Bars) Removed:** Removed **FOV (Black Bars)** and **Resize Everything** (MODS ▸ Gameplay). Shell Shockers now has its own Field of View setting, and the new pause-menu FOV slider changes it without black bars.
- **Compact MODS Settings:** Sliders, key pickers, lists and buttons in MODS are now half-width tiles that sit side by side like the switches: the name and value on top, the slider underneath with its limits at the ends, filled up to the knob. Rows of choices (like **When King of the Coop Ends**) and **Language** keep the full width.
- **Key Pickers:** Clicking a key setting (**Hide HUD Key**, **Stats Hotkey**, **Tab Out Key**, and the Welcome Guide's Stats Hotkey) now shows three dots in the same box until you press a key, and that key takes their place. Clicking plays the game's click sound, and saving a key plays its change sound.
- **New-Install Defaults:** A new install now starts with **Instant Chick'n Winner**, **Server Picker** and the **Match History** button on, as well as **Auto-pick Best Server**, **Rejoin Button** and the chat switches (**Join From Chat**, **Skip Duplicate Messages**, **Chat Mentions**, **Crosshair Codes**, **Clickable Links** and **Friend Codes in Chat**). If you already have Better HUD, your settings stay as they are.
- **Rejoin Button Shows Every Time:** For 5 minutes after you leave a match, on purpose or not, the home screen shows the **Rejoin** button right away, with that match's map, also after a reload. Its x hides it. **Rejoin After Leaving** is gone, since this is now how the button works.
- **More Reliable Mention Pings:** The ping when someone says your name now also plays when they type the name the game shows them for you (your safe name, with their **Safe Names** on or before your name is checked), and before the match has worked out which player is you. When the game's sound is paused, the ping waits a little longer for it instead of being skipped.
- **Auto-Accept Friend Requests:** New in **MODS ▸ Menus** (off by default): accepts every friend request you get, the same as pressing **Accept** in the game's Friends window, and shows who was added. It checks once a minute on the home screen, never during a match. Needs a signed-in account.
- **SFC Block Updated:** **SFC Block** catches the newest StateFarm Client cheat script again, and is much harder to get around. Normal players see no change.

#### v6.9.9

- **Fixed Missing Features After Some Reloads:** Fixed Better HUD sometimes showing the newest version while **King of the Coop Stats**, the **FPS display** options and the effect options stayed dimmed or missing. It happened when your script manager started Better HUD a moment after the game began loading, so its game patches were skipped. Better HUD now catches the game's code in time and applies them. If the game has already fully started, a pop-up offers a reload (that usually starts Better HUD in time), the affected options say they're off until the page reloads, and **Copy Support Info** notes the late start.
- **Glass Look Removed:** Removed **Glass Look** (MODS ▸ Stats). Match History, Progress, scoreboards, toasts and the changelog keep Better HUD's normal look.
- **Pinned Stats Matches the Pause Menu:** **Pinned Stats** on the pause screen has its blue title bar back, so the Match Stats box matches the Change Your Weapon box under it. Themes keep their own colors.
- **Uncap Menu FPS:** New in **MODS ▸ FPS & Ping** (off by default): the game holds itself to about 30 FPS whenever your mouse isn't locked, like on the death screen and in the pause menu. Turn this on and reload (**F5**), and it keeps your display's frame rate there too.
- **Friend Codes in Chat:** New in **MODS ▸ Chat** (on by default): a friend code said in chat (like `ABC-123-DEF`) is underlined. Click it and confirm, and a friend request goes to that player, the same as the game's **Add a Friend** box. Chat can only be clicked while the mouse is free, so pause first.
- **Quick Team Switch:** New in **MODS ▸ Menus** (off by default): clicking the team-switch button on the pause screen changes teams at once, without the confirmation pop-up first. Your score still resets, and the game's team-balance rules still apply.
- **Server Picker, UI Polish & Reliability Fixes:** **Server Picker** now appears immediately on load without popping in late, closes the Game Mode menu when clicked, matches its arrow animation speed, and fixes missing checkmarks on Shell Shockers 1.1. Also updated the Stats window's **Hide Other Players' Names** eye icon (open when off, crossed when on), shifted the MODS search text left so it stays clear on focus, and fixed reliability bugs across Session Time, Match History backup restore and deletion, direct room switches, Skip Duplicate Messages (including IME input), CS2 crosshair codes in chat, Settings clicks with Mod Menu and toasts, disabled slider rows, and Rejoin.

#### v6.9.8

- **Glass Look Across the Game UI:** Expanded opt-in **Glass Look** (MODS ▸ Stats, off by default) beyond the Stats window to style native game pop-ups, Play-with-Friends panels, home-screen tabs, profile pages, dropdown menus, pause panels, paused chat, in-game HUD overlays, spectator badges, and Better HUD dialogs/changelogs/mentions. Special artwork pop-ups stay untouched, zero glass styles mount when off, and third-party themes keep their own colors and borders.
- **Shell Shockers 1.1 Reliability & Bug Fixes:** Fixed **Early Respawn Guard** (`disableRespawn`), **Chat While Dead** spectator detection (`spectatingPlayerName` and `#spectate`), **Tab Out** and engine-hook recovery after WebGL2 context loss/recreation, **FOV (Black Bars)** King of the Coop capture-icon vertical alignment, passive late-injection engine-worker fallback (Chat Countdown decay and initial HUD sync), mirror-domain server region detection (`?up=`), **Rejoin** map-name fallback, and un-dimming 1.1 settings rows when late injection attaches worker hooks.
- **Theme Palette & Pinned Stats Polish:** Improved **Pinned Stats** and Stats panel theme styling so third-party themes (including Blossom V4, Fuji Dark, Fuji Dusk, Cherry Blossom, Gojo, and Dark Purple) harmonize cleanly without clashing colors or borders.

#### v6.9.7

- **Shell Shockers 1.1: Effect Options Are Back:** On Shell Shockers 1.1, **Hide Explosion Fire**, **Hide Yolk Burst**, **Hide Damage Splats**, **Hide Bullet Splats**, **Hide Shell Burst**, **Hide Bullets**, **Disable All Particles**, **Hide Scope Lines**, **Render Scale** and **Disable Anti-Aliasing** work again, and so does **Uncap FPS** (with Controlled Uncap and Target FPS) where the game draws in a background worker. Smoke always stays visible. Removed **Legacy Skins**, **Smart Auto Detail** and **Effects FPS** (not supported or handled natively by 1.1); Spectate Camera Fix remains dimmed on 1.1.
- **King of the Coop Stats on 1.1:** **King of the Coop Stats** (time on the coop, captures and takeovers) and **When King of the Coop Ends** work on Shell Shockers 1.1 again. Better HUD finds the coops in the map and checks them against the game's capture icon: on a map where they don't match, time on the coop isn't counted rather than counted wrong.
- **Friend Invites & Rejoin After Leaving:** Added **Friend Invites** in MODS ▸ HUD (`Show`, `Despawned` only, or `Hide` for the bottom-right friend invite and join-request pop-up) and **Rejoin After Leaving** in MODS ▸ Menus (off by default; keeps the Rejoin button available for 5 minutes even when you leave a match on purpose).
- **Live Stats & 1.1 Reliability Fixes:** Fixed intermittent missing live stats in Shell Shockers 1.1 matches by adding a passive engine-worker fallback when the page loads the game script before userscript injection finishes and refreshing stats immediately when pressing the Stats Hotkey. Also fixed live stats resetting unexpectedly mid-match or carrying over across rooms.
- **Glass Look, Backdrop & UI Polish:** **Glass Look** now styles toasts too, softens harsh white edges into subtle translucent borders, and improves header chip readability. Also sharpened stats toolbar and weapon icons, restyled the Chat Mentions pop-up using the game's native UI palette, fixed missing dark backdrops behind pop-ups like Create/Join Private Game, removed the reddish focus outline on sliders and controls, and fixed text overflow on segmented option buttons.

#### v6.9.6

- **Shell Shockers 1.1: Work in Progress:** Shell Shockers 1.1 replaced the game's engine (Rust/WebAssembly instead of Babylon.js), and updating Better HUD for it is **still a work in progress**. This version runs on 1.1: Stats, Match History, kill counting, the FPS readout options, Server Picker and Rejoin have been reworked for it, but not every part has been tested in real matches yet, so some things may not work right. Effect, detail, scope-line, King of the Coop stats, spectate and Legacy Skins options that relied on the old engine are dimmed with a note on 1.1, as is Uncap FPS where the game draws in a background worker; saved choices are kept. More fixes are coming: please [report anything that breaks](https://github.com/Virojet/Shell-Shockers-Better-Hud-Mod/issues).
- **Language Selector (Traditional Chinese):** Added a **Language** selector in MODS ▸ Manage (English by default) with Traditional Chinese (`繁體中文`) support that switches both Better HUD (menus, tooltips, Crosshair editor, Match History, dialogs) and the entire Shell Shockers game UI live without reloading.
- **Reliability & Stability Fixes:** Fixed the v6.9.5 `showSettingsPopup` re-wrapping leak, preserved non-enumerable `WebSocket` constants (`OPEN`/`CONNECTING`/`CLOSING`/`CLOSED`) and 1-arg construction, preserved pre-existing `window.BAWK` on late injection, hardened Crosshair and region storage reads against corrupt/`NaN`/blocked storage, guarded `tp-statsSession` writes so quota errors never abort Match History saves, and restored `Storage.prototype.setItem` immediately if Remove All Mod Data fails.
- **In-Play Chat 5-Message Limit:** Long Chat History now shows only the newest 5 messages while spawned in while preserving the full 500–2,000 line history when paused or copying chat.
- **Shell Domain Links Join Directly:** Links to any official Shell Shockers domain with a room code (like `https://shellshock.io/#mine-robe-near` or mirror domains) are no longer treated as external new-tab links — clicking them joins the match directly through Join From Chat.
- **Glass Look (MODS ▸ Stats):** Added an opt-in **Glass Look** toggle in MODS ▸ Stats (off by default) that gives Match History, Progress, and scoreboards a frosted-glass shell and controls while keeping Copy Image and Download solid.
- **Settings Footer & Rejoin Button Polish:** Reverted the MODS and Crosshair Settings bottom bar to the same frosted-glass gradient as the sidebar and setting cards instead of a solid white strip, and aligned the home-screen Rejoin button flush with the Play row (`btn_big` height/bevel) with its dismiss `×` badge on the top-right corner.

#### v6.9.5

- **Reliability & Fallback Mirrors:** Stats and FPS Check screenshots now share one SRI-verified image loader with a jsDelivr fallback and font-fetch timeouts, and the Update Checker and Mod Catalog enforce timeouts, HTTP status checks, and jsDelivr mirrors without locking out retries on failed catalog fetches.
- **Accessibility & 4K Polish:** The home-screen Server Picker now supports full keyboard navigation (`Enter`/`Space`/Arrows/`Escape`), scales ping pills in `em` for 4K displays, short-circuits outside-click checks when closed, guards storage access, and honors Reduce Motion. Crosshair Gallery cards separate the select button from Copy/Delete siblings (preserving drag-and-drop and `Alt`+Arrow reordering), and Crosshair Editor buttons and inputs have accessible names.
- **Safer Storage, Backups & Lighter Menus:** Backup File restore clamps and validates all numeric MODS settings with the same rules as Settings Codes, interactive storage writes handle full-storage errors cleanly without aborting live UI updates, and menu DOM observation is scoped strictly to mounted Settings and play-button roots.

#### v6.9.4

- **Rejoin Last Game:** Lost your connection, got kicked, or closed the tab in the middle of a match? A **Rejoin** button next to Play on the home screen takes you back into that game for 5 minutes. Leaving on purpose never shows it, and the small x hides it. Turn it off with **MODS ▸ Menus ▸ Rejoin Button**.
- **Hide Other Players' Names:** A new option in **MODS ▸ Stats**, also the eye button next to Download in the stats window. When it's on, **Copy Image**, **Copy as Text** and **Download** show everyone else as Player 1, Player 2 and so on. Your own name and the teams stay, and your Match History keeps the real names.
- **CS2 Crosshair Codes:** Crosshair Import takes CS2 and CS:GO share codes (`CSGO-…`) as well as `X-`, `SSB-` and Valorant codes, and a CS2 code said in chat can be clicked like the others. Anything Shell Shockers can't show, like T-style, is named in the import message.
- **Smarter MODS Search:** Search finds settings even with a typo ("crosshiar", "scorebaord"), offers "Did you mean…?" when nothing matches, and lists the Crosshair editor's own switches and sliders: click one to jump straight to it.
- **Reduced Motion & Keyboard Fixes:** With your system's reduce-motion setting on, dialogs, toasts and the MODS and Crosshair pages appear without moving. Match History rows each have an **Open match** button, so Tab, Enter and Space open a match, and each row's tick box, name, Keep, Rename and Delete say which match they belong to.
- **Favorites in Backup File:** The Export Favorites and Import Favorites tiles are gone from **MODS ▸ Manage**: **Save Backup File** and **Load Backup File** carry your favorites. An old favorites code (`FAV-…`) pasted into **Import Settings Code** still works in this version.
- **Update Available for Other Mods:** **MODS ▸ Other Mods** cards say **Update available** when a newer version of a mod you have installed is out, with an **Update** link that opens it for Tampermonkey. Better HUD checks the Mod Hub's list of mods at most once a day; offline, it stays quiet.

#### v6.9.3

- **Settings & Keyboard Fixes:** Number and colour boxes in MODS and the Crosshair editor keep your typing and Enter away from the game, and a cleared box shows its value again. Tab Out Key and Hide HUD Key ignore Ctrl / Alt shortcuts and typing, so Alt+Tab works. The What's New window closes with Esc or a click outside without closing Settings, and the pause-menu Volume Slider comes back after the menu reloads.
- **Match History & Stats:** Match History stays quick with 1,000 or more matches (100 rows at a time, then Show more). Session time counted from Match Start no longer jumps when you die, a match still running when the page closed is saved on the next load, League Stats cards no longer overlap names and icons, and the stats window follows Mod Menu themes.
- **Crosshair & Chat Fixes:** Valorant crosshair imports keep their outline setting, broken crosshair codes are refused, and Settings Codes keep FOV and GUI Scale in range. The @-mention list and crosshair-code preview line up with FOV (Black Bars) on, and the update reminder waits until you leave the match.

#### v6.9.2

- **Crosshair Editor Fixes:** fixed the Crosshair toolbar Delete Profile button, pruned deleted profiles from `ch2-profileOrder` and Per-Weapon assignments in both toolbar and gallery delete, refreshed Per-Weapon dropdowns whenever profiles are saved/imported/deleted, and made Reset Crosshair reset Hide Arms to default with feedback.
- **Backup Restore & Match History Fixes:** Backup Restore now accepts negative `armGap` values (`-100` to `1000`) from Valorant crosshair imports, restores/merges `ch2-profileOrder` (remapping renamed conflicts) and `ch2-currentProfile`, and merges Personal Records per mode/map keeping the highest kills and KDR. Match History import now saves in compact v2 format in a single write, CSV export guards null player entries, and CSV import maps display server names (`US East`, `-`, etc.) back to region IDs and accepts empty spawned durations.
- **Dark-Theme Polish:** routed remaining hardcoded light surfaces across Crosshair inputs/toolbars, MODS active cards/footer, the Global Tooltip, Inventory Count track, and Dark Purple Pinned Stats to adaptive `--ssb-*` tokens while keeping the default sky-blue look and theme overrides intact.

#### v6.9.1

- **Dark-Theme Contrast & Panels:** Dialogs, Changelog, Welcome Guide, Backup picker, Settings inputs, Jump to Latest, and the `@`-mention list now derive theme-aware surfaces and headers from `--ssb-panel` instead of pairing light text with white backgrounds or cyan panels, while preserving the default sky-blue look and Blossom V4 overrides.
- **Long Chat History & Settings Wiring:** renamed Infinite Chat History to **Long Chat History** with a **Chat History Limit** (`500` / `1,000` / `2,000` lines) selector. Both Chat History Limit and Mention Ping Volume now round-trip in Settings Codes, Presets, the Changed tab, Reset All, and Backup validation.
- **Compact Match History & Audio/Theme Fixes:** Match History stores players in a compact v2 format to cut `localStorage` usage, Chat Mentions recovers from suspended/interrupted Web Audio contexts, Pinned Stats respects disabled Mod Menu themes and Gojo Theme, and the harmonized UI stylesheet is consolidated cleanly.

#### v6.9.0

- **Clickable Links in Chat:** a new switch in **MODS ▸ Chat**, on by default. Web links said in chat (`https://`, `http://`, `www.`, or `discord.gg/...`) are underlined: click a link, confirm the exact address in the pop-up, and it opens in a new tab.
- **Chat Mentions: Tab Badge & Ping Volume:** two new options inside the Chat Mentions gear: **Show Mentions in Tab Title** shows an unread `(N) ` count while the tab is in the background (clears when you switch back), and **Ping Volume** sets the mention chime from `0%` to `100%` (default `80%`) with a preview on release.
- **Discord-Safe Copy as Text:** Match History's **Copy as Text** now stays under Discord's 2,000-character limit even in large King of the Coop games: it shortens names to 14 characters, drops coop columns if still over, or splits Blue/Red across two copy steps with toast guidance.
- **Faster Screenshots & Lighter Overhead:** stats screenshots now share the Latin-only font embedder instead of downloading non-Latin font subsets, all chat features share one ordered chat-line pipeline instead of overlapping observers, and idle home-screen polling was reduced by ~30%.
- **Settings Shade & Menu Sound Fixes:** fixed the dark shade behind Settings showing up with latency, and made opening menu sounds recover cleanly when browser audio is briefly suspended or interrupted.

#### v6.8.0

- **Hide HUD Key:** a new key in **MODS ▸ HUD**, with no key set by default. In a match it hides the whole HUD at once for clips and screenshots, and pressing it again brings back exactly what you had. Your crosshair and the scope stay, and leaving the match turns it off.
- **Smoother Long Matches:** with a long Match History, Better HUD no longer saves the whole history every 15 seconds while you aim. It saves when the mouse is free (a death, the pause menu, the end of the match) or when you leave, so nothing is lost.
- **Spectate Camera Fix:** a new fix under **MODS ▸ Gameplay ▸ Game Fixes**, on by default. First-person spectating no longer freezes for good when the player you watch leaves, or when Up/Down finds nobody else alive, and pressing Play after spectating no longer leaves the screen on the spectator view.
- **Skip Duplicate Messages:** capital letters now count, as they do in the game: "r" after "R" is sent.

#### v6.7.1

- **SFC Block:** if the StateFarm Client cheat script (SFC) runs on the same page, Better HUD covers the game with a block screen until SFC is removed and the page reloaded. It has no switch, and nothing is saved or sent.

#### v6.7.0

- **League Stats:** a new choice in **MODS ▸ Stats**, **Stats Style**. Copy Image and Download can draw a match as a league's result card: Shell Strike, ShellStrike2, Shell Ranked, Shell Blitz, Shell Drill, OG Stats Mod or Nameless. Better HUD's own picture stays the default.
- **Show Guns:** a new switch in **MODS ▸ Stats**, off by default. Each player's gun shows by their name in the stats window, Match History and the pictures: the primary they got the most kills with (pistol, grenade and melee kills don't count), or the one they last held before their first kill.
- **More Match Stats:** matches now also save each player's weapon, kills and deaths on the coop, best kill streak and aces, for the league cards. Matches saved before this don't have them.
- **Match Time:** a new choice in **MODS ▸ Stats**. **Time in Lobby**, the default, counts the whole time you're in the match, waiting, respawns and menus included; **Time Spawned In** counts only time playing. The stats window, Match History, the pictures and CSV exports show the one you pick. Older matches keep the time they recorded.
- **Find Matches:** Match History has a search box (player names, match names, maps, servers, codes or dates) and a calendar for a day or a date range. Search, mode, map and date filters work together, and Export follows them.
- **Rename in Place:** click a match's name, at the top of the stats window or in Match History, to edit it. Enter or clicking away saves, Escape cancels, and a blank name brings back the room code.
- **Import Stats:** a button in the Match History header takes back Better HUD's JSON or CSV exports. It adds the matches and keeps the ones you have; JSON brings back every player, CSV your own summary.
- **Crosshair Codes in Chat:** a new switch in **MODS ▸ Chat**, on by default. A crosshair code said in chat is underlined: hover it to see the crosshair, click it to save it as a profile.
- **Skip Duplicate Messages:** now on by default, and it only stops a message that repeats the one you sent right before it. A message you sent earlier can be sent again.
- **Chat Mentions:** a new switch in **MODS ▸ Chat**, on by default. Type @ in chat to pick a player's name from a list that narrows as you type. When someone says your name in chat, with or without @ and in any case, your name in their message is highlighted in blue and you hear a ping. When you mention another player with @, their name is highlighted in green. Your name without the numbers at the end counts too when 5 or more letters are left; a shorter one needs @. The gear turns each highlight and the ping on or off, or plays the ping only for @YourName.
- **Choose What to Restore:** **Load Backup File** in **MODS ▸ Manage** now asks what to bring back: MODS settings, your current crosshair, each crosshair profile, favorites, and match history and records. A profile with the same name as one of yours can be kept as both, replaced or skipped, and you review the changes before anything is saved. Backup files up to 32 MB load too.
- **Select Matches:** tick matches in Match History, even across filters, and a bar under the list keeps, unkeeps or deletes them together. Export then saves only the ticked matches.
- **Progress:** a new Progress page in Match History (the chart button): your KDR or kills over your last 50 matches with a 5-match average (click a dot to open that match), then your matches, average kills and KDR by map and by mode. It follows the search, mode, map and date filters, and opens where you left it, on KDR or Kills.
- **Copy as Text:** a new button next to Copy Image in the stats window copies the match as text for Discord: a title line, then each team's table in a code block so the columns line up.
- **Coop Icon Size:** a new slider in **MODS ▸ HUD**. It makes the King of the Coop marker over the coop smaller, so it covers less of the players standing on it. 1 is the game's own size.
- **Fast Double Clicks:** clicking Confirm, Cancel or the X twice quickly no longer opens Settings, or another game window, again.
- **Saved Match Limit:** replaces the Infinite Match History switch in **MODS ▸ Stats**: keep the last 40, 100, 250, 500 or 1000 matches, or Unlimited. Lowering it first offers to export the matches it would remove, and matches you kept always stay. Unlimited keeps every match until your browser's storage is full; past about 2 MB, a notice suggests exporting it.
- **Local Storage:** a new card in **MODS ▸ Manage** shows how much of your browser's storage Better HUD, Match History and your crosshairs use.
- **With Crosshair Mod:** Better HUD now works fully next to Crosshair Mod, whichever one your script manager runs first: the MODS tab is there straight away, Copy Chat, Copy Support Info and FPS Check work, and the "More than one copy" warning no longer shows by mistake.
- **Disable Toasts:** a new switch in **MODS ▸ Menus**, off by default. It hides Better HUD's pop-up messages at the top of the screen, such as "Copied to clipboard." and error messages. A few warnings still show: a game update breaking part of Better HUD, two copies running at once, and Match History getting too big.

Older versions (v6.6.3 back to v4.6) are in **[CHANGELOG.md](./CHANGELOG.md)**.

---

## Development

The mod installs as one small userscript, `Shell-Shockers-Better-Hud.user.js`, that links its code from the [`code` folder](./code) with `@require` and a SHA-256 hash. Optional chat needs a separate compatible server. Since v6.2 the code is stored compact (the same code without comments or indentation), so it's smaller to download. The [Greasy Fork edition](https://greasyfork.org/scripts/599225) is a readable copy that leaves out the GitHub-only parts, such as the install counter and the update check. It links only its translations.

| File in `code` | Used by |
|---|---|
| `better-hud-<version>.js` | the GitHub edition |
| `better-hud-languages-<version>.js` | the Greasy Fork edition |

Each version gets new files. A published file must never change or move, because installed scripts link to it by hash.

The release files are generated from maintained source fragments; do not edit them by hand.
For local experiments, use a separate userscript-manager copy and reload the game after changing it. Startup patches require a reload.
A release keeps its header and runtime version synchronized. On push to `main`, the **Sync meta.js** workflow copies the header into `Shell-Shockers-Better-Hud.meta.js`, the file userscript managers check for updates.

---

<div align="center">

### Made by Virojet

Shell Shockers gameplay, montages and mod content.

[![Subscribe on YouTube](https://img.shields.io/badge/Subscribe-%40subtovirojet-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@subtovirojet)
[![Join the Discord](https://img.shields.io/badge/Join_the-Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.com/invite/yWnDAYKA9n)

</div>

---

## License & disclaimer

[MIT](./LICENSE) © ViroGear. See [third-party notices](./THIRD-PARTY-NOTICES.md).

Better HUD is a third-party cosmetic and quality-of-life mod. Optional chat runs on a separate service. Follow the game’s rules and use third-party scripts at your own discretion.
