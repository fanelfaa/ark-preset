const EXPAND_BTN_CLASS =
  "expand-btn absolute bottom-3 left-1/2 -translate-x-1/2 sm:left-auto sm:right-3 sm:translate-x-0 z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0.5 active:duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-white/30 bg-transparent text-white hover:bg-white/10 h-8 px-2.5 text-sm";

// Up to this height a block is shown in full, without button (collapsed height is in styles.css).
const VIEW_CODE_SHOW_ALL = 140;

class CustomCodeBlock extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const pre = this.querySelector("pre");
    if (!pre) return;

    // Copy button (matches old CodeBlock.tsx)
    const copyBtn = document.createElement("button");
    copyBtn.className =
      "absolute top-3 right-3 rounded-md p-1.5 text-muted-foreground hover:text-foreground hover:bg-background/30 transition-colors cursor-pointer z-10";
    copyBtn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      </svg>
    `;
    copyBtn.setAttribute("aria-label", "Copy code");
    copyBtn.setAttribute("title", "Copy code");
    copyBtn.addEventListener("click", async () => {
      const code = pre.textContent || "";
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(code);
        } else {
          // Fallback for non-secure contexts (e.g. testing over local IP)
          const textarea = document.createElement("textarea");
          textarea.value = code;
          textarea.style.position = "absolute";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand("copy");
          document.body.removeChild(textarea);
        }

        copyBtn.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        `;
        setTimeout(() => {
          copyBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
            </svg>
          `;
        }, 1500);
      } catch (err) {
        console.error("Failed to copy", err);
      }
    });

    this.appendChild(copyBtn);

    // shadcn style: short preview + "View Code" button. One way: after click the block
    // becomes a scrollable view (max-height in CSS) and the button is gone.
    const setupExpand = () => {
      if (pre.scrollHeight <= VIEW_CODE_SHOW_ALL) {
        this.classList.add("expanded");
        return;
      }
      const fade = document.createElement("div");
      fade.className = "fade-overlay pointer-events-none absolute inset-0";
      const bg = getComputedStyle(pre).backgroundColor;
      fade.style.background = `linear-gradient(to top, ${bg} 20%, color-mix(in srgb, ${bg} 45%, transparent))`;
      const btn = document.createElement("button");
      btn.className = EXPAND_BTN_CLASS;
      btn.textContent = "View Code";
      btn.addEventListener("click", () => {
        this.classList.add("expanded");
        fade.remove();
        btn.remove();
        pre.focus(); // keep keyboard focus; pre is a scroll region (tabindex=0 from Shiki)
      });
      this.append(fade, btn);
    };

    requestAnimationFrame(() => {
      if (pre.scrollHeight > 0) return setupExpand();
      // Hidden (e.g. inactive tab): height is 0, so wait until it becomes visible.
      const ro = new ResizeObserver(() => {
        if (pre.scrollHeight === 0) return;
        ro.disconnect();
        setupExpand();
      });
      ro.observe(pre);
    });
  }
}

if (typeof window !== "undefined" && !customElements.get("custom-code-block")) {
  customElements.define("custom-code-block", CustomCodeBlock);
}
