 document.addEventListener("DOMContentLoaded", () => {
    const snowContainer = document.getElementById("snow-container");

    if (!snowContainer) return;

    snowContainer.innerHTML = "";

    const snowCount = window.innerWidth < 768 ? 20 : 45;

    for (let i = 0; i < snowCount; i++) {
        const snowflake = document.createElement("span");

        snowflake.className = "snowflake";
        snowflake.textContent = "❄";

        snowflake.style.left = Math.random() * 100 + "%";
        snowflake.style.animationDuration = (Math.random() * 8 + 6) + "s";
        snowflake.style.animationDelay = -(Math.random() * 14) + "s";
        snowflake.style.fontSize = (Math.random() * 10 + 8) + "px";

        snowContainer.appendChild(snowflake);
    }
});