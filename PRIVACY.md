# Better HUD v8.0.1 privacy and notices

Better HUD is an independent userscript. Use it only where you have permission. The [Shell Shockers terms](https://bluewizard.com/shellshockers-eula/) restrict mods. See [third-party notices](THIRD-PARTY-NOTICES.md) for open permissions questions.

## Where choices are stored

Storage is separate on each game site. Better HUD registers for HTTPS pages on the existing 77 host patterns. It requests no additional userscript grants. The page and scripts running in the same context may access site storage. Separate browser profiles provide separate storage.

- **Settings → MODS → Manage → Privacy & notices** explains storage and external connections. This notice is read-only. Other Mods uses bundled icons, even if a previous installation allowed online icon refresh. The notice opens once when you close the update screen. This uses the version stored on that site. Closing the notice does not turn on any services.
- **Advanced Settings → Manage → Copy Support Info** lets you inspect and edit the proposed report. Copying puts the text on the clipboard. The button does not submit a ticket. Device, screen and browser details can identify your setup. Reports list error tags without raw error messages.
- **Save Backup File** can include settings, crosshair profiles, favorites and match history, including other players’ names. Review the contents before sharing. Backups exclude Chat authentication keys and the new network choices.
- **Clear Local Settings & History** clears recognized Better HUD settings and history for this site after confirmation. It can affect other Better HUD versions using the same keys. It leaves downloaded files, other sites, the game’s own settings and separate Chat records in place. Close other Better HUD tabs first to avoid saving old preferences again.

## Friend Chat

The bubble opens a connection review. Join or Connect approves the selected address for that account. Automatic reconnection requires an exact saved match. Turning off Friend Chat disconnects updated tabs that share storage on this game site and cancels automatic reconnection for the active player. Reload older tabs once after updating. Other game sites and browser profiles have separate settings. Turning chat back on restores the bubble. Choose **Connect** to join again.

Local device keys, links, nicknames, quiet lists and notes are kept in a separate IndexedDB database. Clearing the settings alone is not a request to erase those records or messages held by a server.

Connecting shares a player ID, a public device key and proof, public name, presence and friend checks with the chosen service. The server can read conversations, invites and shared stats. Staff may see IDs and prior names. Global Chat is public. Review names and scores before sharing. Playing embedded video or requesting a link preview can contact another service. Server policies and retention are controlled by the server operator.

## Other connections

Like the game, this script reads game resources from the site. Clicking external links opens their destinations. Network services may see your IP address and request metadata.

- The GitHub installer links to a versioned, integrity-checked runtime on GitHub. The Greasy Fork edition links to its translations on GitHub. If a script manager exposes version information, a manual version check can query GitHub with a jsDelivr fallback. The GitHub edition offers optional background version and mod catalog checks under **Advanced Settings → Manage → Update checks & install reporting**. A separate one-time choice sends the install count to Abacus with no player ID or settings. There is no automatic retry. A userscript manager’s own updates are independent.
- For pictures of scoreboards or FPS reports, the GitHub-based builds can fetch a pinned screenshot library from cdnjs or jsDelivr and fonts from Google. The Greasy Fork edition identifies the library as a dependency. Enabling Legacy Sounds can fetch audio from GitHub. See the [component list](THIRD-PARTY-NOTICES.md).
- The replacement inventory draws its own added symbols. It uses native game controls and existing item data. Its HUD code does not download a creator directory or external icon files. Newsletter, merchandise, channel links and the browser notification prompt require an action on the corresponding icon.
