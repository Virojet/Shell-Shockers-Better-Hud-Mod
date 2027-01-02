// ==UserScript==
// @name         Shell Shockers Better UI
// @version      8.0.2
// @description  Customize the Shell Shockers HUD, crosshair and stats, switch languages, and use optional Friend Chat on a shared Better HUD server.
// @description:ja     Shell Shockers の HUD、照準、戦績をカスタマイズ。言語を切り替え、共通の Better HUD サーバーでフレンドとチャットできます。
// @description:zh-TW  Shell Shockers 的 Better HUD 模組，提供 FPS 與延遲顯示、介面與準星編輯、戰績、聊天工具和伺服器選擇。支援繁體中文。
// @description:es     Better HUD para Shell Shockers: contador de FPS y ping, Uncap FPS, editor de mira (crosshair), estadísticas de partidas con historial de KDR, opciones de HUD y efectos, herramientas de chat y selector de servidor.
// @description:pt-BR  Better HUD para Shell Shockers: contador de FPS e ping, Uncap FPS, editor de mira (crosshair), estatísticas das partidas com histórico de KDR, opções de HUD e efeitos, ferramentas de chat e seletor de servidor.
// @description:ru     Better HUD для Shell Shockers: счётчик FPS и пинга, Uncap FPS, редактор прицела (crosshair), статистика матчей с историей KDR, настройки HUD и эффектов, инструменты чата и выбор сервера.
// @description:tr     Shell Shockers için Better HUD: FPS ve ping sayacı, Uncap FPS, nişangah düzenleyici (crosshair), KDR geçmişiyle maç istatistikleri, HUD ve efekt ayarları, sohbet araçları ve sunucu seçici.
// @description:id     Better HUD untuk Shell Shockers: penghitung FPS dan ping, Uncap FPS, editor crosshair, statistik pertandingan dengan riwayat KDR, pengaturan HUD dan efek, alat chat, dan pemilih server.
// @description:fr     Better HUD pour Shell Shockers : compteur de FPS et de ping, Uncap FPS, éditeur de viseur (crosshair), statistiques des parties avec historique du KDR, réglages du HUD et des effets, outils de chat et choix du serveur.
// @description:de     Better HUD für Shell Shockers: FPS- und Ping-Anzeige, Uncap FPS, Fadenkreuz-Editor (crosshair), Match-Statistiken mit KDR-Verlauf, HUD- und Effekt-Schalter, Chat-Werkzeuge und Serverauswahl.
// @namespace    https://github.com/ViroGear/Shell-Shockers-Better-Hud-Mod
// @author       Virojet
// @license      MIT
// @copyright    2026 ViroGear
// @icon         data:image/png;base64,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
// @homepageURL  https://github.com/Virojet/Shell-Shockers-Better-Hud-Mod
// @supportURL   https://github.com/Virojet/Shell-Shockers-Better-Hud-Mod/issues
// @match        https://*.shellshock.io/*
// @match        https://*.algebra.best/*
// @match        https://*.algebra.vip/*
// @match        https://*.biologyclass.club/*
// @match        https://*.deadlyegg.com/*
// @match        https://*.deathegg.world/*
// @match        https://*.eggboy.club/*
// @match        https://*.eggboy.xyz/*
// @match        https://*.eggcombat.com/*
// @match        https://*.egg.dance/*
// @match        https://*.eggfacts.fun/*
// @match        https://*.egghead.institute/*
// @match        https://*.eggisthenewblack.com/*
// @match        https://*.eggsarecool.com/*
// @match        https://*.geometry.best/*
// @match        https://*.geometry.monster/*
// @match        https://*.geometry.pw/*
// @match        https://*.geometry.report/*
// @match        https://*.hardboiled.life/*
// @match        https://*.hardshell.life/*
// @match        https://*.humanorganising.org/*
// @match        https://*.mathactivity.xyz/*
// @match        https://*.mathactivity.club/*
// @match        https://*.mathdrills.info/*
// @match        https://*.mathdrills.life/*
// @match        https://*.mathfun.rocks/*
// @match        https://*.mathgames.world/*
// @match        https://*.math.international/*
// @match        https://*.mathlete.fun/*
// @match        https://*.mathlete.pro/*
// @match        https://*.overeasy.club/*
// @match        https://*.risenegg.com/*
// @match        https://*.scrambled.tech/*
// @match        https://*.scrambled.today/*
// @match        https://*.scrambled.us/*
// @match        https://*.scrambled.world/*
// @match        https://*.shellshockers.club/*
// @match        https://*.shellshockers.life/*
// @match        https://*.shellshockers.site/*
// @match        https://*.shellshockers.us/*
// @match        https://*.shellshockers.world/*
// @match        https://*.shellshockers.xyz/*
// @match        https://*.shellsocks.com/*
// @match        https://*.softboiled.club/*
// @match        https://*.urbanegger.com/*
// @match        https://*.violentegg.club/*
// @match        https://*.violentegg.fun/*
// @match        https://*.yolk.best/*
// @match        https://*.yolk.life/*
// @match        https://*.yolk.rocks/*
// @match        https://*.yolk.tech/*
// @match        https://*.yolk.quest/*
// @match        https://*.yolk.today/*
// @match        https://*.zygote.cafe/*
// @match        https://*.shellshockers.best/*
// @match        https://*.eggboy.me/*
// @match        https://*.algebra.monster/*
// @match        https://*.combateggs.com/*
// @match        https://*.deathegg.life/*
// @match        https://*.eggbattle.com/*
// @match        https://*.egggames.best/*
// @match        https://*.eggshock.com/*
// @match        https://*.eggshock.me/*
// @match        https://*.eggshock.net/*
// @match        https://*.eggshooter.best/*
// @match        https://*.eggshooter.com/*
// @match        https://*.eggwarfare.com/*
// @match        https://*.eggwars.io/*
// @match        https://*.scrambled.best/*
// @match        https://*.shellgame.me/*
// @match        https://*.shellplay.live/*
// @match        https://*.shellshock.guru/*
// @match        https://*.shellshockers.ca/*
// @match        https://*.shellshockers.today/*
// @match        https://*.shellshockers.website/*
// @match        https://*.shellshockers.wiki/*
// @match        https://*.yolk.monster/*
// (html-to-image is lazy-loaded from cdnjs, with an SRI hash, on the first stats screenshot or FPS Check picture)
// @require      https://raw.githubusercontent.com/Virojet/Shell-Shockers-Better-Hud-Mod/main/code/better-hud-8.0.2.js#sha256=de595db0776683eeba4b92da174980d129d1ed3b613f560259fdb9d823dc6c85
// @grant        none
// @run-at       document-start
// @downloadURL  https://raw.githubusercontent.com/Virojet/Shell-Shockers-Better-Hud-Mod/main/Shell-Shockers-Better-Hud.user.js
// @updateURL    https://raw.githubusercontent.com/Virojet/Shell-Shockers-Better-Hud-Mod/main/Shell-Shockers-Better-Hud.meta.js
// ==/UserScript==

