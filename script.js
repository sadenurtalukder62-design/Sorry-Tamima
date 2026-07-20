const scenes = document.querySelectorAll(".scene");
const hearts = document.getElementById("hearts");

let current = 0;
let typing = false;

// ---------- Typewriter ----------
function typeWriter(element, speed = 35) {
    const text = element.dataset.text || element.textContent.trim();
    element.dataset.text = text;
    element.textContent = "";

    let i = 0;
    typing = true;

    function write() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(write, speed);
        } else {
            typing = false;
        }
    }

    write();
}

// ---------- Show Scene ----------
function showScene(index) {

    scenes.forEach(scene => scene.classList.remove("active"));

    scenes[index].classList.add("active");

    const p = scenes[index].querySelector(".type");

    if (p) {
        typeWriter(p);
    }
}

showScene(0);

// ---------- Tap Anywhere ----------
document.addEventListener("click", function(e) {

    ripple(e.clientX, e.clientY);

    if (
        e.target.tagName === "BUTTON"
    ) return;

    if (typing) return;

    if (current < scenes.length - 1) {
        current++;
        showScene(current);
    }

});

// ---------- Ripple ----------
function ripple(x, y) {

    const r = document.createElement("span");

    r.className = "ripple";

    r.style.left = x + "px";
    r.style.top = y + "px";

    document.body.appendChild(r);

    setTimeout(() => {
        r.remove();
    }, 700);

}

// ---------- Floating Hearts ----------
function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = ["❤️","💖","💕","💗"][Math.floor(Math.random()*4)];

    heart.style.left = Math.random()*100 + "%";

    heart.style.fontSize = (18 + Math.random()*22) + "px";

    heart.style.animationDuration = (5 + Math.random()*4) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    },9000);

}

setInterval(createHeart,500);

// ---------- Buttons ----------
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

yesBtn.addEventListener("click", () => {

    alert("❤️ Thank you... You made my day.");

});

noBtn.addEventListener("mouseover", () => {

    noBtn.style.position = "absolute";

    noBtn.style.left = Math.random()*70 + "%";

    noBtn.style.top = Math.random()*70 + "%";

});

noBtn.addEventListener("click", () => {

    noBtn.style.position = "absolute";

    noBtn.style.left = Math.random()*70 + "%";

    noBtn.style.top = Math.random()*70 + "%";

});