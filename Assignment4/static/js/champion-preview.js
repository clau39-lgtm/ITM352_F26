const preview = document.getElementById("champion-preview");

if (preview) {
    const previewImage = preview.querySelector(".champion-preview-image");
    const previewName = preview.querySelector(".champion-preview-name");
    let hideTimer;

    function hidePreview() {
        preview.hidden = true;
    }

    function scheduleHide() {
        window.clearTimeout(hideTimer);
        hideTimer = window.setTimeout(hidePreview, 140);
    }

    function showPreview(trigger) {
        window.clearTimeout(hideTimer);
        previewName.textContent = trigger.dataset.name;
        previewImage.src = trigger.dataset.image;
        previewImage.alt = trigger.dataset.name;

        for (const key of ["boards", "matches", "average", "board-rate", "match-rate"]) {
            preview.querySelector(`[data-stat="${key}"]`).textContent =
                trigger.getAttribute(`data-${key}`);
        }

        preview.hidden = false;
        const triggerRect = trigger.getBoundingClientRect();
        const previewRect = preview.getBoundingClientRect();
        const gap = 12;
        const left = triggerRect.right + previewRect.width + gap <= window.innerWidth
            ? triggerRect.right + gap
            : Math.max(gap, triggerRect.left - previewRect.width - gap);
        const top = Math.max(
            gap,
            Math.min(triggerRect.top, window.innerHeight - previewRect.height - gap)
        );
        preview.style.left = `${left}px`;
        preview.style.top = `${top}px`;
    }

    document.addEventListener("pointerover", (event) => {
        const trigger = event.target.closest(".champion-image-trigger");
        if (trigger) {
            showPreview(trigger);
        } else if (preview.contains(event.target)) {
            window.clearTimeout(hideTimer);
        }
    });

    document.addEventListener("pointerout", (event) => {
        if (
            event.target.closest(".champion-image-trigger") ||
            preview.contains(event.target)
        ) {
            const nextTarget = event.relatedTarget;
            if (
                nextTarget instanceof Element &&
                (nextTarget.closest(".champion-image-trigger") ||
                    preview.contains(nextTarget))
            ) {
                return;
            }
            scheduleHide();
        }
    });

    document.addEventListener("focusin", (event) => {
        const trigger = event.target.closest(".champion-image-trigger");
        if (trigger) {
            showPreview(trigger);
        }
    });

    document.addEventListener("focusout", (event) => {
        if (event.target.closest(".champion-image-trigger")) {
            scheduleHide();
        }
    });
}
