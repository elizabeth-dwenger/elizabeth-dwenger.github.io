// Fill in as you like. The key is the exact title; blank fields are not shown.
const bookDetails = {
    // "Exact title": { pages: 000, language: "Estonian" },
};

const detailStyle = document.createElement("style");
detailStyle.textContent = `
.book-detail { margin-top: 1.25rem; }
.book-detail-card { padding-left: 1rem; border-left: 3px solid; }
.book-detail h3 { margin: 0; color: var(--navy); font-size: clamp(1.4rem, 3vw, 2rem); line-height: 1.2; }
.book-detail p { margin: .35rem 0 0; color: var(--muted); line-height: 1.6; }
/* Desktop: keep the space free so opening a book doesn't move the page */
@media (min-width: 601px) { .book-detail { min-height: 10rem; } }
`;
document.head.append(detailStyle);

const statusNames = { "read": "Read", "currently-reading": "Currently reading", "to-read": "To read" };

function isAlmostWhite(hexColor) {
    const hex = hexColor.slice(1);
    if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex)) return false;
    const digits = hex.length === 3 ? [...hex].map((digit) => digit + digit) : hex.match(/../g);
    const luminance = digits
        .map((digit) => parseInt(digit, 16) / 255)
        .map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
        .reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0);
    return luminance >= 0.7;
}

document.querySelectorAll(".year-section").forEach((section) => {
    const panel = document.createElement("div");
    panel.className = "book-detail";
    panel.setAttribute("aria-live", "polite");
    section.append(panel);

    section.querySelectorAll(".book").forEach((button) => {
        const book = books.find((b) => `${b.title} by ${b.author}` === button.title);

        button.addEventListener("click", () => {
            if (!button.classList.contains("is-open")) {
                panel.replaceChildren();
                return;
            }
            // Keep only one book open on the page
            document.querySelectorAll(".book.is-open").forEach((other) => {
                if (other !== button) other.click();
            });

            const info = { ...book, ...bookDetails[book.title] };
            const title = document.createElement("h3");
            title.textContent = info.title;
            const bookColor = button.style.getPropertyValue("--book-color");
            title.style.color = isAlmostWhite(bookColor) ? "#000000" : bookColor;
            const author = document.createElement("p");
            author.textContent = info.author;
            const facts = document.createElement("p");
            facts.textContent = [
                statusNames[info.status],
                info.pages && `${info.pages} pages`,
                info.language
            ].filter(Boolean).join(", ");
            const card = document.createElement("div");
            card.className = "book-detail-card";
            card.style.borderLeftColor = button.style.getPropertyValue("--book-color");
            card.append(title, author, facts);
            panel.replaceChildren(card);
        });
    });
});

document.addEventListener("keydown", (event) => {
    const open = document.querySelector(".book.is-open");
    if (event.key === "Escape" && open) {
        open.click();
        open.focus();
    }
});