/* MIT License

Copyright (c) 2026 ViroGear

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/

// Better HUD itself is the file linked by @require above. Your script manager downloads it once per version and keeps it,
// so the game starts as fast as before. The hash after # lets the manager refuse a file that was changed.
// The lines below only show a message if that file is missing. A failed download is tried again each time the game loads,
// so reloading comes first; a file with the wrong hash stays refused until Better HUD is installed again.
if (!window.SSB_VERSION) {
  const tell = () => {
    const note = document.createElement("div"), link = document.createElement("a");
    note.id = "ssb-code-missing";
    note.setAttribute("role", "alert");
    note.style.cssText = "position:fixed;top:14px;right:14px;z-index:2147483647;max-width:320px;padding:12px 16px;border-radius:10px;background:#0c576f;color:#fff;font:700 14px/1.4 sans-serif";
    link.href = "https://github.com/Virojet/Shell-Shockers-Better-Hud-Mod#install";
    link.target = "_blank";
    link.rel = "noopener";
    link.style.color = "inherit";
    link.textContent = "install Better HUD again";
    note.append("Better HUD's main file didn't load. Reload the game (F5). If this keeps happening, ", link, ". Your settings are kept.");
    document.body.append(note);
    setTimeout(() => note.remove(), 30000);
  };
  if (document.body) tell();
  else addEventListener("DOMContentLoaded", tell);
}
