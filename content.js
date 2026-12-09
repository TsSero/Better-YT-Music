const THEME_CSS = `
:root, ytmusic-app, ytmusic-app-layout {
    --lis-accent: #66a3ff;
    --lis-bg: #00050f;
    --lis-surface: #0a0e18;
    --lis-item: #161c2d;
    --lis-border: rgba(255, 255, 255, 0.15);
    --ytmusic-nav-bar-height: 64px !important;
    --ytmusic-player-bar-height: 72px !important;
    --paper-tooltip-opacity: 0 !important;
}

html { scrollbar-gutter: stable !important; }
html, body, ytmusic-app, ytmusic-app-layout, #page-manager, ytmusic-browse-response, #side-panel, ytmusic-player-page {
    background-color: var(--lis-bg) !important;
}

::-webkit-scrollbar { width: 4px !important; height: 4px !important; background: transparent !important; }
::-webkit-scrollbar-thumb { background: rgba(102, 163, 255, 0.3) !important; border-radius: 10px !important; }
::-webkit-scrollbar-thumb:hover { background: var(--lis-accent) !important; }
* { scrollbar-width: thin !important; scrollbar-color: rgba(102, 163, 255, 0.3) transparent !important; }

/* YALNIZCA KÜÇÜLTÜLMÜŞ SOL MENÜ KAPAK TOOLTIP'İ */
#lis-floating-tooltip {
    position: fixed !important;
    z-index: 2147483647 !important;
    pointer-events: none !important;
    background: rgba(10, 14, 24, 0.94) !important;
    backdrop-filter: blur(12px) !important;
    border: 1px solid rgba(102, 163, 255, 0.38) !important;
    border-radius: 8px !important;
    padding: 6px 10px !important;
    color: #fff !important;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif !important;
    font-size: 12px !important;
    font-weight: 600 !important;
    line-height: 1.3 !important;
    white-space: nowrap !important;
    max-width: 280px !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.85) !important;
    opacity: 0 !important;
    transform: translateX(-4px) scale(0.97) !important;
    transition: opacity 0.14s ease, transform 0.14s cubic-bezier(0.2, 0.8, 0.2, 1) !important;
}
#lis-floating-tooltip.visible { opacity: 1 !important; transform: translateX(0) scale(1) !important; }

tp-yt-paper-tooltip, ytd-tooltip, ytmusic-tooltip-renderer, .ytp-tooltip {
    display: none !important;
    opacity: 0 !important;
    visibility: hidden !important;
    pointer-events: none !important;
}

/* ÜST BAR & SOL MENÜLER */
ytmusic-nav-bar {
    height: 64px !important; min-height: 64px !important; max-height: 64px !important;
    background: var(--lis-surface) !important; border-bottom: 1px solid var(--lis-border) !important;
    box-sizing: border-box !important;
}
ytmusic-guide-renderer, #mini-guide, #mini-guide-background {
    background: var(--lis-surface) !important; border-right: 1px solid var(--lis-border) !important;
    box-sizing: border-box !important;
}
ytmusic-guide-renderer:not([hidden]) {
    position: fixed !important; top: 64px !important; bottom: 72px !important; left: 0 !important;
    height: auto !important; max-height: none !important; margin: 0 !important; padding-bottom: 0 !important;
}
#mini-guide:not([hidden]), #mini-guide-background:not([hidden]) {
    position: fixed !important; top: 64px !important; bottom: 72px !important; left: 0 !important;
    width: 72px !important; min-width: 72px !important; max-width: 72px !important;
    height: calc(100vh - 136px) !important; min-height: calc(100vh - 136px) !important; max-height: calc(100vh - 136px) !important;
    margin: 0 !important; padding: 0 !important; overflow: hidden !important;
}

/* GENİŞ SOL MENÜ */
ytmusic-guide-entry-renderer tp-yt-paper-item {
    border-radius: 10px !important; border: 1px solid transparent !important;
    transition: background-color 0.2s ease, border-color 0.2s ease !important;
}
ytmusic-guide-entry-renderer tp-yt-paper-item::before { display: none !important; }
ytmusic-guide-entry-renderer[active] tp-yt-paper-item {
    background-color: rgba(102, 163, 255, 0.16) !important; border-color: rgba(102, 163, 255, 0.35) !important;
}
ytmusic-guide-entry-renderer[active] yt-icon { fill: var(--lis-accent) !important; }
ytmusic-guide-entry-renderer[active] yt-formatted-string, ytmusic-guide-entry-renderer[active] span {
    color: var(--lis-accent) !important;
}
ytmusic-guide-entry-renderer:not([active]):hover tp-yt-paper-item {
    background-color: rgba(255, 255, 255, 0.06) !important; border-color: rgba(255, 255, 255, 0.1) !important;
}
ytmusic-guide-entry-renderer:not([active]):hover .title { color: #fff !important; }
ytmusic-guide-entry-renderer:not([active]):hover .subtitle { color: rgba(255, 255, 255, 0.65) !important; }

ytmusic-guide-renderer ytmusic-guide-section-renderer:nth-of-type(2) ytmusic-guide-entry-renderer tp-yt-paper-item {
    display: flex !important; align-items: center !important; padding-top: 6px !important; padding-bottom: 6px !important;
}
ytmusic-guide-renderer ytmusic-guide-section-renderer:nth-of-type(2) ytmusic-guide-entry-renderer .guide-icon { display: none !important; }
ytmusic-guide-renderer ytmusic-guide-section-renderer:nth-of-type(2) ytmusic-guide-entry-renderer .title-column { min-width: 0 !important; flex: 1 1 auto !important; }

.lis-guide-cover {
    width: 38px !important; height: 38px !important; min-width: 38px !important;
    border-radius: 10px !important; overflow: hidden !important; margin-right: 12px !important;
    background-color: var(--lis-item) !important; border: 1px solid var(--lis-border) !important;
    display: flex !important; align-items: center !important; justify-content: center !important; flex-shrink: 0 !important;
    transition: border-color 0.2s ease, transform 0.2s ease !important;
}
ytmusic-guide-entry-renderer:hover .lis-guide-cover, ytmusic-guide-entry-renderer[active] .lis-guide-cover {
    border-color: var(--lis-accent) !important; transform: scale(1.03) !important;
}
.lis-guide-cover img { width: 100% !important; height: 100% !important; object-fit: cover !important; display: block !important; }
.lis-guide-cover.lis-liked-fallback { background: linear-gradient(135deg, #4b3fe0 0%, #c850c0 100%) !important; }
.lis-guide-cover.lis-episodes-fallback { background: linear-gradient(135deg, #0f3460 0%, #1d6fa5 100%) !important; }
.lis-guide-cover svg { width: 18px !important; height: 18px !important; fill: var(--lis-accent) !important; opacity: 0.85 !important; }
.lis-guide-cover.lis-liked-fallback svg, .lis-guide-cover.lis-episodes-fallback svg { fill: #fff !important; opacity: 1 !important; }

/* KÜÇÜLTÜLMÜŞ SOL MENÜ (MINI GUIDE) */
html body ytmusic-app ytmusic-mini-guide-renderer {
    position: relative !important; inset: 0 !important; display: flex !important; flex-direction: column !important;
    width: 100% !important; height: 100% !important; min-height: 100% !important; max-height: 100% !important;
    margin: 0 !important; padding: 0 !important; overflow: hidden !important; box-sizing: border-box !important;
}
html body ytmusic-app #mini-guide #items, html body ytmusic-app ytmusic-mini-guide-renderer #items {
    display: flex !important; flex-direction: column !important; align-items: center !important;
    width: 100% !important; height: 100% !important; min-height: 100% !important; max-height: 100% !important;
    padding: 12px 0 0 0 !important; margin: 0 !important; box-sizing: border-box !important; overflow: hidden !important;
}
html body ytmusic-app ytmusic-mini-guide-entry-renderer {
    width: 100% !important; height: 44px !important; min-height: 44px !important; max-height: 44px !important;
    display: flex !important; align-items: center !important; justify-content: center !important;
    flex-shrink: 0 !important; margin: 0 0 8px 0 !important; padding: 0 !important; overflow: hidden !important;
    font-size: 0 !important; line-height: 0 !important; color: transparent !important;
}
html body ytmusic-app ytmusic-mini-guide-entry-renderer .title,
html body ytmusic-app ytmusic-mini-guide-entry-renderer #title,
html body ytmusic-app ytmusic-mini-guide-entry-renderer .label,
html body ytmusic-app ytmusic-mini-guide-entry-renderer #label,
html body ytmusic-app ytmusic-mini-guide-entry-renderer yt-formatted-string,
html body ytmusic-app ytmusic-mini-guide-entry-renderer yt-attributed-string,
html body ytmusic-app ytmusic-mini-guide-entry-renderer span {
    display: none !important; opacity: 0 !important; visibility: hidden !important;
    width: 0 !important; height: 0 !important; font-size: 0 !important; position: absolute !important; pointer-events: none !important;
}
html body ytmusic-app ytmusic-mini-guide-entry-renderer tp-yt-paper-item,
html body ytmusic-app ytmusic-mini-guide-entry-renderer a {
    display: flex !important; flex-direction: column !important; justify-content: center !important; align-items: center !important;
    width: 40px !important; height: 40px !important; min-width: 40px !important; min-height: 40px !important;
    max-width: 40px !important; max-height: 40px !important; padding: 0 !important; margin: 0 auto !important;
    border-radius: 10px !important; border: 1px solid transparent !important; box-sizing: border-box !important;
    overflow: hidden !important; font-size: 0 !important; line-height: 0 !important; color: transparent !important;
    transition: background-color 0.2s ease, border-color 0.2s ease !important;
}
html body ytmusic-app ytmusic-mini-guide-entry-renderer:not([active]):hover tp-yt-paper-item,
html body ytmusic-app ytmusic-mini-guide-entry-renderer:not([active]):hover a {
    background-color: rgba(255, 255, 255, 0.06) !important; border-color: rgba(255, 255, 255, 0.12) !important;
}
html body ytmusic-app ytmusic-mini-guide-entry-renderer[active] tp-yt-paper-item,
html body ytmusic-app ytmusic-mini-guide-entry-renderer[active] a,
html body ytmusic-app ytmusic-mini-guide-entry-renderer a[aria-current="page"] {
    background-color: rgba(102, 163, 255, 0.16) !important; border-color: rgba(102, 163, 255, 0.35) !important;
}
html body ytmusic-app ytmusic-mini-guide-entry-renderer[active] yt-icon,
html body ytmusic-app ytmusic-mini-guide-entry-renderer a[aria-current="page"] yt-icon {
    fill: var(--lis-accent) !important; color: var(--lis-accent) !important;
}
html body ytmusic-app ytmusic-mini-guide-entry-renderer yt-icon {
    width: 22px !important; height: 22px !important; margin: 0 !important; padding: 0 !important; flex-shrink: 0 !important;
}

#lis-mini-playlists {
    display: flex !important; flex-direction: column !important; align-items: center !important; gap: 10px !important;
    width: 100% !important; flex: 1 1 auto !important; min-height: 0 !important;
    margin: 4px 0 0 0 !important; padding: 12px 0 !important;
    border-top: 1px solid rgba(255, 255, 255, 0.12) !important;
    overflow-y: auto !important; overflow-x: hidden !important; scrollbar-width: none !important; box-sizing: border-box !important;
}
#lis-mini-playlists::-webkit-scrollbar { display: none !important; width: 0 !important; }

.lis-mini-cover-btn {
    width: 40px !important; height: 40px !important; min-width: 40px !important; min-height: 40px !important;
    max-width: 40px !important; max-height: 40px !important; border-radius: 10px !important; overflow: hidden !important;
    background-color: var(--lis-item) !important; border: 1px solid var(--lis-border) !important;
    display: flex !important; align-items: center !important; justify-content: center !important;
    cursor: pointer !important; flex-shrink: 0 !important; padding: 0 !important; margin: 0 !important; box-sizing: border-box !important;
    transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease !important;
}
.lis-mini-cover-btn:hover {
    border-color: var(--lis-accent) !important; transform: scale(1.06) !important; box-shadow: 0 4px 14px rgba(102, 163, 255, 0.25) !important;
}
.lis-mini-cover-btn.active { border-color: var(--lis-accent) !important; box-shadow: 0 0 0 2px rgba(102, 163, 255, 0.3) !important; }
.lis-mini-cover-btn img { width: 100% !important; height: 100% !important; object-fit: cover !important; display: block !important; }
.lis-mini-cover-btn.lis-liked-fallback { background: linear-gradient(135deg, #4b3fe0 0%, #c850c0 100%) !important; }
.lis-mini-cover-btn.lis-episodes-fallback { background: linear-gradient(135deg, #0f3460 0%, #1d6fa5 100%) !important; }
.lis-mini-cover-btn svg { width: 18px !important; height: 18px !important; fill: var(--lis-accent) !important; opacity: 0.85 !important; }
.lis-mini-cover-btn.lis-liked-fallback svg, .lis-mini-cover-btn.lis-episodes-fallback svg { fill: #fff !important; opacity: 1 !important; }

/* LOGO, DROPDOWN, MENÜLER & MODAL */
ytmusic-logo { display: flex !important; align-items: center !important; }
ytmusic-logo svg path[fill="#FF0000"], ytmusic-logo svg path[fill="#ff0000"], ytmusic-logo svg path[fill="red"], ytmusic-logo svg g path[fill="#FF0000"] { fill: transparent !important; }

ytmusic-dropdown-renderer, .dropdown.ytmusic-dropdown-renderer {
    display: flex !important; background-color: var(--lis-item) !important; border: 1px solid var(--lis-border) !important;
    border-radius: 12px !important; padding: 4px 12px !important; height: 44px !important; align-items: center !important;
    width: fit-content !important; margin-left: auto !important; box-sizing: border-box !important;
}
ytmusic-dropdown-renderer #label, ytmusic-dropdown-renderer span, ytmusic-dropdown-renderer yt-formatted-string {
    color: var(--lis-accent) !important; font-family: 'Inter', sans-serif !important; font-weight: 600 !important; font-size: 13px !important;
}
ytmusic-dropdown-renderer iron-icon { fill: var(--lis-accent) !important; }

tp-yt-iron-dropdown, ytmusic-menu-popup-renderer, tp-yt-paper-listbox, .is-dropdown-content, ytmusic-popup-container {
    background-color: var(--lis-surface) !important; border: 1px solid var(--lis-border) !important;
    border-radius: 16px !important; box-shadow: 0 20px 50px rgba(0, 0, 0, 0.85) !important; overflow: hidden !important; z-index: 999999 !important;
}
ytmusic-menu-service-item-renderer, ytmusic-menu-navigation-item-renderer, tp-yt-iron-dropdown tp-yt-paper-item, ytmusic-popup-container tp-yt-paper-item {
    font-family: 'Inter', sans-serif !important; font-size: 13px !important; color: #fff !important;
    border-radius: 8px !important; margin: 2px 6px !important; transition: background-color 0.2s ease, color 0.2s ease !important;
}
ytmusic-menu-service-item-renderer:hover, ytmusic-menu-navigation-item-renderer:hover,
tp-yt-iron-dropdown tp-yt-paper-item:hover, ytmusic-popup-container tp-yt-paper-item:hover {
    background-color: rgba(102, 163, 255, 0.12) !important;
}
ytmusic-menu-service-item-renderer:hover *, ytmusic-menu-navigation-item-renderer:hover *,
tp-yt-iron-dropdown tp-yt-paper-item:hover *, ytmusic-popup-container tp-yt-paper-item:hover * {
    color: var(--lis-accent) !important; fill: var(--lis-accent) !important;
}
ytmusic-menu-service-item-renderer yt-icon, ytmusic-menu-navigation-item-renderer yt-icon { fill: #fff !important; }

tp-yt-iron-overlay-backdrop { background-color: rgba(0, 5, 15, 0.78) !important; backdrop-filter: blur(4px) !important; z-index: 99990 !important; }
tp-yt-paper-dialog {
    background-color: var(--lis-surface) !important; border: 1px solid var(--lis-border) !important;
    border-radius: 16px !important; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.92) !important; color: #fff !important; z-index: 99995 !important;
}
tp-yt-paper-dialog[aria-hidden="true"], tp-yt-paper-dialog[style*="display: none"] { display: none !important; }

tp-yt-paper-dialog:has(ytmusic-add-to-playlist-renderer):not([aria-hidden="true"]):not([style*="display: none"]) {
    display: flex !important; flex-direction: column !important; width: 440px !important; max-width: calc(100vw - 32px) !important;
    height: min(620px, calc(100vh - 140px)) !important; max-height: calc(100vh - 140px) !important;
    overflow: hidden !important; scrollbar-width: none !important; margin: 0 !important;
}
tp-yt-paper-dialog:has(ytmusic-add-to-playlist-renderer)::-webkit-scrollbar,
ytmusic-add-to-playlist-renderer::-webkit-scrollbar,
ytmusic-add-to-playlist-renderer tp-yt-paper-dialog-scrollable::-webkit-scrollbar { display: none !important; width: 0 !important; }

ytmusic-add-to-playlist-renderer, ytmusic-add-to-playlist-renderer tp-yt-paper-dialog-scrollable {
    background-color: var(--lis-surface) !important; color: #fff !important; width: 100% !important;
    flex: 1 1 auto !important; min-height: 0 !important; display: flex !important; flex-direction: column !important;
    overflow: hidden !important; scrollbar-width: none !important; padding: 0 !important; margin: 0 !important; position: relative !important;
}
ytmusic-add-to-playlist-renderer #header {
    background-color: var(--lis-surface) !important; border-bottom: 1px solid var(--lis-border) !important;
    padding: 16px 20px !important; width: 100% !important; box-sizing: border-box !important; flex: 0 0 auto !important;
}
ytmusic-add-to-playlist-renderer #header yt-formatted-string, ytmusic-add-to-playlist-renderer #header h2 {
    font-family: 'Inter', sans-serif !important; font-weight: 700 !important; font-size: 18px !important; color: #fff !important;
}
ytmusic-add-to-playlist-renderer #close-button, ytmusic-add-to-playlist-renderer #header yt-icon-button {
    background-color: var(--lis-item) !important; border: 1px solid var(--lis-border) !important; border-radius: 10px !important; color: #fff !important;
}
ytmusic-add-to-playlist-renderer #top-shelf {
    display: block !important; width: 100% !important; box-sizing: border-box !important;
    border-bottom: 1px solid var(--lis-border) !important; padding: 14px 20px 12px !important; flex: 0 0 auto !important;
}
ytmusic-add-to-playlist-renderer tp-yt-paper-dialog-scrollable > #title {
    display: block !important; width: 100% !important; box-sizing: border-box !important; padding: 14px 20px 8px !important; margin: 0 !important; flex: 0 0 auto !important;
}
ytmusic-add-to-playlist-renderer #title, ytmusic-add-to-playlist-renderer ytmusic-carousel-shelf-basic-header-renderer #title {
    font-family: 'Inter', sans-serif !important; font-size: 12px !important; font-weight: 700 !important;
    text-transform: uppercase !important; letter-spacing: 0.6px !important; color: var(--lis-accent) !important;
}
ytmusic-add-to-playlist-renderer ytmusic-two-row-item-renderer yt-img-shadow {
    border-radius: 10px !important; overflow: hidden !important; border: 1px solid var(--lis-border) !important;
}
ytmusic-add-to-playlist-renderer #playlists {
    display: block !important; width: 100% !important; box-sizing: border-box !important; flex: 1 1 auto !important; min-height: 0 !important;
    overflow-y: auto !important; overflow-x: hidden !important; scrollbar-width: thin !important;
    scrollbar-color: rgba(102, 163, 255, 0.35) transparent !important; padding: 4px 6px 76px !important;
}
ytmusic-add-to-playlist-renderer #playlists::-webkit-scrollbar { display: block !important; width: 4px !important; background: transparent !important; }
ytmusic-add-to-playlist-renderer #playlists::-webkit-scrollbar-thumb { background: rgba(102, 163, 255, 0.35) !important; border-radius: 10px !important; }

ytmusic-playlist-add-to-option-renderer {
    border-radius: 10px !important; margin: 2px 10px !important; padding: 6px 10px !important;
    border: 1px solid transparent !important; transition: background-color 0.2s ease, border-color 0.2s ease !important;
}
ytmusic-playlist-add-to-option-renderer:hover { background-color: rgba(102, 163, 255, 0.12) !important; border-color: rgba(102, 163, 255, 0.3) !important; }
ytmusic-playlist-add-to-option-renderer:hover #title { color: var(--lis-accent) !important; }
ytmusic-playlist-add-to-option-renderer yt-img-shadow { border-radius: 8px !important; overflow: hidden !important; }
ytmusic-playlist-add-to-option-renderer yt-icon { fill: var(--lis-accent) !important; }

ytmusic-add-to-playlist-renderer #actions { position: absolute !important; bottom: 16px !important; right: 20px !important; z-index: 20 !important; }
ytmusic-add-to-playlist-renderer #actions button,
ytmusic-add-to-playlist-renderer #actions .yt-spec-button-shape-next,
ytmusic-add-to-playlist-renderer tp-yt-paper-button {
    background-color: var(--lis-item) !important; border: 1px solid var(--lis-accent) !important; color: var(--lis-accent) !important;
    border-radius: 12px !important; font-family: 'Inter', sans-serif !important; font-weight: 600 !important;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.85) !important; transition: background-color 0.2s ease, transform 0.2s ease !important;
}
ytmusic-add-to-playlist-renderer #actions button:hover,
ytmusic-add-to-playlist-renderer #actions .yt-spec-button-shape-next:hover,
ytmusic-add-to-playlist-renderer tp-yt-paper-button:hover {
    background-color: rgba(102, 163, 255, 0.2) !important; transform: translateY(-1px) !important;
}
ytmusic-add-to-playlist-renderer #actions button yt-icon,
ytmusic-add-to-playlist-renderer #actions button svg,
ytmusic-add-to-playlist-renderer #actions .yt-spec-button-shape-next svg { fill: var(--lis-accent) !important; color: var(--lis-accent) !important; }

/* PLAYER PAGE, ARAMA & SÖZLER */
ytmusic-player-page tp-yt-paper-tabs {
    display: flex !important; visibility: visible !important; background-color: var(--lis-item) !important;
    border: 1px solid var(--lis-border) !important; border-radius: 12px !important; margin: 16px 24px 8px !important;
    padding: 4px !important; height: 48px !important; justify-content: space-evenly !important; align-items: center !important;
}
ytmusic-player-page tp-yt-paper-tab {
    border-radius: 8px !important; margin: 0 4px !important; font-family: 'Inter', sans-serif !important;
    font-weight: 600 !important; font-size: 13px !important; opacity: 0.6 !important; transition: all 0.3s ease !important; color: #fff !important;
}
ytmusic-player-page tp-yt-paper-tab.iron-selected { background-color: rgba(102, 163, 255, 0.15) !important; color: var(--lis-accent) !important; opacity: 1 !important; }
ytmusic-player-page tp-yt-paper-tabs #selectionBar, ytmusic-player-queue > #header,
ytmusic-player-page tp-yt-paper-tab:nth-of-type(3), ytmusic-av-toggle { display: none !important; }
ytmusic-player-page { z-index: 2000 !important; }

ytmusic-search-box {
    position: fixed !important; top: 12px !important; left: 50% !important; transform: translateX(-50%) !important;
    margin: 0 !important; background: var(--lis-item) !important; border: 1px solid var(--lis-border) !important;
    border-radius: 12px !important; width: 35vw !important; max-width: 500px !important; min-width: 300px !important; z-index: 1000 !important;
}

ytmusic-timed-lyrics-renderer, .lyrics.ytmusic-description-shelf-renderer {
    display: flex !important; flex-direction: column !important; align-items: center !important; text-align: center !important;
}
ytmusic-timed-lyrics-line-renderer {
    opacity: 0.25 !important; transform: scale(0.85) !important; transform-origin: center center !important;
    transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1) !important;
    justify-content: center !important; text-align: center !important; margin-bottom: 12px !important; font-weight: 500 !important;
}
ytmusic-timed-lyrics-line-renderer[active] {
    opacity: 1 !important; transform: scale(1.2) !important; font-weight: 800 !important; text-shadow: 0 0 15px rgba(255, 255, 255, 0.4) !important;
}
.lyrics.ytmusic-description-shelf-renderer yt-formatted-string { text-align: center !important; font-size: 16px !important; line-height: 1.6 !important; opacity: 0.7 !important; }

/* ALT OYNATICI (SOLA YAPIŞIK & SİMETRİK) */
ytmusic-player-bar {
    position: fixed !important; bottom: 0 !important; left: 0 !important; width: 100% !important; height: 72px !important;
    background: var(--lis-surface) !important; border-top: 1px solid var(--lis-border) !important;
    z-index: 3000 !important; display: block !important; padding: 0 !important; margin: 0 !important; overflow: visible !important;
}
ytmusic-player-bar .middle-controls, ytmusic-player-bar > div.middle-controls {
    position: fixed !important; left: 16px !important; right: auto !important; bottom: 0 !important; top: auto !important;
    margin: 0 !important; padding: 0 !important; transform: none !important; height: 72px !important;
    width: calc(50vw - 150px) !important; max-width: calc(50vw - 150px) !important;
    display: flex !important; flex-direction: row !important; justify-content: flex-start !important; align-items: center !important;
    text-align: left !important; z-index: 3001 !important; box-sizing: border-box !important;
}
ytmusic-player-bar .middle-controls .thumbnail-image-wrapper,
ytmusic-player-bar .middle-controls yt-img-shadow,
ytmusic-player-bar .middle-controls img.image { margin: 0 !important; flex-shrink: 0 !important; border-radius: 8px !important; }
ytmusic-player-bar .middle-controls .content-info-wrapper {
    margin-left: 14px !important; margin-right: 0 !important; padding: 0 !important;
    display: flex !important; flex-direction: column !important; justify-content: center !important; align-items: flex-start !important;
    text-align: left !important; min-width: 0 !important; flex: 1 1 auto !important;
}
ytmusic-player-bar .middle-controls yt-formatted-string.title,
ytmusic-player-bar .middle-controls .byline-wrapper,
ytmusic-player-bar .middle-controls .byline { width: 100% !important; text-align: left !important; justify-content: flex-start !important; }
ytmusic-player-bar yt-formatted-string.title { font-size: 14px !important; font-weight: 700 !important; margin-bottom: 2px !important; }
ytmusic-player-bar .byline { font-size: 12px !important; opacity: 0.7 !important; }

ytmusic-player-bar .left-controls, ytmusic-player-bar > div.left-controls {
    position: fixed !important; left: 50% !important; bottom: 0 !important; top: auto !important;
    height: 72px !important; width: 240px !important; margin-left: -120px !important; transform: none !important;
    display: flex !important; justify-content: center !important; align-items: center !important; gap: 12px !important; z-index: 3001 !important;
}
ytmusic-player-bar .middle-controls ytmusic-menu-renderer {
    position: fixed !important; right: 24px !important; margin: 0 !important; padding: 0 !important;
    transform: none !important; bottom: 0 !important; height: 72px !important; z-index: 3005 !important; display: flex !important; align-items: center !important;
}
ytmusic-player-bar .right-controls, ytmusic-player-bar > div.right-controls {
    position: fixed !important; right: 64px !important; bottom: 0 !important; top: auto !important;
    height: 72px !important; width: auto !important; display: flex !important; justify-content: flex-end !important;
    align-items: center !important; gap: 4px !important; z-index: 3001 !important;
}

ytmusic-player-bar::before {
    content: "" !important; display: block !important; visibility: visible !important; position: fixed !important;
    bottom: 71px !important; left: 50% !important; margin-left: -220px !important; transform: none !important;
    width: 440px !important; height: 30px !important; background: var(--lis-surface) !important;
    border-top: 1px solid var(--lis-border) !important; border-left: 1px solid var(--lis-border) !important;
    border-right: 1px solid var(--lis-border) !important; border-radius: 12px 12px 0 0 !important;
    z-index: 3002 !important; pointer-events: none !important;
}
ytmusic-player-bar #progress-bar, ytmusic-player-bar #progress-bar[hidden] {
    display: flex !important; visibility: visible !important; opacity: 1 !important; position: fixed !important;
    top: auto !important; bottom: 72px !important; left: 50% !important; margin-left: -204px !important; transform: none !important;
    width: 280px !important; height: 28px !important; z-index: 3003 !important; background: transparent !important;
    border: none !important; margin-bottom: 0 !important; padding: 0 !important; align-items: center !important; pointer-events: auto !important;
}
ytmusic-player-bar .time-info, ytmusic-player-bar #time-info, ytmusic-player-bar span.time-info,
ytmusic-player-bar yt-formatted-string.time-info, .time-info.ytmusic-player-bar {
    display: none !important;
}
#lis-custom-time {
    display: flex !important; visibility: visible !important; opacity: 1 !important; position: fixed !important;
    top: auto !important; bottom: 72px !important; left: 50% !important; margin-left: 92px !important;
    width: 112px !important; height: 28px !important; color: var(--lis-accent) !important; font-size: 11px !important;
    font-weight: 700 !important; font-family: 'Inter', sans-serif !important; font-variant-numeric: tabular-nums !important;
    z-index: 3010 !important; pointer-events: none !important; white-space: nowrap !important;
    justify-content: center !important; align-items: center !important;
}

ytmusic-player-bar #volume-slider { position: relative !important; transform: none !important; left: auto !important; bottom: auto !important; margin: 0 !important; }
ytmusic-player-bar tp-yt-paper-slider {
    --paper-slider-active-color: var(--lis-accent) !important; --paper-slider-knob-color: var(--lis-accent) !important;
    --paper-slider-knob-start-color: var(--lis-accent) !important; --paper-slider-knob-start-border-color: var(--lis-accent) !important;
    --paper-slider-container-color: rgba(255, 255, 255, 0.15) !important;
}
ytmusic-player-bar ytmusic-like-button-renderer, ytmusic-player-bar .shuffle, ytmusic-player-bar .repeat,
ytmusic-cast-button, ytmusic-player-bar .toggle-player-page-button { display: none !important; }
ytmusic-player-bar ytmusic-play-button-renderer { --ytmusic-play-button-icon-color: var(--lis-accent) !important; }

#main-panel.ytmusic-player-page yt-img-shadow { border-radius: 24px !important; box-shadow: 0 10px 40px rgba(0,0,0,0.5) !important; transition: transform 0.4s ease !important; }
#main-panel.ytmusic-player-page:hover yt-img-shadow { transform: scale(1.03) !important; }
ytmusic-two-row-item-renderer yt-img-shadow, ytmusic-responsive-list-item-renderer yt-img-shadow { transition: transform 0.3s ease !important; }
ytmusic-two-row-item-renderer:hover yt-img-shadow, ytmusic-responsive-list-item-renderer:hover yt-img-shadow { transform: scale(1.04) !important; }

ytmusic-player .song-media-controls, ytmusic-player .top-row-buttons, ytmusic-player-page .top-row-buttons,
ytmusic-player tp-yt-paper-icon-button.minimize-button, ytmusic-player tp-yt-paper-icon-button.fullscreen-button,
ytmusic-player .player-minimize-button, ytmusic-player .fullscreen-button, .ytp-chrome-top, .ytp-chrome-top-buttons,
ytmusic-player .ytp-chrome-top, ytmusic-player .ytp-chrome-top-buttons, ytmusic-player .ytp-fullscreen-button,
ytmusic-player .ytp-miniplayer-button, ytmusic-player .ytp-size-button, #player .ytp-chrome-top,
[aria-label="Tam ekran"], [aria-label="Küçültülmüş oynatıcı"], [aria-label="Miniplayer"], [aria-label="Full screen"],
[title="Tam ekran"], [title="Küçültülmüş oynatıcı"], .ytp-button[aria-label*="Tam ekran"],
.ytp-button[aria-label*="Mini"], .ytp-button[data-tooltip-target-id="ytp-fullscreen-button"] {
    display: none !important; visibility: hidden !important; opacity: 0 !important; pointer-events: none !important;
}
`;

