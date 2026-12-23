// ==UserScript==
// @name         Shell Shockers Better UI
// @version      7.4.0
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
// @icon         data:image/png;base64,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
// @homepageURL  https://github.com/Virojet/Shell-Shockers-Better-Hud-Mod
// @supportURL   https://github.com/Virojet/Shell-Shockers-Better-Hud-Mod/issues
// @match        *://*.shellshock.io/*
// @match        *://*.algebra.best/*
// @match        *://*.algebra.vip/*
// @match        *://*.biologyclass.club/*
// @match        *://*.deadlyegg.com/*
// @match        *://*.deathegg.world/*
// @match        *://*.eggboy.club/*
// @match        *://*.eggboy.xyz/*
// @match        *://*.eggcombat.com/*
// @match        *://*.egg.dance/*
// @match        *://*.eggfacts.fun/*
// @match        *://*.egghead.institute/*
// @match        *://*.eggisthenewblack.com/*
// @match        *://*.eggsarecool.com/*
// @match        *://*.geometry.best/*
// @match        *://*.geometry.monster/*
// @match        *://*.geometry.pw/*
// @match        *://*.geometry.report/*
// @match        *://*.hardboiled.life/*
// @match        *://*.hardshell.life/*
// @match        *://*.humanorganising.org/*
// @match        *://*.mathactivity.xyz/*
// @match        *://*.mathactivity.club/*
// @match        *://*.mathdrills.info/*
// @match        *://*.mathdrills.life/*
// @match        *://*.mathfun.rocks/*
// @match        *://*.mathgames.world/*
// @match        *://*.math.international/*
// @match        *://*.mathlete.fun/*
// @match        *://*.mathlete.pro/*
// @match        *://*.overeasy.club/*
// @match        *://*.risenegg.com/*
// @match        *://*.scrambled.tech/*
// @match        *://*.scrambled.today/*
// @match        *://*.scrambled.us/*
// @match        *://*.scrambled.world/*
// @match        *://*.shellshockers.club/*
// @match        *://*.shellshockers.life/*
// @match        *://*.shellshockers.site/*
// @match        *://*.shellshockers.us/*
// @match        *://*.shellshockers.world/*
// @match        *://*.shellshockers.xyz/*
// @match        *://*.shellsocks.com/*
// @match        *://*.softboiled.club/*
// @match        *://*.urbanegger.com/*
// @match        *://*.violentegg.club/*
// @match        *://*.violentegg.fun/*
// @match        *://*.yolk.best/*
// @match        *://*.yolk.life/*
// @match        *://*.yolk.rocks/*
// @match        *://*.yolk.tech/*
// @match        *://*.yolk.quest/*
// @match        *://*.yolk.today/*
// @match        *://*.zygote.cafe/*
// @match        *://*.shellshockers.best/*
// @match        *://*.eggboy.me/*
// @match        *://*.algebra.monster/*
// @match        *://*.combateggs.com/*
// @match        *://*.deathegg.life/*
// @match        *://*.eggbattle.com/*
// @match        *://*.egggames.best/*
// @match        *://*.eggshock.com/*
// @match        *://*.eggshock.me/*
// @match        *://*.eggshock.net/*
// @match        *://*.eggshooter.best/*
// @match        *://*.eggshooter.com/*
// @match        *://*.eggwarfare.com/*
// @match        *://*.eggwars.io/*
// @match        *://*.scrambled.best/*
// @match        *://*.shellgame.me/*
// @match        *://*.shellplay.live/*
// @match        *://*.shellshock.guru/*
// @match        *://*.shellshockers.ca/*
// @match        *://*.shellshockers.today/*
// @match        *://*.shellshockers.website/*
// @match        *://*.shellshockers.wiki/*
// @match        *://*.yolk.monster/*
// (html-to-image is lazy-loaded from cdnjs, with an SRI hash, on the first stats screenshot or FPS Check picture)
// @require      https://raw.githubusercontent.com/Virojet/Shell-Shockers-Better-Hud-Mod/main/code/better-hud-7.4.0.js#sha256=496cdb5d5d6aab55a49d90f9aa3acbd8808b08b98bd099735f6a3486eca7cb81
// @grant        none
// @run-at       document-start
// @downloadURL  https://raw.githubusercontent.com/Virojet/Shell-Shockers-Better-Hud-Mod/main/Shell-Shockers-Better-Hud.user.js
// @updateURL    https://raw.githubusercontent.com/Virojet/Shell-Shockers-Better-Hud-Mod/main/Shell-Shockers-Better-Hud.meta.js
// ==/UserScript==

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
