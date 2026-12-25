const list = document.querySelector("#life");
const points = [...new Set(events.flatMap((e) => [e.start, e.end].filter(Boolean)))]
    .sort((a, b) => order(b).localeCompare(order(a)));
const row = (value) => points.indexOf(value) + 1;

// Give overlapping spans their own lane
const lanes = [];
const spans = events.filter((e) => e.end).sort((a, b) => order(a.start).localeCompare(order(b.start)));
spans.forEach((event) => {
    let lane = lanes.findIndex((end) => order(end) < order(event.start));
    if (lane < 0) lane = lanes.length;
    lanes[lane] = event.end;
    event.lane = lane;
});
list.style.setProperty("--lanes", Math.max(lanes.length, 1));

points.forEach((point, index) => {
    const item = make("li");
    const date = make("span", "when", when(point));
    date.style.gridRow = index + 1;
    const content = make("div", "items");
    content.style.gridRow = index + 1;
    events.filter((e) => e.start === point).forEach((event) => {
        const entry = label("p", event);
        if (event.end) {
            entry.style.setProperty("--span", event.color || "var(--teal)");
            entry.classList.add("spanning");
            entry.append(make("small", "", `${when(event.start)} to ${when(event.end).toLowerCase() === "now" ? "now" : when(event.end)}`));
        }
        content.append(entry);
    });
    item.append(date, content);
    list.append(item);
});

spans.forEach((event) => {
    const bar = make("li", "bar");
    bar.setAttribute("aria-hidden", "true");
    bar.style.gridRow = `${row(event.end)} / ${row(event.start) + 1}`;
    bar.style.setProperty("--lane", event.lane);
    bar.style.background = event.color || "var(--teal)";
    list.append(bar);
});