const ORIGINAL_COLORS_CSS = `
:root, ytmusic-app, ytmusic-app-layout {
    --lis-accent: #ff0000;
    --lis-bg: #030303;
    --lis-surface: #0f0f0f;
    --lis-item: #212121;
    --lis-border: rgba(255, 255, 255, 0.1);
}

html, body, ytmusic-app, ytmusic-app-layout, #page-manager, ytmusic-browse-response, #side-panel, ytmusic-player-page {
    background-color: #030303 !important;
}

::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.22) !important; }
::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.42) !important; }
* { scrollbar-color: rgba(255, 255, 255, 0.22) transparent !important; }

#lis-floating-tooltip {
    background: rgba(24, 24, 24, 0.96) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.75) !important;
}

ytmusic-nav-bar,
ytmusic-guide-renderer,
#mini-guide,
#mini-guide-background,
ytmusic-player-bar,
ytmusic-player-bar::before {
    background: #0f0f0f !important;
    border-color: rgba(255, 255, 255, 0.1) !important;
}

ytmusic-guide-entry-renderer[active] tp-yt-paper-item,
html body ytmusic-app ytmusic-mini-guide-entry-renderer[active] tp-yt-paper-item,
html body ytmusic-app ytmusic-mini-guide-entry-renderer[active] a,
html body ytmusic-app ytmusic-mini-guide-entry-renderer a[aria-current="page"] {
    background-color: rgba(255, 255, 255, 0.12) !important;
    border-color: rgba(255, 255, 255, 0.18) !important;
}

ytmusic-guide-entry-renderer[active] yt-icon,
ytmusic-guide-entry-renderer[active] yt-formatted-string,
ytmusic-guide-entry-renderer[active] span,
html body ytmusic-app ytmusic-mini-guide-entry-renderer[active] yt-icon,
html body ytmusic-app ytmusic-mini-guide-entry-renderer a[aria-current="page"] yt-icon,
ytmusic-dropdown-renderer #label,
ytmusic-dropdown-renderer span,
ytmusic-dropdown-renderer yt-formatted-string,
ytmusic-dropdown-renderer iron-icon,
ytmusic-add-to-playlist-renderer #title,
ytmusic-add-to-playlist-renderer ytmusic-carousel-shelf-basic-header-renderer #title,
ytmusic-playlist-add-to-option-renderer:hover #title,
ytmusic-playlist-add-to-option-renderer yt-icon,
ytmusic-player-page tp-yt-paper-tab.iron-selected,
#lis-custom-time {
    color: #ffffff !important;
    fill: #ffffff !important;
}

.lis-guide-cover svg,
.lis-mini-cover-btn svg {
    fill: #ffffff !important;
}

ytmusic-guide-entry-renderer:hover .lis-guide-cover,
ytmusic-guide-entry-renderer[active] .lis-guide-cover,
.lis-mini-cover-btn:hover,
.lis-mini-cover-btn.active {
    border-color: rgba(255, 255, 255, 0.45) !important;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45) !important;
}

ytmusic-logo svg path[fill="#FF0000"],
ytmusic-logo svg path[fill="#ff0000"],
ytmusic-logo svg path[fill="red"],
ytmusic-logo svg g path[fill="#FF0000"] {
    fill: #ff0000 !important;
}

ytmusic-dropdown-renderer,
.dropdown.ytmusic-dropdown-renderer,
ytmusic-search-box,
ytmusic-player-page tp-yt-paper-tabs {
    background-color: #212121 !important;
    border-color: rgba(255, 255, 255, 0.12) !important;
}

tp-yt-iron-dropdown,
ytmusic-menu-popup-renderer,
tp-yt-paper-listbox,
.is-dropdown-content,
ytmusic-popup-container,
tp-yt-paper-dialog,
ytmusic-add-to-playlist-renderer,
ytmusic-add-to-playlist-renderer tp-yt-paper-dialog-scrollable,
ytmusic-add-to-playlist-renderer #header {
    background-color: #181818 !important;
    border-color: rgba(255, 255, 255, 0.12) !important;
}

ytmusic-menu-service-item-renderer:hover,
ytmusic-menu-navigation-item-renderer:hover,
tp-yt-iron-dropdown tp-yt-paper-item:hover,
ytmusic-popup-container tp-yt-paper-item:hover,
ytmusic-playlist-add-to-option-renderer:hover {
    background-color: rgba(255, 255, 255, 0.08) !important;
    border-color: rgba(255, 255, 255, 0.16) !important;
}

ytmusic-menu-service-item-renderer:hover *,
ytmusic-menu-navigation-item-renderer:hover *,
tp-yt-iron-dropdown tp-yt-paper-item:hover *,
ytmusic-popup-container tp-yt-paper-item:hover * {
    color: #ffffff !important;
    fill: #ffffff !important;
}

ytmusic-add-to-playlist-renderer #actions button,
ytmusic-add-to-playlist-renderer #actions .yt-spec-button-shape-next,
ytmusic-add-to-playlist-renderer tp-yt-paper-button {
    background-color: #212121 !important;
    border-color: rgba(255, 255, 255, 0.25) !important;
    color: #ffffff !important;
}

ytmusic-player-bar tp-yt-paper-slider {
    --paper-slider-active-color: #ff0000 !important;
    --paper-slider-knob-color: #ff0000 !important;
    --paper-slider-knob-start-color: #ff0000 !important;
    --paper-slider-knob-start-border-color: #ff0000 !important;
}

ytmusic-player-bar ytmusic-play-button-renderer {
    --ytmusic-play-button-icon-color: #ffffff !important;
}
`;

