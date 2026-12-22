document.querySelectorAll("[data-copy-email]").forEach((button, index) => {
    const tooltip = button.nextElementSibling;
    const defaultMessage = "Click to copy email";
    const copiedMessage = "Email copied!";
    const failedMessage = "Could not copy. Select the email address to copy it.";

    if (!(tooltip instanceof HTMLElement) || !tooltip.classList.contains("copy-email-tooltip")) {
        throw new Error("Copy-email buttons must be followed by a tooltip element.");
    }

    tooltip.id = `copy-email-tooltip-${index + 1}`;
    button.setAttribute("aria-describedby", tooltip.id);

    button.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(button.dataset.copyEmail);
            tooltip.textContent = copiedMessage;
        } catch {
            tooltip.textContent = failedMessage;
        }

        window.setTimeout(() => {
            tooltip.textContent = defaultMessage;
        }, 1800);
    });
});
