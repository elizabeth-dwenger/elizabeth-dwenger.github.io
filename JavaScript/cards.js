document.querySelectorAll(".card").forEach((card) => {
    const back = card.querySelector(".back");
    const face = card.querySelector(".face");
    function turn(open) {
        back.hidden = open;
        face.hidden = !open;
        back.setAttribute("aria-expanded", String(open));
        (open ? face.querySelector("a") : back).focus({ preventScroll: true });
    }
    back.addEventListener("click", () => turn(true));
    card.querySelector(".turn").addEventListener("click", () => turn(false));
});