const DEFAULT_CUSTOM_ACCENT = '#7c2dff';

function normalizeHexColor(hex, fallback = DEFAULT_CUSTOM_ACCENT) {
    if (typeof hex !== 'string') return fallback;
    const trimmed = hex.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed.toLowerCase();
    if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
        const r = trimmed[1];
        const g = trimmed[2];
        const b = trimmed[3];
        return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
    }
    return fallback;
}

function hexToRgb(hex) {
    const clean = normalizeHexColor(hex);
    const num = parseInt(clean.slice(1), 16);
    return {
        r: (num >> 16) & 255,
        g: (num >> 8) & 255,
        b: num & 255
    };
}

function rgbToHex(r, g, b) {
    const toHex = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function getLegibleAccent(r, g, b) {
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    if (lum >= 0.48) return rgbToHex(r, g, b);
    const boost = Math.min(1, (0.55 - lum) * 1.45);
    return rgbToHex(
        r + (255 - r) * boost,
        g + (255 - g) * boost,
        b + (255 - b) * boost
    );
}

function buildCustomColorsCss(hex) {
    const clean = normalizeHexColor(hex, DEFAULT_CUSTOM_ACCENT);
    const { r, g, b } = hexToRgb(clean);
    const accentText = getLegibleAccent(r, g, b);
    const bgHex = rgbToHex(r * 0.04, g * 0.04, b * 0.055);
    const surfaceHex = rgbToHex(r * 0.085, g * 0.085, b * 0.115);
    const itemHex = rgbToHex(r * 0.14, g * 0.14, b * 0.185);
    const borderRgba = `rgba(${r}, ${g}, ${b}, 0.24)`;

    return `
:root, ytmusic-app, ytmusic-app-layout {
    --lis-accent: ${clean};
    --lis-bg: ${bgHex};
    --lis-surface: ${surfaceHex};
    --lis-item: ${itemHex};
    --lis-border: ${borderRgba};
}

html, body, ytmusic-app, ytmusic-app-layout, #page-manager, ytmusic-browse-response, #side-panel, ytmusic-player-page {
    background-color: ${bgHex} !important;
}

::-webkit-scrollbar-thumb { background: rgba(${r}, ${g}, ${b}, 0.34) !important; }
::-webkit-scrollbar-thumb:hover { background: ${clean} !important; }
* { scrollbar-color: rgba(${r}, ${g}, ${b}, 0.34) transparent !important; }

#lis-floating-tooltip {
    background: rgba(${Math.round(r * 0.09)}, ${Math.round(g * 0.09)}, ${Math.round(b * 0.12)}, 0.95) !important;
    border: 1px solid rgba(${r}, ${g}, ${b}, 0.42) !important;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.85) !important;
}

ytmusic-nav-bar,
ytmusic-guide-renderer,
#mini-guide,
#mini-guide-background,
ytmusic-player-bar,
ytmusic-player-bar::before {
    background: ${surfaceHex} !important;
    border-color: ${borderRgba} !important;
}

ytmusic-guide-entry-renderer[active] tp-yt-paper-item,
html body ytmusic-app ytmusic-mini-guide-entry-renderer[active] tp-yt-paper-item,
html body ytmusic-app ytmusic-mini-guide-entry-renderer[active] a,
html body ytmusic-app ytmusic-mini-guide-entry-renderer a[aria-current="page"] {
    background-color: rgba(${r}, ${g}, ${b}, 0.18) !important;
    border-color: rgba(${r}, ${g}, ${b}, 0.42) !important;
}

ytmusic-guide-entry-renderer[active] yt-icon,
ytmusic-guide-entry-renderer[active] yt-formatted-string,
ytmusic-guide-entry-renderer[active] span,
html body ytmusic-app ytmusic-mini-guide-entry-renderer[active] yt-icon,
html body ytmusic-app ytmusic-mini-guide-entry-renderer a[aria-current="page"] yt-icon,
ytmusic-dropdown-renderer #label,
ytmusic-dropdown-renderer span,
ytmusic-dropdown-renderer yt-formatted-string,
ytmusic-dropdown-renderer iron-icon,
ytmusic-add-to-playlist-renderer #title,
ytmusic-add-to-playlist-renderer ytmusic-carousel-shelf-basic-header-renderer #title,
ytmusic-playlist-add-to-option-renderer:hover #title,
ytmusic-playlist-add-to-option-renderer yt-icon,
ytmusic-player-page tp-yt-paper-tab.iron-selected,
#lis-custom-time {
    color: ${accentText} !important;
    fill: ${accentText} !important;
}

.lis-guide-cover,
.lis-mini-cover-btn {
    background-color: ${itemHex} !important;
    border-color: ${borderRgba} !important;
}

.lis-guide-cover svg,
.lis-mini-cover-btn svg {
    fill: ${accentText} !important;
}

ytmusic-guide-entry-renderer:hover .lis-guide-cover,
ytmusic-guide-entry-renderer[active] .lis-guide-cover,
.lis-mini-cover-btn:hover,
.lis-mini-cover-btn.active {
    border-color: ${clean} !important;
    box-shadow: 0 4px 14px rgba(${r}, ${g}, ${b}, 0.32) !important;
}

#lis-mini-playlists {
    border-top-color: ${borderRgba} !important;
}

ytmusic-logo svg path[fill="#FF0000"],
ytmusic-logo svg path[fill="#ff0000"],
ytmusic-logo svg path[fill="red"],
ytmusic-logo svg g path[fill="#FF0000"] {
    fill: transparent !important;
}

ytmusic-dropdown-renderer,
.dropdown.ytmusic-dropdown-renderer,
ytmusic-search-box,
ytmusic-player-page tp-yt-paper-tabs {
    background-color: ${itemHex} !important;
    border-color: ${borderRgba} !important;
}

tp-yt-iron-dropdown,
ytmusic-menu-popup-renderer,
tp-yt-paper-listbox,
.is-dropdown-content,
ytmusic-popup-container,
tp-yt-paper-dialog,
ytmusic-add-to-playlist-renderer,
ytmusic-add-to-playlist-renderer tp-yt-paper-dialog-scrollable,
ytmusic-add-to-playlist-renderer #header {
    background-color: ${surfaceHex} !important;
    border-color: ${borderRgba} !important;
}

ytmusic-menu-service-item-renderer:hover,
ytmusic-menu-navigation-item-renderer:hover,
tp-yt-iron-dropdown tp-yt-paper-item:hover,
ytmusic-popup-container tp-yt-paper-item:hover,
ytmusic-playlist-add-to-option-renderer:hover {
    background-color: rgba(${r}, ${g}, ${b}, 0.16) !important;
    border-color: rgba(${r}, ${g}, ${b}, 0.36) !important;
}

ytmusic-menu-service-item-renderer:hover *,
ytmusic-menu-navigation-item-renderer:hover *,
tp-yt-iron-dropdown tp-yt-paper-item:hover *,
ytmusic-popup-container tp-yt-paper-item:hover * {
    color: ${accentText} !important;
    fill: ${accentText} !important;
}

ytmusic-player-page tp-yt-paper-tab.iron-selected {
    background-color: rgba(${r}, ${g}, ${b}, 0.18) !important;
}

ytmusic-add-to-playlist-renderer #playlists::-webkit-scrollbar-thumb {
    background: rgba(${r}, ${g}, ${b}, 0.42) !important;
}

ytmusic-add-to-playlist-renderer #actions button,
ytmusic-add-to-playlist-renderer #actions .yt-spec-button-shape-next,
ytmusic-add-to-playlist-renderer tp-yt-paper-button {
    background-color: ${itemHex} !important;
    border-color: ${clean} !important;
    color: ${accentText} !important;
}

ytmusic-add-to-playlist-renderer #actions button:hover,
ytmusic-add-to-playlist-renderer #actions .yt-spec-button-shape-next:hover,
ytmusic-add-to-playlist-renderer tp-yt-paper-button:hover {
    background-color: rgba(${r}, ${g}, ${b}, 0.24) !important;
}

ytmusic-add-to-playlist-renderer #actions button yt-icon,
ytmusic-add-to-playlist-renderer #actions button svg,
ytmusic-add-to-playlist-renderer #actions .yt-spec-button-shape-next svg {
    fill: ${accentText} !important;
    color: ${accentText} !important;
}

ytmusic-player-bar tp-yt-paper-slider {
    --paper-slider-active-color: ${clean} !important;
    --paper-slider-knob-color: ${clean} !important;
    --paper-slider-knob-start-color: ${clean} !important;
    --paper-slider-knob-start-border-color: ${clean} !important;
}

ytmusic-player-bar ytmusic-play-button-renderer {
    --ytmusic-play-button-icon-color: ${accentText} !important;
}
`;
}

const EXPLORE_HIDDEN_CSS = `
ytmusic-guide-entry-renderer:has(a[href*="explore"]),
a.ytmusic-guide-entry-renderer[href*="explore"],
ytmusic-guide-section-renderer:nth-child(1) ytmusic-guide-entry-renderer:nth-child(2) {
    display: none !important;
}
`;

const LIBRARY_HIDDEN_CSS = `
ytmusic-guide-renderer ytmusic-guide-section-renderer:nth-of-type(2),
#lis-mini-playlists,
ytmusic-browse-response:has(ytmusic-grid-renderer) ytmusic-shelf-renderer:nth-of-type(n+2),
ytmusic-browse-response:has([page-type*="LIBRARY"]) ytmusic-grid-renderer,
ytmusic-browse-response:has([page-type*="LIBRARY"]) ytmusic-shelf-renderer {
    display: none !important;
}
`;

const LIBRARY_CHIPS_HIDDEN_CSS = `
ytmusic-browse-response ytmusic-chip-cloud-renderer,
ytmusic-browse-response #header ytmusic-chip-cloud-renderer,
ytmusic-browse-response .chip-cloud {
    display: none !important;
}

ytmusic-browse-response:has(ytmusic-tabs) ytmusic-header-renderer #end-items,
ytmusic-browse-response:has(ytmusic-tabs) #header #end-items,
ytmusic-browse-response:has(ytmusic-tabs) .header-end-items,
ytmusic-browse-response:has(ytmusic-tabs) ytmusic-sort-filter-button-renderer {
    position: relative !important;
    top: auto !important;
    right: auto !important;
    margin-top: -60px !important;
    margin-right: 0 !important;
    margin-bottom: 12px !important;
    margin-left: auto !important;
    z-index: 25 !important;
}

ytmusic-browse-response:has(ytmusic-tabs) #contents.ytmusic-section-list-renderer {
    padding-top: 4px !important;
    margin-top: 0 !important;
}
`;

/* SİNEMATİK KİLİTLİ SÖZ / MİNİ OYNATICI MODU */
const FOCUS_PLAYER_CSS = `
ytmusic-guide-renderer,
#mini-guide,
#mini-guide-background,
ytmusic-nav-bar #guide-button,
ytmusic-nav-bar tp-yt-paper-icon-button#guide-button,
#browse-page,
ytmusic-browse-response,
ytmusic-search-page {
    display: none !important;
    visibility: hidden !important;
    pointer-events: none !important;
}

ytmusic-logo,
ytmusic-logo a {
    pointer-events: none !important;
    cursor: default !important;
}

ytmusic-nav-bar {
    background: linear-gradient(180deg, rgba(0, 0, 0, 0.72) 0%, transparent 100%) !important;
    border-bottom-color: transparent !important;
}

ytmusic-search-box {
    opacity: 0.38 !important;
    transition: opacity 0.25s ease, transform 0.25s ease, border-color 0.25s ease !important;
}

ytmusic-search-box:hover,
ytmusic-search-box:focus-within,
ytmusic-search-box[opened] {
    opacity: 1 !important;
}

ytmusic-player-page#player-page,
ytmusic-player-page {
    position: fixed !important;
    top: 64px !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 72px !important;
    width: 100vw !important;
    height: calc(100vh - 136px) !important;
    max-height: calc(100vh - 136px) !important;
    margin: 0 !important;
    padding: 12px 44px 20px !important;
    transform: translateY(0) !important;
    visibility: visible !important;
    opacity: 1 !important;
    pointer-events: auto !important;
    z-index: 2500 !important;
    background:
        radial-gradient(circle at 28% 48%, rgba(255, 255, 255, 0.045) 0%, transparent 52%),
        radial-gradient(ellipse at 50% 50%, var(--lis-surface) 0%, var(--lis-bg) 78%) !important;
    box-sizing: border-box !important;
    overflow: hidden !important;
}

ytmusic-player-page #main-panel.ytmusic-player-page {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    padding: 0 24px !important;
}

ytmusic-player-page #main-panel.ytmusic-player-page yt-img-shadow,
ytmusic-player-page ytmusic-player#player {
    border-radius: 26px !important;
    overflow: hidden !important;
    box-shadow:
        0 28px 80px rgba(0, 0, 0, 0.88),
        0 0 0 1px var(--lis-border) !important;
    transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s ease !important;
}

ytmusic-player-page #main-panel.ytmusic-player-page:hover yt-img-shadow {
    transform: scale(1.025) !important;
}

ytmusic-player-page #side-panel.ytmusic-player-page {
    background: transparent !important;
    display: flex !important;
    flex-direction: column !important;
    height: 100% !important;
    max-height: 100% !important;
}

ytmusic-player-page tp-yt-paper-tabs {
    max-width: 340px !important;
    margin: 6px auto 12px !important;
    height: 40px !important;
    background: rgba(255, 255, 255, 0.04) !important;
    backdrop-filter: blur(12px) !important;
}

ytmusic-player-page ytmusic-tab-renderer,
ytmusic-player-page #tab-renderer {
    -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 7%, #000 92%, transparent 100%) !important;
    mask-image: linear-gradient(to bottom, transparent 0%, #000 7%, #000 92%, transparent 100%) !important;
}

ytmusic-timed-lyrics-line-renderer {
    font-size: 18px !important;
    line-height: 1.55 !important;
    margin-bottom: 16px !important;
}

ytmusic-timed-lyrics-line-renderer[active] {
    transform: scale(1.24) !important;
    text-shadow: 0 0 22px rgba(255, 255, 255, 0.48) !important;
}

.lyrics.ytmusic-description-shelf-renderer yt-formatted-string {
    font-size: 18px !important;
    line-height: 1.78 !important;
    opacity: 0.84 !important;
}

ytmusic-player-bar {
    background: linear-gradient(180deg, rgba(10, 12, 18, 0.86) 0%, var(--lis-surface) 100%) !important;
    backdrop-filter: blur(18px) !important;
    -webkit-backdrop-filter: blur(18px) !important;
}
`;

function getMiniEntryShadowCss(mode, customHex) {
    let activeBg = 'rgba(255, 255, 255, 0.12)';
    let activeBorder = 'rgba(255, 255, 255, 0.18)';
    let activeIcon = '#ffffff';

    if (mode === 'is_theme') {
        activeBg = 'rgba(102, 163, 255, 0.16)';
        activeBorder = 'rgba(102, 163, 255, 0.35)';
        activeIcon = '#66a3ff';
    } else if (mode === 'custom') {
        const clean = normalizeHexColor(customHex, DEFAULT_CUSTOM_ACCENT);
        const { r, g, b } = hexToRgb(clean);
        activeBg = `rgba(${r}, ${g}, ${b}, 0.18)`;
        activeBorder = `rgba(${r}, ${g}, ${b}, 0.42)`;
        activeIcon = getLegibleAccent(r, g, b);
    }

    return `
    .title, #title, .label, #label, yt-formatted-string, yt-attributed-string, span {
        display: none !important; opacity: 0 !important; visibility: hidden !important;
        width: 0 !important; height: 0 !important; font-size: 0 !important; position: absolute !important; pointer-events: none !important;
    }
    :host {
        width: 100% !important; height: 44px !important; min-height: 44px !important; max-height: 44px !important;
        display: flex !important; align-items: center !important; justify-content: center !important;
        margin: 0 0 8px 0 !important; overflow: hidden !important; font-size: 0 !important; line-height: 0 !important; color: transparent !important;
    }
    tp-yt-paper-item, a {
        display: flex !important; flex-direction: column !important; align-items: center !important; justify-content: center !important;
        width: 40px !important; height: 40px !important; min-width: 40px !important; min-height: 40px !important;
        max-width: 40px !important; max-height: 40px !important; padding: 0 !important; margin: 0 auto !important;
        border-radius: 10px !important; border: 1px solid transparent !important; box-sizing: border-box !important;
        overflow: hidden !important; font-size: 0 !important; line-height: 0 !important; color: transparent !important;
        transition: background-color 0.2s ease, border-color 0.2s ease !important;
    }
    tp-yt-paper-item:hover, a:hover { background-color: rgba(255, 255, 255, 0.06) !important; border-color: rgba(255, 255, 255, 0.12) !important; }
    :host([active]) tp-yt-paper-item, :host([active]) a, a[aria-current="page"] {
        background-color: ${activeBg} !important; border-color: ${activeBorder} !important;
    }
    :host([active]) yt-icon, a[aria-current="page"] yt-icon { fill: ${activeIcon} !important; color: ${activeIcon} !important; }
    yt-icon { width: 22px !important; height: 22px !important; margin: 0 !important; padding: 0 !important; flex-shrink: 0 !important; }
`;
}

function getMiniGuideShadowCss(mode, customHex) {
    let itemBg = '#212121';
    let borderCol = 'rgba(255, 255, 255, 0.12)';

    if (mode === 'is_theme') {
        itemBg = '#161c2d';
        borderCol = 'rgba(255, 255, 255, 0.15)';
    } else if (mode === 'custom') {
        const clean = normalizeHexColor(customHex, DEFAULT_CUSTOM_ACCENT);
        const { r, g, b } = hexToRgb(clean);
        itemBg = rgbToHex(r * 0.14, g * 0.14, b * 0.185);
        borderCol = `rgba(${r}, ${g}, ${b}, 0.24)`;
    }

    return `
    :host {
        position: relative !important; inset: 0 !important; display: flex !important; flex-direction: column !important;
        width: 100% !important; height: 100% !important; min-height: 100% !important; max-height: 100% !important;
        margin: 0 !important; padding: 0 !important; box-sizing: border-box !important; overflow: hidden !important;
    }
    #items {
        display: flex !important; flex-direction: column !important; align-items: center !important;
        width: 100% !important; height: 100% !important; min-height: 100% !important; max-height: 100% !important;
        margin: 0 !important; padding: 12px 0 0 0 !important; box-sizing: border-box !important; overflow: hidden !important;
    }
    #lis-mini-playlists {
        display: flex !important; flex-direction: column !important; align-items: center !important; gap: 10px !important;
        width: 100% !important; flex: 1 1 auto !important; min-height: 0 !important; margin: 4px 0 0 0 !important; padding: 12px 0 !important;
        border-top: 1px solid ${borderCol} !important; overflow-y: auto !important; overflow-x: hidden !important;
        scrollbar-width: none !important; box-sizing: border-box !important;
    }
    #lis-mini-playlists::-webkit-scrollbar { display: none !important; width: 0 !important; }
    .lis-mini-cover-btn {
        width: 40px !important; height: 40px !important; min-width: 40px !important; min-height: 40px !important;
        max-width: 40px !important; max-height: 40px !important; border-radius: 10px !important; overflow: hidden !important;
        background-color: ${itemBg} !important; border: 1px solid ${borderCol} !important;
        display: flex !important; align-items: center !important; justify-content: center !important;
        cursor: pointer !important; flex-shrink: 0 !important; padding: 0 !important; box-sizing: border-box !important;
    }
    .lis-mini-cover-btn img { width: 100% !important; height: 100% !important; max-width: 40px !important; max-height: 40px !important; object-fit: cover !important; display: block !important; }
`;
}

const LIKED_COVER_URL = 'https://www.gstatic.com/youtube/media/ytm/images/pbg/liked-music-@192.png';
const ICONS = {
    music: '<svg viewBox="0 0 24 24"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>',
    like: '<svg viewBox="0 0 24 24"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24"><path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/></svg>'
};

let observers = [];
let tickTimer = null;
let lastHeavyScanAt = 0;
let timeInterval = null;
let boundVideoEl = null;
let coverCache = {};
let cacheSaveTimer = null;
let syncRunning = false;
let syncDone = false;

let activeColorMode = 'original';
let activeCustomAccent = DEFAULT_CUSTOM_ACCENT;
let activeFocusPlayer = false;
let lastFocusOpenedTrack = '';
let focusLockListenersBound = false;

let tooltipEl = null;
let activeTarget = null;
let showTimer = null;
let tooltipEventsBound = false;

const normKey = (s) => (s || '').replace(/\s+/g, ' ').trim().toLowerCase();

function isContextValid() {
    try {
        return Boolean(typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id);
    } catch (_) {
        return false;
    }
}

function safeStorageGet(keys, cb) {
    if (!isContextValid()) return;
    try {
        chrome.storage.local.get(keys, (res) => {
            if (!isContextValid() || chrome.runtime?.lastError) return;
            cb(res || {});
        });
    } catch (_) {}
}

function safeStorageSet(obj) {
    if (!isContextValid()) return;
    try {
        chrome.storage.local.set(obj, () => {
            void chrome.runtime?.lastError;
        });
    } catch (_) {}
}

function cleanTitle(url) {
    if (!url || !url.startsWith('http')) return null;
    return url.includes('googleusercontent.com') || url.includes('ggpht.com')
        ? url.replace(/=w\d+-h\d+[^&"']*/g, '=w120-h120-l90-rj')
        : url;
}

function saveCache() {
    clearTimeout(cacheSaveTimer);
    cacheSaveTimer = setTimeout(() => {
        if (!isContextValid()) return;
        safeStorageSet({ lisPlaylistCovers: coverCache });
    }, 400);
}

function stripTitles(root = document) {
    root.querySelectorAll('[title]').forEach((el) => {
        if (el.closest('#lis-mini-playlists')) return;
        const t = el.getAttribute('title')?.trim();
        if (t) el.dataset.lisTitle = t;
        el.removeAttribute('title');
    });
}

function restoreTitles() {
    document.querySelectorAll('[data-lis-title]').forEach((el) => {
        el.setAttribute('title', el.dataset.lisTitle);
        delete el.dataset.lisTitle;
    });
}

/* TOOLTIP YÖNETİCİSİ */
function ensureTooltip() {
    if (!tooltipEl) {
        tooltipEl = document.createElement('div');
        tooltipEl.id = 'lis-floating-tooltip';
        tooltipEl.setAttribute('role', 'tooltip');
        (document.body || document.documentElement).appendChild(tooltipEl);
    }
    return tooltipEl;
}

function placeTooltip(el) {
    if (!tooltipEl || !el) return;
    const r = el.getBoundingClientRect();
    const tr = tooltipEl.getBoundingClientRect();
    const pad = 8;
    const left = Math.min(Math.max(r.right + 10, pad), window.innerWidth - tr.width - pad);
    const top = Math.min(Math.max(r.top + (r.height - tr.height) / 2, pad), window.innerHeight - tr.height - pad);
    tooltipEl.style.left = `${Math.round(left)}px`;
    tooltipEl.style.top = `${Math.round(top)}px`;
}

function hideTooltip() {
    clearTimeout(showTimer);
    showTimer = null;
    activeTarget = null;
    tooltipEl?.classList.remove('visible');
}

function onPointerOver(e) {
    if (!isContextValid() || !document.getElementById('is-theme-style')) return;
    const btn = (e.composedPath ? e.composedPath() : [e.target]).find(
        (n) => n?.nodeType === 1 && n.classList?.contains('lis-mini-cover-btn')
    );
    if (!btn) {
        if (activeTarget) hideTooltip();
        return;
    }
    if (btn === activeTarget) return;
    hideTooltip();
    activeTarget = btn;
    showTimer = setTimeout(() => {
        if (!isContextValid() || !activeTarget || !document.contains(activeTarget)) return;
        const text = activeTarget.dataset.lisTooltip;
        if (!text) return;
        const tip = ensureTooltip();
        tip.textContent = text;
        placeTooltip(activeTarget);
        tip.classList.add('visible');
    }, 150);
}

function onPointerOut(e) {
    if (!activeTarget) return;
    if (e.relatedTarget && (activeTarget === e.relatedTarget || activeTarget.contains(e.relatedTarget))) return;
    hideTooltip();
}

function bindTooltipEvents() {
    if (tooltipEventsBound) return;
    document.addEventListener('mouseover', onPointerOver, true);
    document.addEventListener('mouseout', onPointerOut, true);
    document.addEventListener('mousedown', hideTooltip, true);
    window.addEventListener('scroll', hideTooltip, true);
    window.addEventListener('blur', hideTooltip);
    tooltipEventsBound = true;
}

function unbindTooltipEvents() {
    hideTooltip();
    if (!tooltipEventsBound) return;
    document.removeEventListener('mouseover', onPointerOver, true);
    document.removeEventListener('mouseout', onPointerOut, true);
    document.removeEventListener('mousedown', hideTooltip, true);
    window.removeEventListener('scroll', hideTooltip, true);
    window.removeEventListener('blur', hideTooltip);
    tooltipEventsBound = false;
    tooltipEl?.remove();
    tooltipEl = null;
}

/* DAKİKA / SÜRE BİLGİSİ */
function formatSec(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const total = Math.floor(sec);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    return `${m}:${String(s).padStart(2, '0')}`;
}

function readNativeTimeText() {
    const candidates = document.querySelectorAll(
        'ytmusic-player-bar .time-info, ytmusic-player-bar #time-info, ytmusic-player-bar span.time-info, ytmusic-player-bar yt-formatted-string.time-info'
    );
    for (const el of candidates) {
        const raw = (el.textContent || '').replace(/\s+/g, ' ').trim();
        const match = raw.match(/(\d{1,2}:\d{2}(?::\d{2})?)\s*\/\s*(\d{1,2}:\d{2}(?::\d{2})?)/);
        if (match) {
            return `${match[1]} / ${match[2]}`;
        }
    }
    return null;
}

function readProgressBarTime() {
    const slider = document.querySelector('ytmusic-player-bar #progress-bar tp-yt-paper-slider, ytmusic-player-bar #progress-bar');
    if (!slider) return null;

    const val = Number(slider.getAttribute('aria-valuenow') ?? slider.getAttribute('value') ?? slider.value);
    const max = Number(slider.getAttribute('aria-valuemax') ?? slider.getAttribute('max') ?? slider.max);

    if (Number.isFinite(max) && max > 0 && Number.isFinite(val) && val >= 0) {
        return `${formatSec(Math.min(val, max))} / ${formatSec(max)}`;
    }

    const video = document.querySelector('#movie_player video, video');
    const vDur = video && Number.isFinite(video.duration) && video.duration > 0 ? video.duration : null;
    const vCur = video && Number.isFinite(video.currentTime) && video.currentTime >= 0 ? video.currentTime : null;

    if (vCur !== null && vDur !== null && vDur > 0 && vDur < 7200) {
        return `${formatSec(vCur)} / ${formatSec(vDur)}`;
    }

    return null;
}

function updateCustomTime() {
    if (!isContextValid() || !document.getElementById('is-theme-style')) {
        document.getElementById('lis-custom-time')?.remove();
        return;
    }
    const bar = document.querySelector('ytmusic-player-bar');
    if (!bar) return;

    let el = document.getElementById('lis-custom-time');
    if (!el) {
        el = document.createElement('div');
        el.id = 'lis-custom-time';
        (document.body || document.documentElement).appendChild(el);
    }

    const video = document.querySelector('#movie_player video, video');
    if (video && video !== boundVideoEl) {
        boundVideoEl = video;
        video.addEventListener('timeupdate', updateCustomTime, { passive: true });
        video.addEventListener('loadedmetadata', updateCustomTime, { passive: true });
        video.addEventListener('durationchange', updateCustomTime, { passive: true });
        video.addEventListener('emptied', updateCustomTime, { passive: true });
    }

    const nextText = readNativeTimeText() || readProgressBarTime() || '0:00 / 0:00';
    if (el.textContent !== nextText) {
        el.textContent = nextText;
    }
}

/* KAPAK SENKRONİZASYONU */
function getCookie(name) {
    const m = document.cookie.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : null;
}

function getYtCfg() {
    let apiKey = null, clientVersion = '1.20261101.01.00', authUser = '0';
    for (const s of document.scripts) {
        if (!s.textContent?.includes('INNERTUBE_API_KEY')) continue;
        apiKey = apiKey || s.textContent.match(/"INNERTUBE_API_KEY"\s*:\s*"([^"]+)"/)?.[1];
        clientVersion = s.textContent.match(/"clientVersion"\s*:\s*"([^"]+)"/)?.[1] || clientVersion;
        authUser = s.textContent.match(/"SESSION_INDEX"\s*:\s*"?(\d+)"?/)?.[1] || authUser;
        if (apiKey) break;
    }
    return { apiKey, clientVersion, authUser };
}

async function getAuthHeader() {
    const sapisid = getCookie('SAPISID') || getCookie('__Secure-3PAPISID');
    if (!sapisid || !window.crypto?.subtle) return null;
    const ts = Math.floor(Date.now() / 1000);
    const buf = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(`${ts} ${sapisid} https://music.youtube.com`));
    const hex = Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
    return `SAPISIDHASH ${ts}_${hex}`;
}

