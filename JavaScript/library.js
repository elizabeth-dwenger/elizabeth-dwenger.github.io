const library = document.querySelector("#library");

function make(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}

function show(filter) {
    const chosen = entries
        .filter((entry) => filter === "all" || entry.type === filter)
        .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    const years = [...new Set(chosen.map((entry) => entry.date?.slice(0, 4) || "Someday"))];
    // Pages with data-tbw-note always show a TBW shelf, last, even when it is empty
    const tbwNote = library.dataset.tbwNote;
    const undated = tbwNote ? "TBW" : "Someday";
    if (tbwNote && !years.includes("Someday")) years.push("Someday");
    library.replaceChildren(...years.map((year) => {
        const group = chosen.filter((entry) => (entry.date?.slice(0, 4) || "Someday") === year);
        const section = make("section", "year-section");
        const heading = make("div", "year-heading");
        const titleGroup = make("div", "year-title-group");
        titleGroup.append(make("h2", "", year === "Someday" ? undated : year));
        if (year === "Someday" && tbwNote) titleGroup.append(make("p", "tbr-description", tbwNote));
        heading.append(titleGroup, make("span", "year-count", `${group.length} ${group.length === 1 ? "title" : "titles"}`));
        const list = make("ul", "log");
        group.forEach((entry) => {
            const row = make("button", "log-row");
            row.type = "button";
            row.append(make("span", "log-title", entry.title), make("span", "log-by", entry.by));
            row.append(make("span", "log-line"));
            if (entry.rating !== undefined) row.append(make("span", "log-meta", `${entry.rating} / 5 ★`));
            if (entry.date) {
                const day = new Date(`${entry.date}T12:00`);
                row.append(make("span", "log-meta", day.toLocaleDateString("en-GB", { day: "numeric", month: "short" })));
            }
            if (entry.cover) {
                const image = make("img", "log-cover");
                image.alt = "";
                image.loading = "lazy";
                image.addEventListener("error", () => image.remove());
                image.src = entry.cover;
                row.append(image);
                // Pages marked data-hover-only ignore clicks
                if (!("hoverOnly" in library.dataset)) {
                    row.setAttribute("aria-expanded", "false");
                    row.addEventListener("click", () => row.setAttribute("aria-expanded", String(row.classList.toggle("is-open"))));
                }
            }
            const item = make("li");
            item.append(row);
            list.append(item);
        });
        section.append(heading, list);
        return section;
    }));
}

document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
        document.querySelectorAll("[data-filter]").forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
        show(button.dataset.filter);
    });
});
show("all");