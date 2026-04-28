const clock = document.getElementById("clock");
const container = document.getElementById("clockContainer");

let visible = true;

// ⏰ Update clock every second
function updateClock() {
    const now = new Date();

    let h = String(now.getHours()).padStart(2, '0');
    let m = String(now.getMinutes()).padStart(2, '0');
    let s = String(now.getSeconds()).padStart(2, '0');

    clock.textContent = `${h}:${m}:${s}`;
}

setInterval(updateClock, 1000);
updateClock();

// ⌨️ Shortcut to show/hide (Ctrl + Shift + C)
document.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "c") {
        visible = !visible;
        container.style.display = visible ? "block" : "none";
    }
});