function parseBrowseJson(root) {
    let updated = false, continuation = null;
    if (!root || typeof root !== 'object') return { updated, continuation };
    const stack = [root];
    while (stack.length) {
        const cur = stack.pop();
        if (!cur || typeof cur !== 'object') continue;
        if (!continuation && cur.nextContinuationData?.continuation) continuation = cur.nextContinuationData.continuation;
        const r = cur.musicTwoRowItemRenderer || cur.gridPlaylistRenderer;
        if (r) {
            const key = normKey(r.title?.runs?.map((x) => x.text).join('') || r.title?.simpleText);
            const thumbs = r.thumbnailRenderer?.musicThumbnailRenderer?.thumbnail?.thumbnails || r.thumbnail?.thumbnails;
            const url = cleanTitle(thumbs?.[thumbs.length - 1]?.url || thumbs?.[0]?.url);
            if (url && key && coverCache[`t:${key}`] !== url) {
                coverCache[`t:${key}`] = url;
                updated = true;
            }
        }
        for (const v of Object.values(cur)) {
            if (v && typeof v === 'object') stack.push(v);
        }
    }
    return { updated, continuation };
}

async function syncLibraryCovers() {
    if (syncRunning || syncDone || !isContextValid()) return;
    syncRunning = true;
    try {
        const { apiKey, clientVersion, authUser } = getYtCfg();
        const auth = await getAuthHeader();
        if (!apiKey || !auth) return;

        let continuation = null, pages = 0, changed = false;
        const url = `https://music.youtube.com/youtubei/v1/browse?key=${encodeURIComponent(apiKey)}&prettyPrint=false`;
        const client = { clientName: 'WEB_REMIX', clientVersion, hl: document.documentElement.lang || 'tr', gl: 'TR' };

        do {
            const res = await fetch(url, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: auth,
                    'X-Origin': 'https://music.youtube.com',
                    'X-Goog-AuthUser': authUser
                },
                body: JSON.stringify(continuation ? { context: { client }, continuation } : { context: { client }, browseId: 'FEmusic_liked_playlists' })
            });
            if (!res.ok) break;
            const parsed = parseBrowseJson(await res.json());
            if (parsed.updated) changed = true;
            continuation = parsed.continuation;
            pages++;
        } while (continuation && pages < 8);

        if (changed && isContextValid()) {
            saveCache();
            renderSidebars();
        }
    } catch (_) {
    } finally {
        syncDone = true;
        syncRunning = false;
    }
}

