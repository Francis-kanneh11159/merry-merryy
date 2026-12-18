 document.addEventListener("DOMContentLoaded", () => {

    const greetingForm = document.getElementById("greetingForm");
    const card = document.getElementById("greetingCard");

    const cardTitle = document.getElementById("cardTitle");
    const cardMessage = document.getElementById("cardMessage");
    const cardSignature = document.getElementById("cardSignature");

    const themeInput = document.getElementById("cardTheme");
    const themeButtons = document.querySelectorAll(".theme-option");

    const shareBtn = document.getElementById("shareBtn");
    const downloadBtn = document.getElementById("downloadBtn");

    let greetingGenerated = false;

    const themeIcons = {
        "theme-classic": "🎄",
        "theme-santa": "🎅",
        "theme-gold": "✨",
        "theme-winter": "❄️",
        "theme-love": "❤️"
    };

    // SELECT A CARD DESIGN

    themeButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedTheme = button.dataset.theme;

            themeInput.value = selectedTheme;

            themeButtons.forEach(item => {
                item.classList.remove("selected");
                item.setAttribute("aria-pressed", "false");
            });

            button.classList.add("selected");
            button.setAttribute("aria-pressed", "true");

            card.classList.remove(
                "theme-classic",
                "theme-santa",
                "theme-gold",
                "theme-winter",
                "theme-love"
            );

            card.classList.add(selectedTheme);

            card.querySelector(".card-icon").textContent =
                themeIcons[selectedTheme];

        });

    });


    // GENERATE GREETING

    greetingForm.addEventListener("submit", event => {

        event.preventDefault();

        const sender = document.getElementById("sender").value.trim();
        const receiver = document.getElementById("receiver").value.trim();
        const category = document.getElementById("category").value;
        const message = document.getElementById("message").value.trim();

        if (!sender || !receiver || !category || !message) {
            alert("Please complete all fields.");
            return;
        }

        const closing = category === "Happy New Year"
            ? "May the New Year bring you happiness, success and endless blessings!"
            : "May your Christmas be filled with love, peace and happiness!";

        cardTitle.textContent = category;

        cardMessage.textContent =
            `Dear ${receiver},\n\n${message}\n\n${closing}`;

        cardSignature.textContent = `With love, ${sender} ❤️`;

        greetingGenerated = true;

        alert("Your greeting card is ready! 🎄");

    });


    // SHARE GREETING

    shareBtn.addEventListener("click", async () => {

        if (!greetingGenerated) {
            alert("Please generate your greeting first.");
            return;
        }

        const sender = document.getElementById("sender").value.trim();
        const receiver = document.getElementById("receiver").value.trim();
        const category = document.getElementById("category").value;
        const message = document.getElementById("message").value.trim();

        const shareText =
            `🎄 ${category} 🎄\n\n` +
            `Dear ${receiver},\n\n${message}\n\n` +
            `With love, ${sender} ❤️\n\n` +
            `✨ Merry Moments 2026 ✨`;

        try {

            if (navigator.share && navigator.canShare && typeof html2canvas !== "undefined") {

                const canvas = await html2canvas(card, { scale: 2 });

                const blob = await new Promise(resolve =>
                    canvas.toBlob(resolve, "image/png")
                );

                if (blob) {

                    const file = new File(
                        [blob],
                        "Merry-Moments-Card.png",
                        { type: "image/png" }
                    );

                    if (navigator.canShare({ files: [file] })) {

                        await navigator.share({
                            title: category,
                            text: shareText,
                            files: [file]
                        });

                        return;
                    }
                }
            }

            window.open(
                "https://wa.me/?text=" + encodeURIComponent(shareText),
                "_blank"
            );

            alert("Your greeting text is ready to share. Download the card separately if you want to send the image.");

        } catch (error) {

            if (error.name !== "AbortError") {
                console.error(error);
                alert("Sharing was unsuccessful. Please try downloading your card.");
            }

        }

    });


    // DOWNLOAD CARD

    downloadBtn.addEventListener("click", async () => {

        if (!greetingGenerated) {
            alert("Please generate your greeting first.");
            return;
        }

        if (typeof html2canvas === "undefined") {
            alert("Download library unavailable. Check your internet connection.");
            return;
        }

        try {

            downloadBtn.textContent = "Preparing Card...";
            downloadBtn.disabled = true;

            const canvas = await html2canvas(card, {
                scale: 2,
                useCORS: true,
                backgroundColor: null
            });

            const link = document.createElement("a");

            link.download = "Merry-Moments-2026-Card.png";
            link.href = canvas.toDataURL("image/png");

            link.click();

        } catch (error) {

            console.error("Download error:", error);
            alert("Unable to download your card. Please try again.");

        } finally {

            downloadBtn.textContent = "📥 Download Card";
            downloadBtn.disabled = false;

        }

    });

});