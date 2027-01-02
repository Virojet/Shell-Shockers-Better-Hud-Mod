# Better HUD changelog

## 8.0.2

- Fixed a layout bug in Better Inventory that squeezed the Shuffle button into a thin line. The square button is slightly shorter than the search field and stays centered beside it, even on narrow screens.
- The crossed arrows animate briefly on hover and keyboard focus. The animation respects your reduced motion setting.

## 8.0.1

- Fixed a bug that kept Friend Chat connected in one tab after you switched it off in another. Updated tabs on the same game site and browser profile now close the chat connection, cancel pending retries and sync the checkbox. Suspended tabs check the setting when they resume.
- Reload each open game tab once after updating. Turning Friend Chat back on restores the bubble. Choose **Connect** to join again.

## 8.0.0

After installing v8, reload the game. Close **Update installed** to read **Privacy & notices**. This happens once on each game site after an upgrade. You can return to the notices in **Settings → MODS → Manage**.

- **Settings navigation** — Scroll from HUD through Manage. The selected section follows you. Choose a section to scroll there, or set **Menus → Section Tabs** to Left or Top. The panel matches the game’s Settings window.
- **Search** — Filter by words, quoted phrases or exclusions. The original icons stay visible. Clearing search restores your position. Keyboard navigation and reduced motion are supported.
- **Performance** — Choose a hardware profile, set **Limit FPS** independently of Uncap FPS, and try optional Adaptive Resolution with the 3D scaler. Controlled Uncap is retired. Existing frame limits carry over.
- **HUD and crosshair** — Snap widgets to a grid, undo or redo edits, and share saved profiles. Crosshair previews use the profile’s resting gap and outline. In-game weapon spread is unchanged.
- **Inventory** — Favorites and Shuffle remain available in the revised inventory. There is no separate inventory order control.
- **Privacy** — Review external connections, storage and sharing. Opening or dismissing the notice changes no permissions. Friend Chat asks before connecting to a new server. Optional background checks and one-time install reporting in the GitHub edition are separate choices.

## 7.7.1

**Steady Frames** could cut your FPS in half after a slow start. It now ignores startup delays and checks every second whether your PC can return to full speed. Reload the game after updating. Your settings and chosen FPS limits carry over.

## 7.7