function harvestVisibleCovers() {
    let changed = false;
    document.querySelectorAll('ytmusic-two-row-item-renderer, ytmusic-responsive-list-item-renderer, ytmusic-playlist-add-to-option-renderer').forEach((el) => {
        const src = el.querySelector('yt-img-shadow img')?.getAttribute('src');
        if (!src || src.startsWith('data:')) return;
        const url = cleanTitle(src);
        const key = normKey((el.querySelector('.title') || el.querySelector('#title'))?.textContent);
        if (url && key && coverCache[`t:${key}`] !== url) {
            coverCache[`t:${key}`] = url;
            changed = true;
        }
    });
    if (changed) saveCache();
}

function setCover(box, url, kind) {
    if (kind === 'liked') {
        if (box.dataset.k === 'liked') return;
        box.dataset.k = 'liked';
        box.classList.remove('lis-liked-fallback', 'lis-episodes-fallback');
        box.innerHTML = '';
        const img = document.createElement('img');
        img.src = LIKED_COVER_URL;
        img.alt = '';
        img.onerror = () => {
            box.classList.add('lis-liked-fallback');
            box.innerHTML = ICONS.like;
        };
        box.appendChild(img);
        return;
    }
    if (url) {
        if (box.dataset.u === url) return;
        box.dataset.u = url;
        box.dataset.k = 'img';
        box.classList.remove('lis-liked-fallback', 'lis-episodes-fallback');
        box.innerHTML = '';
        const img = document.createElement('img');
        img.src = url;
        img.alt = '';
        img.onerror = () => { box.innerHTML = kind === 'episodes' ? ICONS.bookmark : ICONS.music; };
        box.appendChild(img);
        return;
    }
    if (kind === 'episodes') {
        if (box.dataset.k === 'episodes') return;
        box.dataset.k = 'episodes';
        box.classList.remove('lis-liked-fallback');
        box.classList.add('lis-episodes-fallback');
        box.innerHTML = ICONS.bookmark;
        return;
    }
    if (!box.dataset.k) {
        box.dataset.k = 'ph';
        box.innerHTML = ICONS.music;
    }
}

