document.querySelectorAll(".site-nav").forEach((nav) => {
    const currentPath = window.location.pathname;

    nav.querySelectorAll("a[href]").forEach((link) => {
        const target = new URL(link.href, window.location.href);
        if (target.origin === window.location.origin && target.pathname === currentPath) {
            link.setAttribute("aria-current", "page");
            link.closest("details")?.setAttribute("data-current", "page");
        }
    });

    nav.querySelectorAll(".site-nav-dropdown").forEach((dropdown) => {
        const details = dropdown.querySelector("details");
        const summary = details.querySelector("summary");

        dropdown.addEventListener("pointerenter", (event) => {
            if (event.pointerType === "mouse") details.open = true;
        });

        dropdown.addEventListener("pointerleave", (event) => {
            if (event.pointerType === "mouse" && !details.contains(document.activeElement)) {
                details.open = false;
            }
        });

        details.addEventListener("focusout", () => {
            window.setTimeout(() => {
                if (!details.contains(document.activeElement) && !dropdown.matches(":hover")) {
                    details.open = false;
                }
            }, 0);
        });

        details.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                details.open = false;
                summary.focus();
            }
        });
    });

    document.addEventListener("click", (event) => {
        nav.querySelectorAll(".site-nav-dropdown details[open]").forEach((details) => {
            if (!details.contains(event.target)) details.open = false;
        });
    });
});