- **Map rendering.** Better HUD skips more triangles that face away from the camera. It keeps the original drawing path near uncertain edges. Your resolution, shadows and anti-aliasing settings stay the same.
- **Uncap FPS.** Changes made while the game is starting now reach the renderer. On a fast PC, the game can start the next frame sooner when the graphics card is ready. The effect varies by hardware. Higher frame rates can use more power.
- **Better HUD website.** With Better Inventory enabled under MODS → HUD, select **Better HUD** next to FAQ/Feedback to visit [virojet.github.io](https://virojet.github.io/). Better Inventory is still available with its original credit to Infinite Smasher.

- The renderer groups compatible map sections in camera order and keeps the normal map available while it prepares a new list.
- With Uncap FPS on and no frame cap, Better HUD reuses the game’s data when drawing moving objects. Some PCs can still experience occasional stutters.
- The performance changes work with the existing controls. To try uncapped rendering, open MODS → FPS & Ping and enable Uncap FPS. Your refresh rate still limits how many complete pictures you can see.
- Settings search and keyboard shortcuts respect typing in other editors. Other Mods shows icons and can open the installed Editor. Better HUD follows the colors of the optional Solstice themes when installed.
- Your saved settings, favorites and crosshairs carry over.

## 7.6.1

- **Better Inventory randomize button & stamp preview:** aligned the randomize button cleanly with the search bar (matching height, baseline, and corner radius, with the magnifying glass unclipped inside the input), added an inward arrow hover animation contained inside the button, and fixed outfit randomization so the chosen stamp poses with valid coordinates, selects in the Stamp tab, and renders immediately instead of waiting until you return to Home.
- **Rounded logo:** updated the userscript `@icon` to the circular Better HUD logo.
- **Other userscripts compatibility:** updated startup `shellshock.js` hook chaining to avoid shadowing `Node.prototype.appendChild`, delegate to earlier third-party `appendChild` hooks, respect third-party `XMLHttpRequest` and `fetch` hooks, recognize game scripts with prepended mod code, and avoid redundant per-tick work on large inventory grids.

Your settings, crosshairs, match history and chat access are kept.

## 7.6

- **Faster rendering:** on NVIDIA cards, Faster Screen Clearing now steps through 8 depth bands before clearing the full-resolution MSAA depth buffer (87.5% fewer depth clears), and Faster Map Drawing defers redundant `depthMask`, `BLEND`, and `CULL_FACE` toggles plus caches constant `frontFace`, `clearDepth`, and `clearColor` calls (31 fewer WebGL calls per frame on all GPUs). In 3-round paired offline tests at 1440p Ultra on an RTX 4070 SUPER, unlimited rendering speed rose from 2,119 to 2,329 FPS (+9.9% vs v7.5.0, +54.1% vs no mod) and 1% lows rose from 348 to 377 FPS (+8.5%); at 4K Ultra, speed rose from 1,266 to 1,388 FPS (+9.6%, GPU card time -16.1%). Uncap FPS on reached 2,489 FPS (+1.2% vs v7.5.0, +677.9% vs no mod's 320 FPS cap).
- **Better Inventory (MODS → HUD, off by default):** Shell Shockers 1.2 port of Infinite Smasher's Better Inventory (credit and footer link included), with 15-tier item sorting (composing cleanly with Favorites First), item themes, outfit randomizer, collection counts, and synchronized animated icons. Preloads catalog classification and observers before opening Inventory.
- **Mute Audio in Background (MODS → Gameplay, on by default):** mutes BAWK audio and page media while the tab is hidden, then restores your volume and AudioContext when you return without altering your saved volume preference.
- **Account Guard:** moved its three controls from the left Settings sidebar to the bottom of MODS → Manage (still enabled by default).
- **King of the Coop Stats & Audio:** extended the Worker fallback so Coop time, Captures, Takeovers, and takeover sound cues still work if the game script finishes loading before the document-start hook.

Your settings, crosshairs, match history and chat access are kept.

## 7.5

- **Uncap FPS:** much faster on strong PCs. An RTX 4070 SUPER at 1440p went from about 730 to about 2,300 FPS in Chrome, in an offline test with graphics on Ultra. Firefox gains less: the same card went from about 660 to about 970 FPS there, at 1080p. The old version kept waiting for the graphics card to finish a picture. Now up to four pictures can be on the way, but only if your graphics card and processor are both fast enough. Slower PCs stay at about the same number, and your screen still shows one picture per refresh.
- **Less delay:** on a strong PC with Uncap FPS on, the picture you see is now drawn right when your screen refreshes. On a 320 Hz screen, your aim shows about 3 ms sooner than before, as soon as with Uncap FPS off.
- **Shadows:** player shadows look the same but take less work on NVIDIA cards, with Uncap FPS on or off. The game's shadow picture came with smaller copies that nothing uses, and Better HUD now leaves them out.
- **Heat and fan noise:** Uncap FPS now works your PC harder than before. If it gets hot or loud, set a **Target FPS** under the gear on Uncap FPS, or turn Uncap FPS off. It is off unless you turned it on.
- **GPU Fence Reuse** is now built into Uncap FPS, so its switch no longer changes anything. **Early GPU Check** only does something on slower graphics cards.

Your settings, crosshairs, match history and chat access are kept.

## 7.4

- **Update without reinstalling:** Tampermonkey installs new versions by itself, usually within a day. The **Update** button in the MODS tab no longer opens the install page. It shows how to get the new version right away: click the Tampermonkey icon, choose **Utilities**, then **Check for userscript updates**, and press F5. With another script manager, use its own update check.
- **Smaller install file:** the GitHub script is about 10 KB, down from over 2 MB. Its code moved to the [`code` folder](./code). Your script manager downloads it once per version and keeps it. If the download fails, a short message in the game tells you what to do.
- **Greasy Fork edition:** the translations moved to a file in the same folder. If that file can't be loaded, Better HUD runs in English.
- **Languages:** the v7.1 update notes and the **Direct Message** button in Friend Chat are now translated into every language Better HUD supports.

Your settings, crosshairs, match history and chat access are kept.

## 7.3

Changes since [7.2.1](#721)

- **Aim & Smoothness:** Removed extra mod overhead from the mouse-to-engine path, paused closed menu styles during play, and deferred mid-match history saves until you pause, die, or leave so aiming stays steady.
- **HUD Performance:** Rebuilt the in-match kill feed to append lines directly instead of rewriting the whole feed on every kill, cut per-frame HUD and audio allocations, skipped idle controller polling, and synced visual HUD updates to your screen refresh.
- **Faster Map Drawing:** Fixed a regression that could drop map splitting back to the game's full-map draw, and merged adjacent visible map sections into fewer draw calls.
- **Smart Shadows & Shaders:** Skips shadow checks on map sections no player's shadow can reach, optimizes 11 game shaders without changing visuals, and filters out duplicate graphics calls each frame.
- **Disable Player Shadows:** New live switch in **MODS → FPS & Ping** (Advanced view, off by default). Turns off player ground shadows and skips the shadow-map pass without reloading, matching the game's Minimum detail shadow switch.

## 7.2.1

- Faster map drawing and lower WebGL2 overhead, with less background work on the home screen.
- Faster MODS tabs and search, Friend Chat opening, and Match History with large lists.
- Added badge revocation slash commands and admin badge management on compatible Friend Chat servers.

Badge changes require the updated chat server. Existing chat and role permissions continue to be enforced by the server.

## 7.2

Changes since [7.1.17](#7117)

### Performance and display

- **Steady Frames** spaces frames evenly on displays running at 120 Hz or higher. If the game can’t sustain the full refresh rate, it can step down to an even fraction and recover when the GPU catches up. This can add a little input delay. It works during play with Uncap FPS and Target FPS off.
- **RAM & Background GPU Optimizer** clears temporary caches and limits rendering in a hidden tab to 2 FPS. Use the gear to change the cleanup threshold. The browser still controls total memory use.
- **3D Resolution & Ultrawide Scaler** starts on Auto. It can lower the 3D resolution on large or high-DPI displays while keeping menus sharp. Choose 50–100% manually with the gear. This replaces the old Render Scale setting. FPS Check displays the 3D resolution percentage when scaling is active.
- **Center Ultrawide HUD** sits beside HUD Editor in **MODS → HUD**. It keeps HUD elements nearer the center on wide displays and requires the scaler. Steady Frames, the optimizer, the scaler and HUD centering default to on.
- **Light Anti-Aliasing** uses two samples per pixel instead of four on Ultra. Open the gear on Disable Anti-Aliasing, leave full disabling off, and reload the page.
- **Faster Map Drawing** and **Faster Screen Clearing** are enabled by default. Their individual switches are gone. If the map looks wrong, type `fast drawing` in settings search and press Enter to toggle both. **GPU Fence Reuse** and **Early GPU Check** moved under the Uncap FPS gear.

### Settings and match stats

- **MODS → Menus → Advanced Settings** switches between everyday controls and the full set. Switching views keeps saved values. The new settings and release notes are available in all eight languages. Settings codes and backups carry the new controls.
- **Pinned stats** and **Highlight Your Name** now follow your current player after you rejoin or change names. If your row is missing, the pin shows zero until your stats arrive.
- Removed the SFC Block startup screen.

### Friend Chat

- The display name prompt uses the standard Better HUD dialog and waits while you’re typing or another popup is open. Press Enter to save or Escape to choose later.
- Owners and admins can look up a saved offline member with `/oldnames @ID` or `/id @ID`. A full ID works with Enter, even without a suggestion. Name history keeps in-game and Friends names separate.
- The owner can mention offline members and assign roles or badges before they reconnect. Type the first letters of a name or digits of an ID. Click a match or press Tab. The picker handles duplicate names, accents, spaces and additional pages. Offline mentions appear when the player returns while the message is still in recent Global Chat history.
- Regular players still get online suggestions without player IDs. Staff commands keep their existing permission checks.

## 7.1.17

- **Friend Chat** — Right-click a message to reply in Global Chat or a direct conversation. If your name is blank or Player, you can choose a Friends display name when you join.
- **Badges** — The chat owner can award a gold VIP badge. Show or hide it in Chat settings. The crown now lines up with the other badges.
- **Members** — The member list fills the chat window. Use Back to chat to return to your conversation.

## 7.1.15

- **Global Chat → Members** groups online and offline members. The owner and admins can search by player ID, Friends display name or in-game name and open a profile even if the player never posted. Offline names come from the last chat connection.
- **Account Guard** waits for Shell Shockers to sign in before attaching. Friend Chat retries when a previous connection is still closing and resumes after returning to a cached game tab.

## 7.1.14

- Choose **Join chat** on the home screen to connect automatically. Members refreshes while open. Declining keeps you offline until you open chat yourself.
- A browser without the original key opens Global Chat in read-only guest mode. Guests cannot post, read direct messages or appear as the account holder. Choose **Recover chat access** for optional owner verification. The approved browser reconnects automatically.
- In Global Chat, the owner and admins can click a visible YouTube, Twitch, Discord, Greasy Fork or GitHub badge in **Members** or a player profile to open its link in a new tab. Hidden badges and badges without links still show their icons.

## 7.1.13

- Friend Chat remembers your last successful connection when you switch it off. Open the bubble to reconnect after switching it back on.
- Lost access to your original browser? Choose **Request new browser link**. Send your player ID and the 10-minute code privately to the chat owner. Click **Connect** after approval.
- The owner must verify the player independently. Approval replaces the old browser and clears its temporary private conversations. Friends, badges, name history and moderation records stay on the server. Staff accounts are excluded.

## 7.1.12

- In Global Chat, the owner and admins can right-click an online player in **Members** and choose **Direct Message**. It works even if the player has never posted. Opening the conversation sends nothing.

## 7.1.11

- The owner and admins can see all assigned badges in the Global Chat directory and player profiles, including badges hidden from public messages. Active timeouts have a clock and an end time.
- **/dev @player** now accepts GitHub profile and repository links alongside Greasy Fork profile and script links. Developers can show both badges and switch them on or off separately.
- The owner can remove GitHub with **/dev @player github off** or Greasy Fork with **/dev @player off**.

## 7.1.10

- Discord server owners and Shell Shockers mod developers can display badges next to their names in Global Chat and direct messages.
- The chat owner uses **/dc @player** or **/dev @player**. Add a Discord invite or Greasy Fork profile or script link to make it clickable. Add **off** to remove a badge.
- Switch each badge on or off in Chat settings. Changes apply to new messages.

## 7.1.9

- Right-click a friend or their direct conversation and choose **Add nickname**. Use **Edit nickname** to change it or **Reset nickname** to restore their display name.
- Search by nickname or display name. Nicknames appear in your Friends list, conversation header and direct messages. Global Chat and mentions keep public names.

## 7.1.8

- Right-click a name, message or friend for **Direct Message**, **Mute chat** and **Block player**. Staff can choose **Timeout** or **Ban**. Bans require a reason and confirmation.
- Messages show the time they were sent in your local time zone. Badge switches apply immediately to new messages.
- You can send a game friend their first message while they’re offline. It waits for their friends list to confirm the friendship. Returning players see unread counts and recent conversations first.
- Friend Chat connects automatically. A red **Server down** indicator appears during outages. Bans have a separate notice. During a timeout you can read messages and keep your draft while the countdown runs.

## 7.1.4

- Copy your player ID with the icon inside the right end of the Friends or Requests search box.
- Type **@** and choose a display name to ping someone. Hover over a shield to see **Moderator** or **Admin**, or over the crown and creator badges to identify them. Moderators can hide their shield in Settings.
- Use **+ → Invite to Game** to share your room privately or with everyone in **Global Chat**. Open **Join Game** in the message to return while the room is available.
- Accepted Better HUD friends can receive messages and game links while offline. These remain in recent chat history until the server restarts or the messages age out. Online indicators now reflect chat connections too.
- The typing indicator stays on one line. The owner and admins can page through recorded names. The server keeps new name changes across updates without the previous 50-name limit.

## 7.1.3

- Switch between **Friends** and **Requests** in one click. **Connected** sits to the left of Settings. Use the top-left arrow to return to chat.
- **Global Chat** and direct messages use your Friends display name, or your in-game name if it is blank. Existing messages keep their original names and badges.
- Open Settings to switch badges on or off. Name colors and optional friend code sharing have been removed. Right-click a player to block them and use **Unblock** on a folded message.
- Moderators can mute or ban players for up to one week. Moderators and admins can open the shield for ban information. Player profiles now separate identity, history and actions.

## 7.1.2

- **Friend Chat** uses your Friends display name. Change it with the gear in chat. New names and badge settings apply to future messages. Old messages keep their original names and badges while they remain in chat history.
- **Add Friend** lets you enter a player ID. Open **Requests** under search to accept or decline. Click a name in Global Chat to message someone.
- Right-click a chat to mute its alerts or a player to block them. Blocked messages appear as a silent count. Choose **Show messages** to read them.
- Open the gear to show or hide badges. The owner and admins can see player IDs, the connected member list, and separate histories for homepage names and Friends display names. Admins cannot moderate the owner or other admins. Moderators cannot time out admins.

## 7.1.1

- Connecting to Friend Chat now joins **Global Chat** automatically. Click a name to send a direct message. Enter a player ID in the sidebar to send a Better HUD friend request. Game friend codes still work separately.
- Right-click a chat to mute its alerts. Press **Tab** to complete an @mention. Repeating the same message in one chat has a 30-second wait.
- Creator badges open YouTube or Twitch. The server owner can assign roles and badges. Moderators can issue timeouts of up to a week. Admins can manage bans and longer mutes.
- The owner can see connected members, player IDs and recent display names. Staff with admin access can see moderation records and any friend code you choose to share in Chat settings.

## 7.1.0

- Select **•••** on a message to reply, react or block a player. You can edit your text messages and delete your own posts.
- Direct messages show typing dots and **Sent**, **Delivered** or **Read**. The other player sees when you type and when the conversation is open.
- Joining Global Chat shares your display name with the room. Type **@** and choose a player to mention them. The server owner can pin a message above the conversation.
- Open the gear in Friend Chat to choose a color for new messages or unblock a player. Blocking hides their Global Chat posts and stops direct messages between you.

These features require an updated chat server. Older clients may keep a copy of a message after you edit or delete it.

## 7.0.3

Open a Shell Shockers room link in a direct message or Global Chat and choose **Join Game** to play in the same tab. If you're already in a match, choose **Join** to switch or **Stay** to return to your conversation. Manage this in **MODS → Chat → Join From Chat**.

## 7.0.2

- Global Chat shows player names without the number suffix. If a friends profile has no name, Better HUD looks for the player's in-game name. Messages with no available name show **Player**.
- A gold crown beside a name in Global Chat or a direct message identifies the verified owner of the community server. The owner can turn it on or off in Friend Chat.

## 7.0.1

Open the speech bubble on [Shell Shockers](https://shellshock.io/) to join the Better HUD community server. A previously saved local or custom server still takes priority. Friend Chat remains optional.

## 7.0.0

- **Friend Chat** adds direct conversations, unread badges, sounds, and an optional Global Chat room. You and your friends need access to the same compatible chat server.
- **Match History and Friend Chat** appear with the other top-right buttons. Both start on and stay in place when you pause or resume. Use **MODS → Stats → Match History Button** or **MODS → Chat → Friend Chat → Enable Friend Chat** to hide either icon.
- Turn off **MODS → Chat → Message Notification Sounds** to silence incoming chimes while keeping send sounds and unread badges. **Friend Chat Sounds** controls all chat audio.
- **Share from chat** with **+ → Emoji**, **Stats**, or **Invite to Game**. Private invites appear in your conversation. Open a shared scoreboard with **View Stats**. Load link previews and YouTube videos when you choose.
- **HUD Editor** lets you move, resize, or hide six HUD elements. Save up to ten layouts and settings combinations under **MODS → Manage → Settings Profiles**.
- **Language** now changes the mod and game menus together. Choose English, Traditional Chinese, Spanish, Brazilian Portuguese, French, German, Russian, or Japanese.
- **Hold to Open Stats Menu** keeps the scoreboard open while you hold the Stats Hotkey. The existing toggle remains available.
- **Match Stats** above the weapon selector opens your current scoreboard when you click it. Enable **Stats Tracker** and **Pin Stats on Pause Menu** under **MODS → Stats**. Press Esc to close.
- Fixed double-counted kills, match history gaps, crosshair profile switching, server list updates, and FPS reports. Improved the Welcome Guide, motion settings, and Account Guard prompts.

See the [chat setup](./README.md#friend-chat) and [privacy notes](./README.md#privacy). The [full recent history](./README.md#changelog) includes the 6.10 patch releases.

## 6.10.0

- Improved frame pacing with Uncap FPS, Controlled Uncap and Target FPS.
- Added Faster Map Drawing, Faster Screen Clearing for NVIDIA on Windows, and the optional High-Performance GPU setting. High-Performance GPU takes effect after a reload.
- Reduced background work in menus and during play. Particle rendering changes keep 3D player nametags visible.
- Restored the King of the Coop takeover sound when a late frame drops the original cue.

## Archive through v6.6.3

#### v6.6.3

- **King of the Coop stats:** Coop Time, Captures and Takeovers count again. The game's update of 17 November had stopped them.

#### v6.6.2

- **Changelog:** the in-game "What's new" pop-up opens once more, so you also see what 6.6.1 added. Nothing else changed.

#### v6.6.1

- **Chat Countdown:** a new switch in **MODS ▸ Chat**, off by default. When the game makes you wait before your next chat message, the chat box shows how many seconds are left. Press Enter to type anyway: your message waits and sends itself as soon as the game allows it, up to 10 at a time. Backspace in an empty box takes back the last waiting message. It never sends faster than the game allows.
- **Skip Duplicate Messages:** a new switch in **MODS ▸ Chat**, off by default. The game filters out a chat message you already sent, so this stops you sending the same message twice in a match, from the game's chat box or from Chat Countdown.
- **Quick Quit:** a new switch in **MODS ▸ Menus**, off by default. **Quit** in the pause menu leaves the match at once, without the "Leave game and return to the main menu?" pop-up.
- **Infinite Match History:** a new switch in **MODS ▸ Stats**, off by default. Match History keeps every match instead of only the last 40. If your browser runs out of storage for the game, the oldest matches you haven't kept are removed to make room.
- **Render Scale:** now goes from 0.25 to 4, and you can type any value in between. Below 1 draws the game at a higher resolution than normal: sharper, and much heavier on your FPS. FPS Check suggests setting it back to 1 if your FPS is low while it's below 1.

#### v6.6.0

- **Crosshair Per Weapon:** a new card at the end of the **Crosshair** tab, off by default. Switch it on and pick one of your saved profiles for each weapon: in a match, that profile is drawn while you hold the weapon, and your own crosshair is back when you pause. **Same as now** keeps your own crosshair for a weapon. Swapping weapons saves nothing, so your own crosshair stays as it is. Backup files carry the choices.
- **Other Mods:** Smoke Logo, Shellstrike Mod and Crosshair Mod are now on the Other Mods page.
- **Your Data:** **Remove All Mod Data** and backup files now touch only Better HUD's own settings. What other userscripts saved under `tp-` names stays put, and loading a backup that holds some of it says which keys it left out.
- **Game didn't start:** if another userscript changes the game's code so the game can't start, a message now says so and how to find that script. Better HUD's console line says what happened, too.

#### v6.5.3

- **Sidebar fix:** with the Changed button showing, the section buttons no longer run over the bottom bar; they shrink to fit.
- **Session Time:** **Session Time Counts From** only shows while **Show Session Time** is on.

#### v6.5.2

- **Sidebar:** more space under the last section button.

#### v6.5.1

- **Reload pop-up:** a setting that needs a page reload (Disable Anti-Aliasing, for one) now opens a small pop-up with **Reload now** and **Later**. The "Reload required" line in the sidebar, which covered the section buttons, is gone.
- **Sidebar:** the search result count ("2 results") is removed, the sidebar no longer scrolls, and the search box is empty again each time you reopen the menu.

#### v6.5.0

- **Game Fixes:** a new switch in **MODS ▸ Gameplay**, on by default. Its gear opens each fix on its own: **Chick'n Winner Fix**, **Early Respawn Guard** and the new **Blank Egg Fix**. Press the confirm button on Leave Game twice, too fast, and the egg on the home screen could go blank; Blank Egg Fix ignores the extra press and redraws the egg if it still comes back blank. The Fixes tab is gone, because the fixes live under Game Fixes now.
- **Advanced Settings:** a new switch in **MODS ▸ Menus**, off by default. It shows the **Effects** and **Gameplay** tabs and, on **MODS ▸ Manage**, a line under each button saying what it does. Until it is on, those tabs are hidden and the Manage buttons show just a larger icon and a name (hover for the description). Their settings keep working, and search still finds them. Settings codes and backups include the preference.
- **Cleaner look:** the **NEW** tags are gone, and the Search settings box no longer draws an outline around itself.

#### v6.4.1

- **Patch release:** the final 6.4 build under a new version number, so every install updates to it. New: a **Copy Chat** button in **MODS ▸ Chat** (the in-game chat itself gets no button). It also carries the preset icons on the MODS ▸ Manage page, sounds when the changelog opens and closes, and the Changed tab off by default (turn it on with **MODS ▸ Menus ▸ Show Changed Tab**).

#### v6.4.0

- **Presets:** MODS ▸ Manage loads Performance, Clean HUD or Default, or saves your current settings under a name. Every load lists its changes and asks first. Up to 10 saved presets; backup files include them. Failed storage writes now report an error instead of claiming the preset was saved or deleted.
- **Changed tab:** optional and off by default. Turn on **Show Changed Tab** in **MODS ▸ Menus** to use it; settings codes and backups include the preference
- **Keep Matches:** Keep on a Match History row protects it from the 40-match limit, with up to 20 kept matches in addition. Clear History leaves kept matches.
- **Personal Records:** your most kills and best KDR, with at least 10 kills, for each mode and map. Match History shows the records, and a message at match end announces a new best. On by default; needs Stats Tracker.
- **Show Match FPS:** an off-by-default Stats switch shows average and lowest four-second FPS in Match History and adds performance columns to CSV. Match details can also show freezes and the lowest resolution used. Earlier matches without measurements show no value.
- **FPS Check:** counts short stutters and freezes over 150 ms. Where applicable, its recommendations can turn on Smart Auto Detail or Disable Anti-Aliasing with one click.
- **Chat:** Infinite Chat History off keeps the game's own newest 5 messages again. Chat Timestamps is off by default and displays arrival times while paused. **Copy Chat** in **MODS ▸ Chat** copies every retained line as plain text, including available timestamps; typing `copy chat` in **Import Settings Code** does the same.
- **Session Time:** Session Time Counts From can use Page Load or Match Start. Outside a match it uses page time.
- **Fixes:** Chick'n Winner Fix and Early Respawn Guard now have their own MODS ▸ Fixes page. Early Respawn Guard explains why an early Play click did nothing.
- **Hotkeys:** Stats Hotkey and Tab Out Key warn when they overlap each other or a game control.
- **Match History:** individual match headers stay on one row and the panel widens to fit. Unknown servers are saved as a dash instead of reusing an old connection, and region names use the game's own list.

#### v6.3.0

- **Inventory Count:** a new switch under **MODS ▸ Menus**, under **Favorites First**. A card shows how many hats, stamps, primary guns, secondary guns, grenades and melee weapons your account has, each as owned out of everything the game lists, and a total with its percentage. The free starter items count as owned, and the lists include some items that can't be earned any more. Better HUD only reads your account and changes nothing. Off by default
- **Match History:** the map name saved with each match now uses the game's current map list and native map data. The game-mode label is never used as a map name. Better HUD no longer keeps a copy of the names, which a game update could leave out of date and name a map wrongly

#### v6.2.1

- **Effects FPS:** works again on game version 1.0.29. A game update had stopped it attaching, so the setting did nothing and a one-time "couldn't attach to part of the game" message appeared

#### v6.2.0

- **Chat:** with Infinite Chat History off, keeps the newest eight messages. Clearing chat for a new match cannot restore an old line from a pending batch
- **Crosshair:** adjusts four-arm alignment to the screen-pixel grid; some browser-zoom configurations can still shift the arms or center dot, and that reported issue remains under review. The search box no longer adds an orange focus ring
- **Session Time:** stays in the readouts box when both FPS and Ping are hidden
- **First install:** starts from preset `M2-Fb0Pb1Uv0Gb0Sp0Ai1Am0.pi`. Existing users keep their saved settings; Reset All keeps the built-in defaults
- **Stats window:** coop teams fit side by side on desktop. **Kill Bars** adds optional proportional team-colored bars behind each player row (off by default). **Highlight Your Name** controls your own highlight (on by default). Click the match-name/code chip to rename it in place: Enter or blur saves, Esc cancels
- **Uncap FPS gear:** opens **Controlled Uncap** and **Target FPS** (Off or 30–1000). Full Uncap runs frames back to back while playing; Controlled adds the adaptive limiter if it delays your mouse. Target caps frame starts using the elapsed-time gate concept from onlypuppy7's FPS Unlocker. Changing a pending target takes effect immediately; menus remain native. All start off
- **Effects FPS:** the slider keeps Off and 30–240 FPS; the number box accepts **1–540**. Clear it for Off. Camera and gameplay timing retain their normal rate
- **Hide Bullet Splats:** hides only the bullet wall-impact puff, preserving grenade smoke and rocket trails. Off by default
- **Pause-menu Match Stats:** six stats use two rows without changing the weapon selector or Play button
- **King of the Coop Stats:** a new switch in **MODS ▸ Stats** adds each player's time on the coop, captures and takeovers to the King of the Coop scoreboard, the pause-menu stats, your match history and the CSV export. A capture counts for each player of the scoring team who is on the coop when the point is scored; a takeover for each player on the coop when their team takes it from the other team. Better HUD counts what your own game sees, and matches saved before show a dash. Off by default; it needs Stats Tracker on
- **When King of the Coop Ends:** a new choice in **MODS ▸ Stats** (Off / Copy / Download). When a team wins a King of the Coop game, Better HUD copies the scoreboard picture to your clipboard or downloads it, the same picture **Copy Image** and **Download** make in the stats window. If the browser won't copy right then, your next click or key copies it. Off by default; it needs Stats Tracker on
- **Type to Search:** open Settings and start typing. Better HUD switches to **MODS** and the letters go straight into the search box, so you don't have to click it first. Esc clears the search, and a second Esc closes Settings. Setting a key on the game's own Keyboard tab works as before
- **Match Stats:** the scoreboard now keeps kills, deaths and team scores up to date while it's open, and a player named something like `constructor` no longer mixes up the stats
- **Smaller script:** the GitHub file is 618,405 bytes, down from 748,145 in 6.1.29 (17.3%). The Greasy Fork file is 735,567, down from 821,825 (10.5%). No FPS increase is promised; a performance comparison follows the game test.

### v6.1 and older

#### v6.1.29

- **Effects FPS:** a slider in **MODS ▸ Effects** sets particle and world-object animation updates to **30–240 FPS**, or **Off**. Try **60 FPS** with Uncap FPS. Camera and gameplay timing retain their normal rate; performance gains depend on the scene. Off by default

#### v6.1.28

- **Favorites First:** a new switch under **MODS ▸ Menus**, under **Only Show Favorites**. The inventory items you've starred come first, ahead of the rest; the other items keep the game's order. Off by default

#### v6.1.26

- **Hide Chick'n Winner:** a new switch under **MODS ▸ HUD** hides the Chick'n Winner button in the bottom-left corner of the main menu and of the respawn screen during a match. Off by default

#### v6.1.25

- **Crosshair tab:** the **Gallery** button and its **Back to Settings** button are orange, so they are easier to find. The profile bar (the profile picker, its icon buttons and Undo / Redo / Revert) has a frosted glass look.
- **Outline switches:** the **Arms** and the **Center Dot** each have an **Outline** switch. Turn it off to hide the outline without losing its color or width; the crosshair keeps its exact size and place. A profile code only carries the new switch when it is off, so every older code works as before.
- **Match Stats:** the Kills, Deaths and KDR numbers on the respawn box are less bold.

#### v6.1.24

- **Match Stats polish:** removed shadows from the numbers and the pale inner outline around the box.

#### v6.1.23

- **Challenges box:** the respawn panel now fits its challenge rows without the empty space underneath.
- **Match Stats:** larger heading, labels and values use the game's fonts, with a lighter blue gradient.

#### v6.1.22

- **Hide Center Dot With Shotgun:** a new switch in the Crosshair tab, under Hide Center Dot. The dot goes away while the Scrambler's shotgun is out and comes back for the pistol. Off by default

#### v6.1.21

- **Two copies warning:** if Better HUD is installed twice (an older test build beside the release, say), one short message names the versions and says to turn one off in your script manager. It shows once per browser session, and **MODS ▸ Manage ▸ Copy Support Info** lists the copies. Nothing is switched off for you

#### v6.1.20

- **Favorites Import / Export moved:** Export Favorites and Import Favorites are now two tiles under **MODS ▸ Manage**, next to the backup file tiles. The two icon buttons beside the egg colors in the inventory are gone. Your favorites and the `FAV-` codes are unchanged

#### v6.1.19

- **Instant Chick'n Winner:** a new switch under **MODS ▸ Menus**. In the Chick'n Winner egg game, one click cracks the egg instead of six. You get the same prize, because the game settles it before the eggs show. It's off by default

#### v6.1.18

- **Remove All Mod Data:** a new tile under **MODS ▸ Manage** deletes everything Better HUD saved in this browser (settings, crosshairs, favorites, match history, hotkeys) and reloads the page, for a fresh start. Save a backup file first if you want to keep any of it

#### v6.1.17

- **Join From Chat:** clicking a game code in chat no longer also opens the game's own Mute / Report / Boot menu for the player who said it

#### v6.1.16

- **Valorant crosshair codes:** **Import** in the **Crosshair** tab now also takes a crosshair code copied from Valorant (it starts with `0;`). It brings in the shape and color of your main crosshair as a new profile you can keep editing: the lines, their outline, the center dot and the outer lines. Anything that changes while you run or shoot is left out, and so are the aim-down-sights and sniper crosshairs. Valorant measures in pixels of a 1080p screen, so sizes follow the game's own crosshair size, and the gap follows your window height
- **Game updates:** when a Shell Shockers update changes something Better HUD hooks into, you now see one short message naming the feature that stopped (like Match History or the FPS display), once per game update, with how to report it. Before, it only showed in **Copy Support Info** and the console
- **Crosshair:** a thin line with an outline in its own color is no longer drawn a pixel wider than its width setting

#### v6.1.15

- **Hide Scope Lines:** if you still had it switched on from before 6.1.14, it's switched off once, so the lines inside a scope show as in the game. It's still a switch under **MODS ▸ HUD**, and a choice you make from here on stays

#### v6.1.14

- **Spectate Right Away:** removed. The Spectate button shows when the game shows it, after the respawn countdown, and spectating works the way the game has it. **Early Respawn Guard** stays
- **Hide Scope Lines:** off by default now, so the lines inside a scope show as in the game. It's still a switch under **MODS ▸ HUD**, and if you already have it saved, your choice stays
- **GUI Scale:** the crosshair's centre dot keeps its size with the slider now, like the arms do. It used to shrink and grow with it

#### v6.1.13

- **Join From Chat:** a game code said in chat (like `cask-zips-vent`) is now underlined. Pause, click it and confirm, and you leave the match and join that game, the same as typing the code into Join Game on the home screen. The game does the joining, so it still checks your name and tells you if the game is full or gone. Chat can only be clicked while the mouse is free, so pause first. It's a switch under **MODS ▸ Chat**, on by default

#### v6.1.12

- **Crosshair:** a crosshair with a gap between its arms and the center (it comes in with a crosshair code; the editor has no slider for it) was drawn below the middle of the screen, with its four arms starting at one point and no gap at all. The arms now open up around the center dot, which stays in the middle, and the preview in the editor shows the gap too

#### v6.1.11

- **GUI Scale:** a new slider under **MODS ▸ HUD** makes the HUD, the menus and the chat smaller (down to 0.4) or a little larger (up to 1.2). 1 is the normal size, and nothing changes until you move it. It applies when you let go of the slider. The crosshair keeps its size, and the crosshair preview in the editor still matches it. On a big monitor, around 0.55 gives the size the game has at 1080p
- **Leaving a match:** pressing Leave twice quickly no longer leaves your egg on the home screen blank, with no hat or guns. The game's own Leave button stops its drawing loop each time you press it, so a second press froze the egg. Better HUD now ignores the second press and, if the egg did freeze, starts it again. 6.1.10 tried this but its fix cancelled itself

#### v6.1.10

- **Early Respawn Guard:** clicking Play while the respawn countdown runs no longer locks the mouse and starts the countdown over at 5. That mostly happened after you spectated or switched teams, and 6.1.9 only caught clicks in the first 3 seconds. Now every early click just shakes the button
- **Leaving a match:** leaving right after a match opens no longer lets Play drop you into the next match before it's ready. Your egg on the home screen also no longer comes back blank, without its gun or with broken gun models
- **Spectate Right Away:** clicking Spectate during the respawn countdown now really spectates. Before, it hid the menu and left you on the death camera with no menu. The countdown keeps going while you watch, and the camera no longer jumps to the map view when it ends
- **Tooltips:** the tips on MODS rows now grow with the rest of the menus on big screens instead of staying at their 1080p size, and they stay next to the row you point at. Pop-ups also check their size again once the page has finished loading
- **Other Mods:** the Gun Sounds, Valorant Kill Sounds, Valorant Sensitivity and Mod Menu cards now show the version you have installed

#### v6.1.9

- **Spectate Right Away:** the Spectate button shows as soon as you die, instead of after the respawn countdown. It's a switch under **MODS ▸ Menus**, on by default.
- **Hide FPS + Hide Ping:** with both on, the small box where the readouts sat is hidden too, instead of staying on screen empty.
- **Early Respawn Guard:** clicking Play too soon after you die used to restart the respawn countdown, so you waited the full 5 seconds again. The click now just shakes the button and the countdown keeps going. It's a switch under **MODS ▸ Menus**, on by default.
- **Other Mods:** a new page in **MODS** lists the other mods by Virojet. Each card says whether it's installed, with a button to install it and a link to its page. Mod Menu opens from here too.

#### v6.1.8

- **Chick'n Winner Fix:** if clicking Chick'n Winner leaves it blank, or hides the menus until you reload, Better HUD now puts it back after a few seconds (right away once its pop-up is closed). It's a switch under **MODS ▸ Menus**, on by default.

#### v6.1.7

- **Auto Fullscreen:** asks for fullscreen in the same click that starts the match, the way video sites do, so the browser lets it through. Switching tabs or leaving fullscreen some other way no longer keeps it off for the rest of the match: only holding Esc does

#### v6.1.6

- **Uncap FPS:** on a PC whose graphics can't keep up, the mouse no longer stalls and then turns the view all at once. The extra frames now wait for the graphics card, so mouse moves arrive on time

#### v6.1.5

- **Tooltips:** closing Settings with **Esc** while the mouse is on a MODS row no longer leaves that row's tip on the screen until the next click

#### v6.1.4

- **Hide Challenges:** a new switch under **MODS ▸ HUD** hides the Challenges list on the respawn screen and the Challenge Complete pop-up (and its sound) during matches. The respawn screen closes the gap, and the home screen keeps its Challenges tab, so you can still claim rewards there

#### v6.1.3

- **GitHub button:** the MODS footer has a GitHub button next to Discord and YouTube, linking to the source code and releases

#### v6.1.2

- **Smart Auto Detail:** it no longer stutters while you play. Changing the resolution rebuilds the game view, which holds up a frame, so it now waits until the mouse is free (you die, pause or open a menu). It decides from the FPS over the whole stretch since the slow moment, so a single dip doesn't trigger it. Only after a full minute under 25 FPS does it step down mid-match. The next match starts at the step the last one kept, and it remembers what it learned
- **Infinite Chat History:** turning it off now trims the chat back to the game's own small box right away. Before, the messages you had kept stayed in it for the whole match
- **Update now:** after you press it (the toast or the MODS footer), Better HUD tells you to reload the game with F5 to start using the new version, and the footer says **Reload to update** until you do
- **README:** removed a line about blocking tracking scripts, which Better HUD doesn't do, and rewrote Privacy to list everything that's requested

#### v6.1.1

- **Legacy Skins:** turning it on could leave the game stuck on the loading screen, mostly when playing as a guest. Better HUD swapped in the classic gun models before the game had loaded them. Now it waits until the game is ready, loads them, then swaps, and the classic guns show on the home screen egg too

#### v6.1.0

- **Tab Out keeps your view:** tabbing out used to call the game's respawn step, so your aim snapped toward the spawn direction when you came back. Now you face the same way as before, and moving the free cursor while you're out doesn't turn you
- **Tab Out locks like the game:** tabbing back in uses the game's own **Fix Mouse Glitch** setting. Before, that fix stayed off until your next respawn. If the browser refuses the lock, you stay out and the key tries again
- **Tab Out key:** it now reaches Tab Out before the game, so it can't open the pause menu by mistake (this happened more often after using chat). Holding the key down no longer flips you out and back in
- **Render Scale:** back in **MODS ▸ FPS & Ping**, above FPS Check. A slider from 1 to 4 that lowers the resolution for more FPS. Smart Auto Detail works on top of it, and FPS Check lists it and suggests it when FPS is low. Old settings codes with it still import
- **Install count:** Better HUD now adds one to a public install counter the first time it runs (see [Privacy](./README.md#privacy)). Players who update count once too, so the total includes everyone already using it

#### v6.0.0

- **Welcome Guide:** a first install now opens a short setup in place of the "what's new" window. Step 1 has four popular switches (Smart Auto Detail, Server Picker, Infinite Chat History, Auto Fullscreen), step 2 the five starter crosshairs (or keep your own), step 3 shows where the MODS and CROSSHAIR tabs, the Stats Hotkey, Discord and YouTube are. Open it again from **MODS ▸ Manage ▸ Welcome Guide**
- **Disable All Particles:** smoke now stays visible while it's on. It still hides explosion fire, yolk bursts, damage splats, shell-casing bursts and bullets
- **Name:** messages in the browser console are now tagged `[Better HUD]` instead of `[Better UI]`. The script keeps its name in Tampermonkey, so it updates in place as usual

#### v5.9.0

- **YouTube:** a new button at the bottom of the MODS tab and a link in the changelog window open the official [Better HUD YouTube channel](https://www.youtube.com/channel/UC0tvOmAiozrBas9b6ZnCUyw)
- **Footer buttons:** **Check for updates** is now a square button with update arrows, and **Join Discord** a square button with the Discord logo. Both keep their tooltips. The arrows turn on hover and spin while a check runs

#### v5.8.2

- **Trade kills:** match stats count every kill in the kill feed. When two players kill each other at the same moment, or a grenade lands after its thrower died, the game leaves that kill off its own scoreboard; Better HUD now counts it
- **Last second:** kills and deaths in the last second are no longer lost when a player leaves, when you leave a match or close the tab, or when you press **Reset Live Stats**. A player who leaves during your first minute in a match keeps their row if they got a kill or died while you were there

#### v5.8.1

- **Match History saving:** a match where nothing changed after its first 20 seconds is saved too. It used to be left out of the history
- **Leaving a match:** leaving ends the match right away. The **Stats Hotkey** opens Match History again instead of the scoreboards, the match no longer shows as "Playing now", and it keeps its real length if you close the tab later
- **Rename / Delete:** the buttons on a saved match can be clicked when you hover the row. The hidden Played column was taking the clicks
- **Esc:** closes a stats window you opened during a match, once the game lets go of the mouse

#### v5.8

- **Tab Out fix:** with Tab Out on, the game still thought the mouse was locked, so after a death it waited for an unlock that never came and the screen froze on the death camera with no respawn menu. Now when the game releases the mouse (a death, Esc, leaving a match) Tab Out ends and the game is told, so the respawn menu shows and the mouse works again. Tab Out also only starts while the mouse is really locked, so pressing it on the death screen does nothing
- **Hide Scoreboard / Hide Kill Feed:** **Hide Scoreboard & Kill Feed** is split into two switches under **MODS ▸ HUD**, so you can hide one and keep the other. Your old setting carries over to both, and settings codes keep working
- **Join Discord:** a button at the bottom of the MODS tab and a link in the changelog window open the Better HUD Discord server, with help, news and all the links

#### v5.7

- **Match Stats redesign:** the stats window uses the game's popup look with MODS-style cards, smaller and in the middle of the screen. The match you're playing is the first row of **Match History**, marked "Playing now" with a running time and your live K / D; click it for the scoreboards. Saved matches sit in columns (Match / Played / K / D) with **Game Mode** and **Map** filters, and **Rename** / **Delete** show when you hover a row. A match shows its code, time, map, server, mode and length as chips, with the two teams side by side and your own row highlighted. The **Stats Hotkey** opens the live scoreboards in a match and Match History on the home screen
- **Lifetime totals removed:** Match History shows the totals of your saved matches instead, and backup files no longer include lifetime totals
- **Changed page:** the last page in the MODS sidebar lists only the settings that differ from their defaults, with a **Reset** link for each
- **Hide Damage Splats:** new under **MODS ▸ Effects**, off by default. Hides the yolk splats when an egg is hit or cracked. **Hide Yolk Burst** still hides only the burst
- **Disable All Particles** now turns off everything on the Effects page: explosion fire, yolk bursts, damage splats, shell bursts and bullets too. While it's on, those switches show on and dimmed; turn it off and they're back the way you set them
- **Copy Support Info:** new under **MODS ▸ Manage**. Copies a few lines for a bug report: the Better HUD version, browser, graphics card, screen size, which game patches applied, the names of the settings you've changed, and anything that failed to load. Nothing is sent anywhere
- **FPS Check picture:** **Copy** in the FPS Check puts a picture of the results on your clipboard, ready to paste into Discord. Browsers that can't copy pictures get the text, as before
- **Auto-pick Best Server:** waits until every region shows a ping, then switches only if another region is faster by at least 15 ms or 20 %. A region you pick yourself is kept
- **Auto Fullscreen:** works like F11. In Chrome and Edge, Esc only pauses, and holding Esc leaves fullscreen until the next match. Turning the setting off leaves the fullscreen it started
- **Menu sounds:** MODS and Crosshair toggles, sliders and key fields, the Server selector and the stats window make the same sounds as the game's own menus
- **Esc fix:** an Esc that cancels a key field, clears the MODS search or closes a MODS dialog no longer closes Settings too
- **Clear on a hotkey sticks:** clearing the **Stats Hotkey** or **Tab Out Key** stays cleared after a reload, and Space as the Tab Out Key is kept too
- **Match History button** shows up together with the play row instead of popping in after it
- **Old settings codes:** codes that start with `SSB-MODS-` (from much older versions) can't be imported anymore. `M-` and `M2-` codes still work

#### v5.6

- **Lifetime Stats:** a row above Match History shows your lifetime games, kills, deaths and KDR, with the date they started. It includes matches that are no longer in the last 40 kept: a match is added once when it drops off the list or when you use Clear History. **Breakdown** lists the totals by mode and by map, and **Reset** starts them over
- **Crosshair Undo / Redo / Revert:** the second row of the profile toolbar in the **Crosshair** tab. **Ctrl+Z** and **Ctrl+Y** (or Ctrl+Shift+Z) work too, and a slider drag counts as one step. Undo keeps up to 40 steps until the page reloads. **Revert** puts the selected profile back the way you last saved it, and Undo can take a Revert back. Text and color fields keep their own Ctrl+Z
- **Match History button:** now a round clock button, the height of the play row, beside Game Mode on the home screen. Hover it to see it rewind
- **Save / Load Backup File:** new tiles under **MODS ▸ Manage**. Save writes your MODS settings, crosshairs, favorites, match history and lifetime stats to one file. Load shows what will change first, then merges crosshair profiles, favorites and history and reloads the page
- **Volume slider:** the pause-menu slider now sets the game's sound directly, so it works in every game language and stays in step with Settings. The value is saved when you let go of the slider
- **Shorter changelog:** the in-game changelog lists the last two versions, with a link to the full history here

#### v5.5

- **Smart Auto Detail:** new under **MODS ▸ FPS & Ping**, on by default. When your FPS dips under 40, the game's own Auto Detail turns shadows off, then halves the resolution and keeps it that way. Smart Auto Detail takes over from it: it lowers the resolution a step at a time (85%, 70%, then 50%), keeps a step only if your FPS goes up, and raises it again once your FPS recovers. It leaves shadows alone and saves nothing, so every match starts sharp. The game's Auto Detail setting needs to stay on
- **FPS Check:** a **Run Check** button at the bottom of **MODS ▸ FPS & Ping**. It measures your frame rate and looks for common causes of low FPS: the browser not using your graphics card, a faster graphics card left unused, a battery saver holding you to 30 FPS, or the game stuck at half resolution. It tells you how to fix each one, and **Copy** puts the report on your clipboard
- **FOV (Black Bars):** the HUD and menus keep their normal size again, like in v5.3. Only the game view goes between the bars, and the scope lines up with it. The bars also wait for the match itself, so the loading screen and the inventory stay full-size
- **Resize Everything:** a new switch under **MODS ▸ Gameplay**, below FOV (Black Bars). Turn it on to fit the HUD and menus between the bars too, like a shorter browser window (the v5.4 look)

#### v5.4

- **FOV (Black Bars):** now works like dragging your browser window shorter. In a match, the game view, the HUD and the pause menu all fit between the black bars, sized as they would be in a window that short. The HUD used to stay full-screen, on top of the bars
- **Scope lines:** the scope now lines up with the black bars, so FOV no longer turns on **Hide Scope Lines**. If it turned that on for you, switch it off under **MODS ▸ HUD**
- **Disable Anti-Aliasing is back** under **MODS ▸ FPS & Ping**. It turns off the game's edge smoothing, which can raise your FPS on a weak graphics card. Press **F5** after changing it
- **Disable Chat Cooldown removed:** the game's servers now enforce the chat limit themselves, so the switch no longer helped

#### v5.3.1

- **Disable Chat Cooldown:** a new switch under **MODS ▸ Chat** lets you send chat messages back to back. Normally the game hides the chat box after 3 quick messages, then lets you send one more every 4 seconds. It's off by default and works as soon as you turn it on
- **No Chat Cooldown script:** the same fix as a tiny separate script, for players who don't use Better HUD. That script is no longer available

#### v5.3

**MODS**
- **Sidebar:** the search box and a button for each section (HUD, Chat, Effects, FPS & Ping, Menus, Stats, Gameplay, Manage) sit in a panel on the left. The tab shows one section at a time and remembers the last one you opened
- **Cards:** each setting is a card with its name, its description underneath and a switch. Cards that are on get an orange edge
- **Search:** finds settings in every section. Section buttons with no matches are greyed out, and clearing the search takes you back to the section you were on
- **Manage:** Copy, Import and Reset are tiles that say what they do

**Crosshair**
- **New layout:** the preview and your profiles share one panel on the left, and the preview grows to fill it. Arms and Center Dot are laid out like a MODS page, with switches, color fields and one-line sliders
- **Background:** one field under the preview holds the four preset backgrounds and your own color
- **Center Dot:** Dot, Plus and Still are one control with an icon each
- **Gallery:** a page of its own with a **Back** button. Drag cards to reorder them, as before
- **Reset Crosshair:** a quiet row at the end of the list. It still asks before resetting
- **Fixes:** rows that appear after you open a group or change the dot shape are no longer cut off, and the highlight around the box or switch you're using shows in full

**Both tabs**
- **Footer bar:** the version, update status, **Check for updates** and the credit sit on one bar along the bottom. It stays put while you scroll
- **Scrolling:** a slim scrollbar, and long lists fade out at the edge while there's more to scroll

**Pause menu**
- **Reset Volume:** a glass button with a reset icon, like Reset Crosshair
- **Team scores:** on tall screens the pause menu no longer covers the team scores at the top

#### v5.2.3

- **Dot outline saves:** the center dot's **Outline Color** is kept when you reload the page. It used to go back to black on every refresh

#### v5.2.2

- **Update reminder:** when a new Better HUD comes out, you get one friendly reminder the next time you load the game. It shows once per version, so it never nags
- **Update status:** the bottom of the MODS tab shows whether you're **Up to date**. When an update is waiting, an **Update** button installs it in one click
- **Faster update checks:** the automatic check now runs at most every 30 minutes (was 6 hours), so you hear about a new version soon after it comes out
- **Wider Crosshair tab:** the Crosshair tab uses the same wide Settings window as MODS, so the profile buttons are never cut off

#### v5.2.1

- **Settings tabs:** the **CROSSHAIR** tab no longer sticks out past the right edge of the Settings window on some screens. All five tabs now share the row equally at any screen size

#### v5.2

**Crosshair**
- **Starter crosshairs:** five profiles to try now lead your gallery: **Default**, **Techno**, **Green Dot**, **No Hair** and **No Center Dot**. Profiles you made are kept right after them
- **Quick picker:** a row of small previews under **GALLERY** switches profiles in one click. When they don't all fit, a **+N** card opens the gallery
- **Reorder the gallery:** drag cards to change their order (or focus a card and press **Alt + arrow keys**). The quick picker and the profile list follow the same order
- **Dot outline:** the center dot has its own **Outline Color** and **Outline Width** (**Crosshair ▸ Center Dot ▸ Dot**). A wider outline grows around the dot so the fill keeps its size, for example a pink outline around a white dot. Width 0 removes the outline
- **Profiles always on:** picking, saving, importing or creating a profile turns the Crosshair Customizer on
- **Sharp Still crosshair:** the Still center crosshair is drawn on exact screen pixels, so it stays crisp on high-resolution screens and at any Windows scaling
- **Consistent previews:** crosshair previews look the same at every resolution and scaling (arms used to grow with screen height while the dot didn't)
- **Easier to use:** gallery cards work with the keyboard and show their buttons on touch screens, and the "customizer is off" message has a **Turn it on** button

**Settings**
- **Safer settings codes:** codes now end in a check, so a code that was cut off or mistyped is refused instead of half-applied. Importing lists what will change before you confirm, and hotkeys like `/` or `[` are saved correctly. Older codes still work
- **Key pickers:** **Stats Hotkey** and **Tab Out Key** wait for the next key you press. **Esc** or a click elsewhere cancels, and **Clear** removes the key
- **Search shows descriptions:** search results show each setting's description under its name
- **Auto-pick Best Server:** now a setting under **MODS ▸ Menus**
- **Keyboard controls:** MODS and Crosshair checkboxes work with **Tab** and **Space**, with a visible focus outline. Dialog fields are labeled and show clear validation messages
- **Tidier tabs:** the MODS and CROSSHAIR tab labels are smaller and always fit their tabs at any resolution or zoom
- **Clearer feedback:** section shortcuts with no search matches are disabled, and narrow settings panels wrap their controls

**Match History**
- **Filters and export:** filter by mode or map, see your KDR, and export the matches you see as JSON or CSV
- **Reliable edits:** renaming or deleting a match changes the right one, even when two matches share a game code
- **Keyboard support:** open matches with **Enter**, and **Esc** closes the stats panel

**Game screen**
- **Chat history:** paused chat keeps your reading position and offers a jump-to-latest button when new messages arrive

**Performance and reliability**
- **Lighter background work:** menu tasks share one timer that sleeps while the tab is hidden or you're in a match. Match history is saved at most every 2 seconds, and mode, map and spectate detection read the game's own state instead of scanning the page
- **Fewer update checks:** the automatic update check runs at most every 6 hours; **Check for updates** still checks right away
- **Safer loading:** the screenshot library behind stat images is verified before it runs, and the classic sound files come from a fixed version
- **Cleanup:** removed leftovers from retired settings and an unused server panel

#### v5.1

- **In-game pop-ups:** copying, importing and resetting settings, crosshair profiles, match history and favorites now use Better HUD's own pop-ups instead of the browser's. The confirmation shows the code you copied, and if your browser blocks the clipboard you get the code to copy by hand
- **New MODS layout:** settings are regrouped into HUD, Chat, Effects, FPS & Ping, Menus, Stats, Gameplay and Manage, with shortcut buttons beside the search box that stay pinned while you scroll. New controls are marked **NEW**
- **Clearer names:** for example **Hide Scoreboard & Kill Feed** (was Hide Player Readouts), **Server Picker**, **Match History Button** and **Hide Box Background**. Searching for the old names still finds them
- **Better search:** also searches each setting's description, has a clear button, and tells you when nothing matches. **Esc** clears it
- **Complete settings codes:** codes now include Infinite Chat History, the Match History button and the favorites options, and **Reset All Mod Settings** resets them too
- **Check for updates:** a new button at the bottom of the MODS tab checks GitHub right away
- **Preview backgrounds:** one-click Sky, Grey, Dark and White backgrounds for the crosshair preview
- **Update prompt:** the update-available card has a clearer layout, a close button and a **What's new** link
- **Consistent tooltips:** every Better HUD button shows the same styled tooltip, including the stats panel and crosshair profile buttons

#### v5.0.1

- **Hide Chat hides the whole chat:** the chat box in the bottom-left corner is hidden too, not just the messages
- **No more Server button blink:** the Server selector on the home screen no longer flickers off and on right after the page loads
- **New crosshair profiles start enabled:** creating a profile turns the Crosshair Customizer on, so you can start editing right away
- **Performance Settings removed:** Render Scale, Disable Shadows, Disable Anti-Aliasing and Low Texture Filtering are gone from the MODS tab. If you had any of them on, the game goes back to its normal graphics

#### v5.0

- **Smoother menus:** no more stutter when opening panels or switching tabs. A background check that re-measured the whole page after every change no longer runs, and the mod's own background work on the menus is about halved
- **Faster loading:** the mod prepares the game's code in one pass instead of three, so there's about 80 ms less work before the game starts
- **Infinite Chat stays small:** while you play, the chat stays a small box in the corner instead of growing to cover the screen after you pause and resume
- **Stuck chat box fixed:** the blue paused-chat box no longer stays on screen after you spawn
- **Chat fixes:** with Infinite Chat History on, the "share game link" line shows once when you join, messages from your last match no longer carry over, and messages that arrive together stay in order
- **Tighter settings panel:** the MODS list now reaches down to Cancel / Confirm, so the big empty gap at the bottom is gone
- **Positional audio:** with Audio Optimization on (the default), sounds above or below you now adjust as you climb or drop
- **Lighter matches:** Stats History saves at most every 15 seconds mid-match, and always right away when the match ends or you pause
- **Reliable startup:** fixed an error that could stop some features from loading when the userscript manager starts the mod very early
- **Easier bug reports:** the browser console now lists which game tweaks loaded (see [Troubleshooting](./README.md#troubleshooting))

#### v4.10

- **Better defaults:** new installs start with the recommended `M-Fb1Ul0Gb1Gl1Sp1` settings preset
- **Cleaner first launch:** the HUD box and front-page server list are hidden, shell-burst particles and scope lines are disabled, and match stats stay pinned
- **Consistent reset:** **Reset All Mod Settings** restores the same recommended v4.10 defaults
- **Saved preferences preserved:** updating does not overwrite settings a user has already chosen


#### v4.9.14
- **Infinite Chat History:** the game deletes older chat messages as the log grows, so scrolling back showed nothing. Chat is now kept for the whole match — pause or open chat and scroll up to read it all. New toggle under **MODS ▸ Game HUD**
- **Match History button:** a button on the home screen, beside the Server selector, that opens your saved match history in one click. New toggle under **MODS ▸ Mod HUD Widgets**
- **"Hide Game HUD" is now just "Game HUD"**, since the section holds more than hide toggles

#### v4.9.13
- **Team swaps no longer wipe the scoreboard:** switching teams mid-game reshuffles player slots, which could make the tracker think the match had restarted and reset **everyone** to 0. Stat resets are now driven only by actually joining a new lobby
- **Stats continue across rounds:** while you stay in the same lobby, your K / D keeps accumulating and stays a single Match History entry instead of splitting into a new one every round
- **No more random mid-match resets:** a one-frame stat glitch or a background game connection can no longer look like a match ending — normal play, including tabbing out and back in, never wipes your stats

#### v4.9.8
- **Match-end stats hardened:** longer matches no longer drop players from the scoreboard or write a junk 2-second duplicate match to Stats History — a second end-of-match rollover can no longer fire right after the first, and trivially short matches are never saved

#### v4.9.7
- **Match-end scoreboard:** when a match ends, the live scoreboard now holds the final K / D instead of flashing to 0 — it resets only when the next match actually starts, and no longer writes a blank duplicate match to Stats History

#### v4.9.6
- **Loading freeze fixed:** the game no longer hangs on the loading screen when **Uncap FPS** is on — it now engages only in-match, so the game always loads and reloads cleanly
- **Accurate live stats:** kills (including **melee and grenade** kills) count reliably, a new game or round restarts at **0**, and leave-and-rejoin still carries your totals over
- **Stats History:** every match/round gets its own entry (no overwrites), games save even when the server code can't be read, and you can now **Download** a match scoreboard (not just Copy). A renamed match hides its game code — hover the name to reveal it — and the code is kept out of copied/saved images
- **Live server regions:** the picker mirrors the game's real region list — retired regions (US Central) disappear, new ones appear automatically with live ping, and region names no longer pick up a stray "ms"
- **UI polish:** the respawn-screen volume slider and Match Stats box are sized to match the native panel, and the selected-region checkmark no longer appears upside down
- **Performance:** less idle and in-match overhead from observers, timers, and stats saves

#### v4.9
- **Update prompt fix:** the "update available" toast no longer appears when you're already on the latest version, and won't re-nag once dismissed
- **More accurate stats:** duplicate-named players now get their own scoreboard rows instead of merging into one, and your kills / deaths are preserved if you leave and rejoin the same match
- **Stats copy fix:** the **Copy / Download as image** button now captures the entire stats panel — no more clipped columns or stretched layout
- **Absurd stats fix:** players no longer show impossible totals (e.g. 1000+ kills) when several share a name or a player slot is recycled mid-match
- **Changelog access:** click the version text at the bottom of the mod settings panel to reopen the changelog any time, with older versions available from a dropdown
- **Stats History:** recent matches are now saved so you can revisit the scoreboard, map, mode, server, and match duration later
- **Low Textures:** optional lower texture filtering for cheaper GPU sampling and extra FPS
- **Adaptive UI:** mod menus and panels now scale better across resolutions instead of relying on fixed pixel sizing
- **Favorites controls:** export / import favorites buttons stay aligned beside the egg-color picker and scale with the player's resolution
- **Stats fixes:** stat screenshots use the game font, long stats panels scroll correctly, duplicated empty stat rows are gone, and the match timer ticks again
- **Settings fixes:** imported/reset settings save correctly, and the server-picker arrow no longer sticks

- **v4.8.5** — update-on-reload prompt, scope cleanup, auto-update headers, and the first in-game changelog popup
- **v4.8.2** — redesigned crosshair profiles, profile gallery, FOV black bars, classic models and SFX settings, performance cleanup, and match-stats fixes
- **v4.7** — see [`archive/Better-UI-V4.7.txt`](./archive/Better-UI-V4.7.txt)
- **v4.6** — see [`archive/Better-UI-V4.6.txt`](./archive/Better-UI-V4.6.txt)