function injectShadowStyle(host, id, css) {
    if (!host?.shadowRoot) return;
    let s = host.shadowRoot.getElementById(id);
    if (!s) {
        s = document.createElement('style');
        s.id = id;
        s.textContent = css;
        host.shadowRoot.appendChild(s);
    } else if (s.textContent !== css) {
        s.textContent = css;
    }
}

function getPrimaryMiniHost() {
    const miniWrap = document.querySelector('#mini-guide');
    const host = miniWrap?.querySelector('ytmusic-mini-guide-renderer') || miniWrap || document.querySelector('ytmusic-mini-guide-renderer');
    if (!host) return null;
    const root = host.shadowRoot || host;
    const itemsHost = root.querySelector('#items') || host.querySelector('#items') || root;
    return { host, root, itemsHost };
}

function renderMiniStrip(items) {
    const target = getPrimaryMiniHost();
    if (!target) return;
    const { host, root, itemsHost } = target;

    const miniGuideCss = getMiniGuideShadowCss(activeColorMode, activeCustomAccent);
    const miniEntryCss = getMiniEntryShadowCss(activeColorMode, activeCustomAccent);

    injectShadowStyle(host, 'lis-mini-guide-css', miniGuideCss);
    root.querySelectorAll('ytmusic-mini-guide-entry-renderer').forEach((e) => injectShadowStyle(e, 'lis-mini-entry-css', miniEntryCss));
    host.querySelectorAll('ytmusic-mini-guide-entry-renderer').forEach((e) => injectShadowStyle(e, 'lis-mini-entry-css', miniEntryCss));

    let strip = itemsHost.querySelector('#lis-mini-playlists');
    if (!strip) {
        strip = document.createElement('div');
        strip.id = 'lis-mini-playlists';
        itemsHost.appendChild(strip);
    }
    document.querySelectorAll('#lis-mini-playlists').forEach((s) => { if (s !== strip) s.remove(); });
    host.shadowRoot?.querySelectorAll('#lis-mini-playlists').forEach((s) => { if (s !== strip) s.remove(); });

    const unique = [];
    const seen = new Set();
    for (const it of items) {
        const k = normKey(it.title);
        if (!k || seen.has(k)) continue;
        seen.add(k);
        unique.push(it);
    }

    const sig = unique.map((p) => `${p.title}|${p.url || ''}|${p.kind || ''}|${p.active ? 1 : 0}`).join(';;');
    if (strip.dataset.sig === sig && strip.children.length === unique.length) return;
    strip.dataset.sig = sig;
    strip.innerHTML = '';

    for (const it of unique) {
        const btn = document.createElement('div');
        btn.className = 'lis-mini-cover-btn' + (it.active ? ' active' : '');
        btn.dataset.lisTooltip = it.title;
        btn.setAttribute('aria-label', it.title);
        btn.setAttribute('role', 'button');
        btn.setAttribute('tabindex', '0');
        setCover(btn, it.url, it.kind);
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            hideTooltip();
            (it.entry.querySelector('tp-yt-paper-item') || it.entry).click();
        });
        strip.appendChild(btn);
    }
}

function renderSidebars() {
    if (!document.getElementById('is-theme-style')) return;
    stripTitles(document.querySelector('ytmusic-guide-renderer') || document);
    harvestVisibleCovers();

    const entries = document.querySelectorAll('ytmusic-guide-renderer ytmusic-guide-section-renderer:nth-of-type(2) ytmusic-guide-entry-renderer');
    const items = [];
    let missing = false;

    entries.forEach((entry) => {
        const item = entry.querySelector('tp-yt-paper-item');
        const col = entry.querySelector('.title-column');
        if (!item || !col) return;

        let box = item.querySelector('.lis-guide-cover');
        if (!box) {
            box = document.createElement('div');
            box.className = 'lis-guide-cover';
            item.insertBefore(box, col);
        }

        const titleEl = entry.querySelector('.title');
        const title = (titleEl?.dataset.lisTitle || titleEl?.textContent || '').trim();
        const key = normKey(title);
        let kind = null, url = null;

        if (key === 'beğendiğim müzikler' || key === 'liked music') {
            kind = 'liked';
            setCover(box, null, 'liked');
        } else {
            const isEp = key === 'sonra dinlenecekler' || key === 'episodes for later';
            kind = isEp ? 'episodes' : null;
            url = (key && coverCache[`t:${key}`]) || null;
            setCover(box, url, kind);
            if (!url && key && !isEp) missing = true;
        }

        if (title) items.push({ title, url, kind, active: entry.hasAttribute('active'), entry });
    });

    renderMiniStrip(items);
    if (missing && !syncDone && !syncRunning) syncLibraryCovers();
}

/* SİNEMATİK KİLİTLİ OYNATICI KORUMASI */
function bindFocusLockListeners() {
    if (focusLockListenersBound) return;
    focusLockListenersBound = true;

    document.addEventListener(
        'keydown',
        (e) => {
            if (!activeFocusPlayer || !document.getElementById('is-theme-style')) return;
            if (e.key === 'Escape') {
                e.preventDefault();
                e.stopPropagation();
            }
        },
        true
    );

    document.addEventListener(
        'click',
        (e) => {
            if (!activeFocusPlayer || !document.getElementById('is-theme-style')) return;
            const path = e.composedPath ? e.composedPath() : [e.target];
            const blockedTarget = path.find((n) => {
                if (n?.nodeType !== 1) return false;
                if (n.tagName === 'YTMUSIC-LOGO' || n.id === 'guide-button') return true;
                if (n.classList?.contains('toggle-player-page-button')) return true;
                if (n.tagName === 'A') {
                    const href = n.getAttribute('href') || '';
                    if (href === '/' || href.startsWith('/explore') || href.startsWith('/library') || href.startsWith('/channel') || href.startsWith('/browse')) {
                        return true;
                    }
                }
                return false;
            });

            if (blockedTarget) {
                e.preventDefault();
                e.stopPropagation();
            }
        },
        true
    );
}

function syncFocusPlayerMode() {
    if (!activeFocusPlayer || !document.getElementById('is-theme-style')) return;

    bindFocusLockListeners();

    const app = document.querySelector('ytmusic-app');
    const playerPage = document.querySelector('ytmusic-player-page');
    const playerBar = document.querySelector('ytmusic-player-bar');
    const titleText = playerBar?.querySelector('.title')?.textContent?.trim() || '';

    const isOpen =
        app?.hasAttribute('player-page-open') ||
        app?.hasAttribute('player-page-open_') ||
        playerPage?.hasAttribute('player-page-open_');

    if (!isOpen) {
        if (titleText && lastFocusOpenedTrack !== titleText) {
            lastFocusOpenedTrack = titleText;
        }
        const toggleBtn = playerBar?.querySelector('.toggle-player-page-button, tp-yt-paper-icon-button.toggle-player-page-button');
        if (toggleBtn) {
            toggleBtn.click();
        } else {
            playerBar?.querySelector('.thumbnail-image-wrapper')?.click();
        }
    }

    const tabs = Array.from(document.querySelectorAll('ytmusic-player-page tp-yt-paper-tab'));
    if (tabs.length >= 2) {
        const lyricsTab = tabs.find((tab) => /söz|lyric/i.test(tab.textContent || '')) || tabs[1];
        if (
            lyricsTab &&
            !lyricsTab.hasAttribute('disabled') &&
            lyricsTab.getAttribute('aria-disabled') !== 'true' &&
            lyricsTab.getAttribute('aria-selected') !== 'true' &&
            lastFocusOpenedTrack !== `${titleText}:lyrics_done`
        ) {
            lastFocusOpenedTrack = `${titleText}:lyrics_done`;
            lyricsTab.click();
        }
    }
}

function lockModals() {
    document.querySelectorAll('ytmusic-add-to-playlist-renderer tp-yt-paper-dialog-scrollable').forEach((el) => {
        injectShadowStyle(
            el,
            'lis-modal-scroll-css',
            `#scrollable { overflow: hidden !important; display: flex !important; flex-direction: column !important; width: 100% !important; flex: 1 1 auto !important; min-height: 0 !important; height: 100% !important; max-height: 100% !important; padding: 0 !important; margin: 0 !important; }`
        );
    });
}

function runTick() {
    tickTimer = null;
    if (!isContextValid()) {
        stopObservers();
        return;
    }
    const head = document.head;
    if (head) {
        [
            'is-theme-style',
            'is-original-colors-style',
            'is-custom-colors-style',
            'is-explore-hidden-style',
            'is-library-hidden-style',
            'is-library-chips-hidden-style',
            'is-focus-player-style'
        ].forEach((id) => {
            const el = document.getElementById(id);
            if (el && el.nextElementSibling) head.appendChild(el);
        });
    }
    lockModals();
    updateCustomTime();
    syncFocusPlayerMode();

    const now = Date.now();
    if (now - lastHeavyScanAt >= 600) {
        lastHeavyScanAt = now;
        renderSidebars();
    }
}

function scheduleTick() {
    if (!isContextValid()) {
        stopObservers();
        return;
    }
    if (!tickTimer) {
        tickTimer = setTimeout(runTick, 180);
    }
}

function startObservers() {
    if (!isContextValid()) return;
    bindTooltipEvents();
    if (!timeInterval) {
        timeInterval = setInterval(() => {
            if (!isContextValid() || !document.getElementById('is-theme-style')) return;
            updateCustomTime();
            if (activeFocusPlayer) syncFocusPlayerMode();
        }, 500);
    }
    stripTitles(document);
    runTick();
    if (observers.length) return;

    const targets = [
        document.querySelector('ytmusic-guide-renderer'),
        document.querySelector('#mini-guide'),
        document.querySelector('ytmusic-popup-container'),
        document.body
    ].filter(Boolean);

    for (const target of targets) {
        const obs = new MutationObserver(scheduleTick);
        obs.observe(target, {
            childList: true,
            subtree: true,
            attributes: target !== document.body,
            attributeFilter: ['src', 'active', 'hidden']
        });
        observers.push(obs);
    }
}

function stopObservers() {
    observers.forEach((o) => o.disconnect());
    observers = [];
    if (tickTimer) { clearTimeout(tickTimer); tickTimer = null; }
    if (timeInterval) { clearInterval(timeInterval); timeInterval = null; }
    boundVideoEl = null;
    unbindTooltipEvents();
    restoreTitles();
    document.querySelectorAll('.lis-guide-cover, #lis-mini-playlists, #lis-custom-time').forEach((el) => el.remove());
}

