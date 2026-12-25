const webApp = window.Telegram?.WebApp;

if (webApp && (webApp.initData || (webApp.platform && webApp.platform !== "unknown"))) {
  webApp.ready();

  for (const link of document.querySelectorAll(".link-card[href], .site-credit a")) {
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      try {
        if (link.hostname === "t.me") {
          webApp.openTelegramLink(link.href);
        } else {
          webApp.openLink(link.href);
        }
        event.preventDefault();
      } catch {
        // Use the ordinary link on clients without this Mini App API.
      }
    });
  }
}
