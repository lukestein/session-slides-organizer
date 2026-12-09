// PDFs have two distinct file actions. Keep the existing download link so its
// filename can still follow the title and position in the organizer.
export function addPdfFileMenu(download, url, buttonClass, {
  label = "Original file", iconOnly = false, googleFootnote = false,
} = {}) {
  const menu = document.createElement("div");
  if (typeof menu.showPopover !== "function") return;
  menu.popover = "auto";
  menu.className = "file-menu";

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = `${buttonClass} file-menu-trigger`;
  trigger.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6zM14 3v5h4"/></svg>
    <span></span>
    <svg class="file-menu-chevron" aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>`;
  const text = trigger.querySelector("span");
  text.textContent = label;
  if (iconOnly) {
    text.className = "sr-only";
    trigger.title = label;
  }
  trigger.popoverTargetElement = menu;

  const open = document.createElement("a");
  open.href = url;
  open.target = "_blank";
  open.rel = "noopener";
  open.draggable = false;
  open.textContent = "Open in PDF viewer";

  if (googleFootnote) {
    for (const action of [download, open]) {
      action.append(Object.assign(document.createElement("sup"), { textContent: "†", ariaHidden: "true" }));
      action.setAttribute("aria-describedby", "google-caveat");
    }
  }

  menu.addEventListener("beforetoggle", event => {
    if (event.newState !== "open") return;
    const box = trigger.getBoundingClientRect();
    menu.style.setProperty("--file-menu-right", `${window.innerWidth - box.right}px`);
    menu.style.setProperty("--file-menu-below", `${box.bottom + 6}px`);
    menu.style.setProperty("--file-menu-above", `${window.innerHeight - box.top + 6}px`);
    menu.classList.toggle("opens-up", window.innerHeight - box.bottom < 110 && box.top > 110);
  });
  menu.addEventListener("click", event => {
    if (event.target.closest("a")) menu.hidePopover();
  });

  download.before(trigger, menu);
  menu.append(download, open);
}

if ("showPopover" in HTMLElement.prototype) {
  const close = () => document.querySelector(".file-menu:popover-open")?.hidePopover();
  window.addEventListener("scroll", close, { passive: true });
  window.addEventListener("resize", close);
}