function toggleStyle(id, enabled, css) {
    const existing = document.getElementById(id);
    if (enabled) {
        if (!existing) {
            const s = document.createElement('style');
            s.id = id;
            s.textContent = css;
            (document.head || document.documentElement).appendChild(s);
        } else if (existing.textContent !== css) {
            existing.textContent = css;
        }
    } else {
        existing?.remove();
    }
}

function applyAll(lisEnabled, exploreHidden, colorMode, libraryItemsHidden, libraryChipsHidden, customAccentColor, focusPlayerEnabled) {
    const active = lisEnabled !== false;
    const normalizedMode = ['original', 'is_theme', 'custom'].includes(colorMode) ? colorMode : 'original';
    const normalizedCustomHex = normalizeHexColor(customAccentColor, DEFAULT_CUSTOM_ACCENT);

    activeColorMode = normalizedMode;
    activeCustomAccent = normalizedCustomHex;
    activeFocusPlayer = Boolean(focusPlayerEnabled);
    if (!activeFocusPlayer) {
        lastFocusOpenedTrack = '';
    }

    const useOriginalColors = normalizedMode === 'original';
    const useCustomColors = normalizedMode === 'custom';

    toggleStyle('is-theme-style', active, THEME_CSS);
    toggleStyle('is-original-colors-style', active && useOriginalColors, ORIGINAL_COLORS_CSS);
    toggleStyle('is-custom-colors-style', active && useCustomColors, useCustomColors ? buildCustomColorsCss(normalizedCustomHex) : '');
    toggleStyle('is-explore-hidden-style', active && exploreHidden === true, EXPLORE_HIDDEN_CSS);
    toggleStyle('is-library-hidden-style', active && libraryItemsHidden === true, LIBRARY_HIDDEN_CSS);
    toggleStyle('is-library-chips-hidden-style', active && libraryChipsHidden === true, LIBRARY_CHIPS_HIDDEN_CSS);
    toggleStyle('is-focus-player-style', active && activeFocusPlayer, FOCUS_PLAYER_CSS);

    if (active) {
        startObservers();
        renderSidebars();
        updateCustomTime();
        syncFocusPlayerMode();
        setTimeout(() => {
            if (isContextValid()) {
                renderSidebars();
                updateCustomTime();
                syncFocusPlayerMode();
            }
        }, 200);
        setTimeout(() => {
            if (isContextValid()) {
                renderSidebars();
                updateCustomTime();
                syncFocusPlayerMode();
            }
        }, 750);
    } else {
        stopObservers();
    }
}

safeStorageGet(
    [
        'lisPlaylistCovers',
        'lisEnabled',
        'exploreHidden',
        'exploreEnabled',
        'colorMode',
        'customAccentColor',
        'libraryItemsHidden',
        'libraryChipsHidden',
        'focusPlayerEnabled'
    ],
    (res) => {
        if (res.lisPlaylistCovers && typeof res.lisPlaylistCovers === 'object') {
            coverCache = { ...res.lisPlaylistCovers, ...coverCache };
        }
        const expHidden =
            typeof res.exploreHidden === 'boolean'
                ? res.exploreHidden
                : res.exploreEnabled === false;

        applyAll(
            res.lisEnabled,
            expHidden,
            res.colorMode,
            res.libraryItemsHidden,
            res.libraryChipsHidden,
            res.customAccentColor,
            res.focusPlayerEnabled
        );
    }
);

if (isContextValid() && chrome.storage?.onChanged) {
    chrome.storage.onChanged.addListener((changes) => {
        if (!isContextValid()) {
            stopObservers();
            return;
        }
        safeStorageGet(
            [
                'lisEnabled',
                'exploreHidden',
                'exploreEnabled',
                'colorMode',
                'customAccentColor',
                'libraryItemsHidden',
                'libraryChipsHidden',
                'focusPlayerEnabled'
            ],
            (res) => {
                const lis = changes.lisEnabled ? changes.lisEnabled.newValue : res.lisEnabled;
                const currentExpHidden =
                    typeof res.exploreHidden === 'boolean'
                        ? res.exploreHidden
                        : res.exploreEnabled === false;
                const expHidden = changes.exploreHidden
                    ? Boolean(changes.exploreHidden.newValue)
                    : changes.exploreEnabled
                        ? changes.exploreEnabled.newValue === false
                        : currentExpHidden;
                const mode = changes.colorMode ? changes.colorMode.newValue : res.colorMode;
                const customColor = changes.customAccentColor ? changes.customAccentColor.newValue : res.customAccentColor;
                const libHidden = changes.libraryItemsHidden ? changes.libraryItemsHidden.newValue : res.libraryItemsHidden;
                const chipsHidden = changes.libraryChipsHidden ? changes.libraryChipsHidden.newValue : res.libraryChipsHidden;
                const focusEnabled = changes.focusPlayerEnabled ? changes.focusPlayerEnabled.newValue : res.focusPlayerEnabled;
                applyAll(lis, expHidden, mode, libHidden, chipsHidden, customColor, focusEnabled);
            }
        );
    });
}

/* TEK VE HIZLI DISCORD RPC OKUYUCU */
(function initUnifiedDiscordRpc() {
    if (!isContextValid()) return;

    const RPC_BRIDGE_URL = 'http://127.0.0.1:3033/presence';
    let rpcEnabledCache = false;
    let lastSentMetaKey = '';
    let lastSentStartTs = 0;
    let lastHeartbeatAt = 0;
    let lastTrackIdentity = '';
    let trackChangedAt = 0;
    let trackResetConfirmed = false;
    let inFlight = false;
    let pendingForce = false;
    let syncLoopId = null;
    let rpcBoundVideo = null;

    function parseTimeToSec(text) {
        if (!text) return null;
        const parts = String(text).trim().split(':').map((n) => Number(n.trim()));
        if (parts.some((n) => !Number.isFinite(n))) return null;
        if (parts.length === 2) return parts[0] * 60 + parts[1];
        if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
        return null;
    }

    function normalizeCoverUrl(rawUrl) {
        if (!rawUrl || typeof rawUrl !== 'string') return '';
        let url = rawUrl.trim();
        if (url.startsWith('//')) url = 'https:' + url;
        if (!/^https?:\/\//i.test(url)) return '';
        if (url.includes('googleusercontent.com') || url.includes('ggpht.com')) {
            url = url.replace(/=w\d+-h\d+[^&]*/i, '=w544-h544-l90-rj');
            url = url.replace(/=s\d+[^&]*/i, '=s544');
        } else if (url.includes('ytimg.com/vi/') && url.length > 200) {
            url = url.split('?')[0];
        }
        return url;
    }

    function extractVideoIdFromHref(href) {
        if (!href || typeof href !== 'string') return '';
        try {
            const parsed = new URL(href, 'https://music.youtube.com');
            const v = parsed.searchParams.get('v');
            if (v && /^[a-zA-Z0-9_-]{4,}$/.test(v)) return v;
            const shortMatch = parsed.pathname.match(/^\/([a-zA-Z0-9_-]{6,})$/);
            if (shortMatch && parsed.hostname.includes('youtu.be')) return shortMatch[1];
        } catch (_) {}
        const regexMatch = href.match(/[?&]v=([a-zA-Z0-9_-]{4,})/);
        return regexMatch ? regexMatch[1] : '';
    }

    function extractVideoId() {
        const fromPageUrl = extractVideoIdFromHref(window.location.href);
        if (fromPageUrl) return fromPageUrl;

        const barSelectors = [
            'ytmusic-player-bar a[href*="watch?v="]',
            '.ytmusic-player-bar a[href*="watch?v="]',
            'ytmusic-player-bar .middle-controls a[href*="watch?v="]',
            'ytmusic-player-bar .content-info-wrapper a[href*="watch?v="]'
        ];

        for (const selector of barSelectors) {
            const els = document.querySelectorAll(selector);
            for (const el of els) {
                const href = el.getAttribute('href') || el.href || '';
                const vid = extractVideoIdFromHref(href);
                if (vid) return vid;
            }
        }

        return '';
    }

    function extractCoverUrl(videoId) {
        const selectors = [
            'ytmusic-player-bar .thumbnail-image-wrapper img',
            'ytmusic-player-bar yt-img-shadow img',
            'ytmusic-player-bar #song-image img',
            'ytmusic-player-bar img.image',
            'ytmusic-player-page #song-image img'
        ];

        for (const sel of selectors) {
            const imgs = document.querySelectorAll(sel);
            for (const img of imgs) {
                const candidate = normalizeCoverUrl(img.currentSrc || img.getAttribute('src') || '');
                if (candidate) return candidate;
            }
        }

        const artworks = navigator.mediaSession?.metadata?.artwork;
        if (Array.isArray(artworks) && artworks.length > 0) {
            for (let i = artworks.length - 1; i >= 0; i--) {
                const candidate = normalizeCoverUrl(artworks[i]?.src || '');
                if (candidate) return candidate;
            }
        }

        if (videoId) {
            return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
        }

        return '';
    }

    function extractArtistsAndAlbum() {
        const byline = document.querySelector('ytmusic-player-bar .byline, ytmusic-player-bar .subtitle');
        const artists = [];
        let album = '';

        if (byline) {
            let passedSeparator = false;
            const afterParts = [];
            let currentAfter = '';

            for (const node of byline.childNodes) {
                const txt = (node.textContent || '').trim();
                if (!txt) continue;

                if (!passedSeparator) {
                    if (node.nodeType === Node.TEXT_NODE && txt.includes('•')) {
                        const beforeBullet = txt.split('•')[0].replace(/[,&]/g, ' ').trim();
                        if (beforeBullet && beforeBullet.length > 1) {
                            artists.push(beforeBullet);
                        }
                        passedSeparator = true;
                        const afterBullet = txt.split('•').slice(1).join('•').trim();
                        if (afterBullet) currentAfter += afterBullet;
                    } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName === 'A') {
                        artists.push(txt);
                    }
                } else {
                    if (node.nodeType === Node.TEXT_NODE && txt.includes('•')) {
                        const segs = txt.split('•');
                        currentAfter += segs[0];
                        if (currentAfter.trim()) afterParts.push(currentAfter.trim());
                        for (let i = 1; i < segs.length - 1; i++) {
                            if (segs[i].trim()) afterParts.push(segs[i].trim());
                        }
                        currentAfter = segs[segs.length - 1] || '';
                    } else {
                        currentAfter += (currentAfter ? ' ' : '') + txt;
                    }
                }
            }

            if (currentAfter.trim()) afterParts.push(currentAfter.trim());

            for (const part of afterParts) {
                if (/^\d{4}$/.test(part)) continue;
                if (/^\d{1,2}:\d{2}/.test(part)) continue;
                album = part;
                break;
            }

            if (artists.length === 0) {
                const rawSub = (byline.textContent || '').trim();
                const firstSegment = rawSub.split('•')[0]?.trim() || '';
                if (firstSegment) artists.push(firstSegment);
            }
        }

        if (artists.length === 0 && navigator.mediaSession?.metadata?.artist) {
            artists.push(navigator.mediaSession.metadata.artist.trim());
        }

        const uniqueArtists = [...new Set(artists.filter(Boolean))];
        return {
            artists: uniqueArtists,
            artist: uniqueArtists.length > 0 ? uniqueArtists.join(', ') : 'YouTube Music',
            album
        };
    }

    function getActiveMediaElement() {
        const primary = document.querySelector('#movie_player video, ytmusic-player video');
        if (primary) return primary;
        const all = Array.from(document.querySelectorAll('video, audio'));
        return all.find((el) => Boolean(el.currentSrc || el.src)) || all[0] || null;
    }

    function getTrackCurrentSeconds() {
        const timeNodes = document.querySelectorAll(
            'ytmusic-player-bar .time-info, ytmusic-player-bar #time-info, ytmusic-player-bar span.time-info, ytmusic-player-bar yt-formatted-string.time-info'
        );
        for (const el of timeNodes) {
            const raw = (el.textContent || '').replace(/\s+/g, ' ').trim();
            const match = raw.match(/(\d{1,2}:\d{2}(?::\d{2})?)\s*\/\s*(\d{1,2}:\d{2}(?::\d{2})?)/);
            if (match) {
                const cur = parseTimeToSec(match[1]);
                const dur = parseTimeToSec(match[2]);
                if (cur !== null && dur !== null && dur > 0 && cur <= dur + 2) {
                    return cur;
                }
            }
        }

        const slider = document.querySelector('ytmusic-player-bar #progress-bar tp-yt-paper-slider, ytmusic-player-bar #progress-bar');
        if (slider) {
            const val = Number(slider.getAttribute('aria-valuenow') ?? slider.getAttribute('value') ?? slider.value);
            const max = Number(slider.getAttribute('aria-valuemax') ?? slider.getAttribute('max') ?? slider.max);
            if (Number.isFinite(val) && val >= 0 && Number.isFinite(max) && max > 0 && val <= max + 2) {
                return Math.floor(val);
            }
        }

        const video = getActiveMediaElement();
        if (video && Number.isFinite(video.currentTime) && Number.isFinite(video.duration) && video.duration > 0 && video.duration < 7200) {
            return Math.floor(video.currentTime);
        }

        return null;
    }

    function detectIsPlaying(video, title) {
        if (!title) return false;

        if (video && typeof video.paused === 'boolean') {
            if (video.paused || video.ended) return false;
            if (!video.paused && !video.ended && video.readyState >= 2) return true;
        }

        const playBtn = document.querySelector('ytmusic-player-bar #play-pause-button, #play-pause-button');
        if (playBtn) {
            const innerBtn = playBtn.querySelector('button, tp-yt-paper-icon-button');
            const label = [
                playBtn.getAttribute('title'),
                playBtn.getAttribute('aria-label'),
                innerBtn?.getAttribute('title'),
                innerBtn?.getAttribute('aria-label')
            ]
                .filter(Boolean)
                .join(' ')
                .toLowerCase();

            if (label) {
                if (label.includes('oynat') || label.includes('play')) {
                    return false;
                }
                if (label.includes('duraklat') || label.includes('pause')) {
                    return true;
                }
            }
        }

        if (navigator.mediaSession?.playbackState === 'paused') {
            return false;
        }

        return navigator.mediaSession?.playbackState === 'playing';
    }

    function extractNowPlayingData() {
        const video = getActiveMediaElement();
        const titleEl = document.querySelector('ytmusic-player-bar .title, .ytmusic-player-bar .title');

        const title = (titleEl?.textContent || navigator.mediaSession?.metadata?.title || '').trim();
        const { artists, artist, album } = extractArtistsAndAlbum();
        const videoId = extractVideoId();
        const coverUrl = extractCoverUrl(videoId);

        const songUrl = videoId
            ? `https://music.youtube.com/watch?v=${videoId}`
            : (title ? `https://music.youtube.com/search?q=${encodeURIComponent([title, artist].join(' '))}` : '');

        const playing = detectIsPlaying(video, title);

        let currentSec = getTrackCurrentSeconds();
        const nowSec = Math.floor(Date.now() / 1000);
        const identity = `${videoId}|${title}|${artist}|${coverUrl}`;

        if (identity !== lastTrackIdentity) {
            lastTrackIdentity = identity;
            trackChangedAt = Date.now();
            trackResetConfirmed = false;
        }

        if (currentSec !== null) {
            if (currentSec <= 2) {
                trackResetConfirmed = true;
            } else if (!trackResetConfirmed && (Date.now() - trackChangedAt) < 2500) {
                currentSec = 0;
            }
        }

        const startTimestamp = playing && currentSec !== null ? nowSec - currentSec : null;

        return {
            playing,
            title,
            artist,
            artists,
            album,
            coverUrl,
            songUrl,
            startTimestamp
        };
    }

    function bindInteractiveEvents() {
        const video = getActiveMediaElement();
        if (video && video !== rpcBoundVideo) {
            rpcBoundVideo = video;

            const onSeekOrState = () => {
                trackResetConfirmed = true;
                setTimeout(() => pushPresence(true), 40);
            };
            const onTrackLoaded = () => {
                trackResetConfirmed = true;
                pushPresence(true);
            };

            video.addEventListener('seeked', onSeekOrState, { passive: true });
            video.addEventListener('playing', onSeekOrState, { passive: true });
            video.addEventListener('pause', onSeekOrState, { passive: true });
            video.addEventListener('ended', onSeekOrState, { passive: true });
            video.addEventListener('loadedmetadata', onTrackLoaded, { passive: true });
            video.addEventListener('emptied', () => {
                trackResetConfirmed = false;
            }, { passive: true });
        }

        const playBtn = document.querySelector('ytmusic-player-bar #play-pause-button, #play-pause-button');
        if (playBtn && !playBtn.dataset.rpcPlayBound) {
            playBtn.dataset.rpcPlayBound = '1';
            playBtn.addEventListener('click', () => {
                setTimeout(() => pushPresence(true), 60);
                setTimeout(() => pushPresence(true), 220);
            }, { passive: true });
        }

        const progressBar = document.querySelector('ytmusic-player-bar #progress-bar');
        if (progressBar && !progressBar.dataset.rpcProgressBound) {
            progressBar.dataset.rpcProgressBound = '1';
            const onBarScrub = () => {
                trackResetConfirmed = true;
                setTimeout(() => pushPresence(true), 60);
                setTimeout(() => pushPresence(true), 250);
            };
            progressBar.addEventListener('pointerup', onBarScrub, { passive: true });
            progressBar.addEventListener('mouseup', onBarScrub, { passive: true });
            progressBar.addEventListener('touchend', onBarScrub, { passive: true });
            progressBar.addEventListener('change', onBarScrub, { passive: true });
            progressBar.addEventListener('value-changed', onBarScrub, { passive: true });
        }
    }

    async function pushPresence(force = false) {
        if (!isContextValid()) {
            if (syncLoopId) {
                clearInterval(syncLoopId);
                syncLoopId = null;
            }
            return;
        }

        bindInteractiveEvents();

        if (inFlight) {
            if (force) pendingForce = true;
            return;
        }

        const data = rpcEnabledCache
            ? extractNowPlayingData()
            : { playing: false, title: '', artist: '', artists: [], album: '', coverUrl: '', songUrl: '', startTimestamp: null };

        const payload = {
            enabled: rpcEnabledCache,
            playing: data.playing,
            isPlaying: data.playing,
            title: data.title,
            artist: data.artist,
            artists: data.artists,
            album: data.album,
            coverUrl: data.coverUrl,
            largeImage: 'ytmusic_logo',
            songUrl: data.songUrl,
            startTimestamp: data.startTimestamp
        };

        const metaKey = JSON.stringify({
            enabled: payload.enabled,
            playing: payload.playing,
            title: payload.title,
            artist: payload.artist,
            album: payload.album,
            coverUrl: payload.coverUrl,
            songUrl: payload.songUrl
        });

        const nextStart = payload.startTimestamp || 0;
        const timeJumped =
            payload.playing &&
            nextStart > 0 &&
            lastSentStartTs > 0 &&
            Math.abs(nextStart - lastSentStartTs) >= 2;

        const now = Date.now();
        if (!force && !timeJumped && metaKey === lastSentMetaKey && (now - lastHeartbeatAt) < 10000) {
            return;
        }

        lastSentMetaKey = metaKey;
        lastSentStartTs = payload.playing && nextStart > 0 ? nextStart : 0;
        lastHeartbeatAt = now;
        inFlight = true;

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 1200);

        try {
            let rpcRes = null;

            if (chrome?.runtime?.sendMessage) {
                rpcRes = await new Promise((resolve) => {
                    chrome.runtime.sendMessage(
                        { type: 'SET_RPC_PRESENCE', payload },
                        (response) => {
                            if (chrome.runtime?.lastError) {
                                resolve(null);
                                return;
                            }
                            resolve(response || null);
                        }
                    );
                });
            }

            if (!rpcRes) {
                const res = await fetch(RPC_BRIDGE_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                    signal: controller.signal
                });
                rpcRes = await res.json().catch(() => null);
                if (!res.ok) rpcRes = { ok: false };
            }

            if (!rpcRes?.ok || rpcRes?.reason === 'discord_not_ready') {
                lastSentMetaKey = '';
                lastHeartbeatAt = 0;
            }
        } catch (_) {
            lastSentMetaKey = '';
            lastHeartbeatAt = 0;
        } finally {
            clearTimeout(timeoutId);
            inFlight = false;
            if (pendingForce) {
                pendingForce = false;
                setTimeout(() => pushPresence(true), 50);
            }
        }
    }

    safeStorageGet(['discordRpcEnabled'], (res) => {
        rpcEnabledCache = Boolean(res?.discordRpcEnabled);
        pushPresence(true);
    });

    if (chrome?.storage?.onChanged) {
        chrome.storage.onChanged.addListener((changes, area) => {
            if (!isContextValid()) return;
            if (area === 'local' && changes.discordRpcEnabled) {
                rpcEnabledCache = Boolean(changes.discordRpcEnabled.newValue);
                pushPresence(true);
            }
        });
    }

    syncLoopId = setInterval(() => pushPresence(false), 1000);

    window.addEventListener('yt-navigate-finish', () => {
        trackChangedAt = Date.now();
        trackResetConfirmed = false;
        if (activeFocusPlayer) syncFocusPlayerMode();
        setTimeout(() => pushPresence(true), 250);
    });

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) {
            pushPresence(true);
        }
    });
})();

