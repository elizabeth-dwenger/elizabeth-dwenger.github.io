const trip = document.querySelector("#trip");
const card = document.querySelector("#postcard");
const sorted = [...events].sort((a, b) => order(b.start).localeCompare(order(a.start)));

sorted.forEach(({ stamp }) => {
    if (!stamp) return;
    const image = new Image();
    image.src = stamp;
});

function draw(event) {
    const stamp = make("div", "stamp-frame");
    const picture = make("div", "stamp-picture", (event.place || "?").charAt(0));
    if (event.stamp) {
        const image = make("img");
        image.alt = "";
        image.addEventListener("error", () => image.remove());
        image.src = event.stamp;
        picture.append(image);
    }
    stamp.append(picture);
    const message = make("div", "message");
    message.append(label("p", event));
    if (event.note) message.append(make("p", "note", event.note));
    const address = make("div", "address");
    const dates = event.end ? `${when(event.start)} to ${event.end === "now" ? "now" : when(event.end)}` : when(event.start);
    address.append(make("p", "place", event.place || ""), make("p", "", dates));
    card.replaceChildren(stamp, message, address);
}

// One invisible scroll step per event
const observer = new IntersectionObserver((seen) => {
    seen.filter((s) => s.isIntersecting).forEach((s) => draw(sorted[s.target.dataset.index]));
}, { rootMargin: "-50% 0px -50% 0px" });

sorted.forEach((event, index) => {
    const step = make("div", "step");
    step.dataset.index = index;
    step.setAttribute("aria-hidden", "true");
    trip.append(step);
    observer.observe(step);
});
card.setAttribute("aria-live", "polite");
draw(sorted[0]);