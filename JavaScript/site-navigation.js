const siteRoot = new URL("../", document.currentScript.src);
const pageUrl = (page) => new URL(page, siteRoot).href;

const navigationMarkup = `
    <div class="site-nav-inner">
        <a class="site-nav-brand" href="${pageUrl("index.html")}">Elizabeth Dwenger</a>
        <ul class="site-nav-items">
            <li><a class="site-nav-link" href="${pageUrl("index.html")}">Projects</a></li>
            <li class="site-nav-dropdown">
                <details>
                    <summary>Photography</summary>
                    <ul class="site-nav-submenu">
                        <li><a href="${pageUrl("photography.html")}">Portraits</a></li>
                        <li><a href="${pageUrl("travel.html")}">Travel</a></li>
                    </ul>
                </details>
            </li>
            <li class="site-nav-dropdown">
                <details>
                    <summary>Library</summary>
                    <ul class="site-nav-submenu">
                        <li><a href="${pageUrl("bookshelf.html")}">Bookshelf</a></li>
                        <li><a href="${pageUrl("movies.html")}">Screen</a></li>
                        <li><a href="${pageUrl("bookmarks.html")}">Bookmarks</a></li>
                        <li><a href="${pageUrl("recipes.html")}">Recipes</a></li>
                        <li><a href="${pageUrl("postcards.html")}">Postcards</a></li>
                    </ul>
                </details>
            </li>
            <li><a class="site-nav-link" href="${pageUrl("about.html")}">About</a></li>
        </ul>
    </div>
`;

document.querySelectorAll(".site-nav").forEach((nav) => {
    nav.innerHTML = navigationMarkup;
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