/* F5 KALDIĞI YERDEN DEVAM */
(() => {
    const RESUME_KEY = "bym_f5_resume_final_v4";
    const TOAST_ID = "bym-resume-toast";
    const TOAST_STYLE_ID = "bym-resume-toast-style";

    const TOAST_TEXTS = {
        tr: "Şarkınız kaldığı yerden devam ediyor",
        en: "Resuming your song where you left off"
    };

    let currentLang = "tr";
    let customToastText = "";
    let toastHideTimer = null;
    let toastRemoveTimer = null;

    function resolveToastMessage() {
        if (customToastText) return customToastText;
        const docLang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
        if (currentLang === "en" || docLang.startsWith("en")) {
            return TOAST_TEXTS.en;
        }
        return TOAST_TEXTS.tr;
    }

    function updateToastTextDom() {
        const el = document.getElementById(TOAST_ID);
        const textEl = el?.querySelector(".bym-toast-text");
        if (textEl) {
            textEl.textContent = resolveToastMessage();
        }
    }

    function hydrateLangFromStorage() {
        if (typeof chrome === "undefined" || !chrome?.storage?.local) return;

        try {
            chrome.storage.local.get(["lang", "resumeToastText"], (res) => {
                if (chrome.runtime?.lastError) return;
                if (res?.lang === "en" || res?.lang === "tr") {
                    currentLang = res.lang;
                }
                if (typeof res?.resumeToastText === "string" && res.resumeToastText.trim()) {
                    customToastText = res.resumeToastText.trim();
                }
                updateToastTextDom();
            });
        } catch (_) {}

        try {
            chrome.storage.onChanged?.addListener((changes, area) => {
                if (area !== "local") return;
                if (changes.lang?.newValue === "en" || changes.lang?.newValue === "tr") {
                    currentLang = changes.lang.newValue;
                }
                if (typeof changes.resumeToastText?.newValue === "string") {
                    customToastText = changes.resumeToastText.newValue.trim();
                }
                updateToastTextDom();
            });
        } catch (_) {}
    }

    function ensureResumeToastStyle() {
        if (document.getElementById(TOAST_STYLE_ID)) return;
        const style = document.createElement("style");
        style.id = TOAST_STYLE_ID;
        style.textContent = `
          #${TOAST_ID} {
            position: fixed;
            left: 20px;
            bottom: 84px;
            z-index: 999999;
            display: inline-flex;
            align-items: center;
            gap: 10px;
            max-width: 360px;
            padding: 11px 16px;
            border-radius: 8px;
            background: #212121;
            color: #f1f1f1;
            border: 1px solid rgba(255, 255, 255, 0.08);
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.55);
            font-family: "YouTube Sans", "Roboto", "Inter", sans-serif;
            font-size: 13.5px;
            font-weight: 400;
            line-height: 1.35;
            letter-spacing: 0.01em;
            pointer-events: none;
            opacity: 0;
            transform: translateY(10px);
            transition: opacity 0.22s ease, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
          }
          #${TOAST_ID}.is-visible {
            opacity: 1;
            transform: translateY(0);
          }
          #${TOAST_ID} .bym-toast-brand {
            font-weight: 700;
            color: #ffffff;
            white-space: nowrap;
          }
          #${TOAST_ID} .bym-toast-text {
            color: rgba(241, 241, 241, 0.92);
          }
        `;
        (document.head || document.documentElement).appendChild(style);
    }

    function showResumeToast() {
        ensureResumeToastStyle();

        let el = document.getElementById(TOAST_ID);
        if (!el) {
            el = document.createElement("div");
            el.id = TOAST_ID;
            el.setAttribute("role", "status");
            el.setAttribute("aria-live", "polite");

            const brand = document.createElement("span");
            brand.className = "bym-toast-brand";
            brand.textContent = "Better YT Music";

            const text = document.createElement("span");
            text.className = "bym-toast-text";
            text.textContent = resolveToastMessage();

            el.append(brand, text);
            (document.body || document.documentElement).appendChild(el);
        } else {
            updateToastTextDom();
        }

        clearTimeout(toastHideTimer);
        clearTimeout(toastRemoveTimer);

        requestAnimationFrame(() => {
            el.classList.add("is-visible");
        });

        toastHideTimer = setTimeout(() => {
            el.classList.remove("is-visible");
            toastRemoveTimer = setTimeout(() => {
                el.remove();
            }, 260);
        }, 3200);
    }

    function getPlayerVideo() {
        const vids = Array.from(document.querySelectorAll("video"));
        return vids.find((v) => Number.isFinite(v.duration) && v.duration > 5) || vids[0] || null;
    }

    function writeState() {
        const v = getPlayerVideo();
        if (!v) return;
        const cur = Number(v.currentTime);
        const dur = Number(v.duration);
        if (!Number.isFinite(cur) || cur < 1) return;
        if (Number.isFinite(dur) && dur > 0 && dur - cur <= 3) return;

        try {
            sessionStorage.setItem(
                RESUME_KEY,
                JSON.stringify({
                    href: location.href,
                    time: cur,
                    playing: !v.paused && !v.ended,
                    at: Date.now()
                })
            );
        } catch (_) {}
    }

    hydrateLangFromStorage();

    let saved = null;
    try {
        const raw = sessionStorage.getItem(RESUME_KEY);
        if (raw) saved = JSON.parse(raw);
    } catch (_) {}

    if (saved && typeof saved.time === "number" && saved.time >= 1 && Date.now() - Number(saved.at || 0) < 3600000) {
        let attempts = 0;
        let notified = false;
        const iv = setInterval(() => {
            attempts += 1;
            const v = getPlayerVideo();
            if (v && v.readyState >= 1) {
                try {
                    if (Math.abs(v.currentTime - saved.time) > 1.5) {
                        v.currentTime = saved.time;
                    }
                    if (saved.playing && v.paused) {
                        v.play().catch(() => {});
                    }
                    if (!notified) {
                        notified = true;
                        showResumeToast();
                    }
                } catch (_) {}
                if (Math.abs(v.currentTime - saved.time) <= 2 || attempts > 50) {
                    clearInterval(iv);
                }
            } else if (attempts > 50) {
                clearInterval(iv);
            }
        }, 300);
    }

    setInterval(writeState, 1000);
})();
