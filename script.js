// ===============================
// Romantic Proposal Website
// script.js
// ===============================

// Story Pages
const pages = [
    {
        title: "Dear Menaka ❤️",
        text: "Today I want to tell you something that has been living in my heart for a long time. Every smile, every conversation, every memory with you has become one of the most beautiful parts of my life. Today, I hope this moment becomes the beginning of our forever."
    },

    {
        title: "Every Moment Matters ❤️",
        text: "I've known you for a while now, and every little thing I learn about you makes me happier. Your smile brightens my day, your kindness inspires me, and your beautiful heart makes me admire you even more. I want to keep discovering every chapter of your story."
    },

    {
        title: "Thank You ❤️",
        text: "You came into my life during one of the most difficult phases I had ever faced. Without even realizing it, you helped me find hope again. You became the light that guided me forward, and for that, I'll always be grateful."
    },

    {
        title: "One Last Thing... ❤️",
        text: "There is something my heart has wanted to tell you for a long time. I've waited for the right moment, and today is that day. My heart is ready, and I hope yours is too."
    }
];

// Current page
let current = 0;

// Elements
const title = document.getElementById("title");
const text = document.getElementById("text");
const btn = document.getElementById("nextBtn");
const heartsContainer = document.getElementById("hearts");

// Show first page
showPage();

// Display story page
function showPage() {

    title.style.opacity = 0;
    text.style.opacity = 0;

    setTimeout(() => {

        title.innerHTML = pages[current].title;
        text.innerHTML = pages[current].text;

        title.style.opacity = 1;
        text.style.opacity = 1;

        if (current === pages.length - 1) {
            btn.innerHTML = "My Heart ❤️";
        } else {
            btn.innerHTML = "Continue ❤️";
        }

    }, 250);

}

// Continue button
btn.addEventListener("click", function () {

    current++;

    if (current < pages.length) {

        showPage();

    } else {

        // Go to proposal page
        window.location.href = "proposal.html";

    }

});

// Floating hearts
function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (18 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 10000);

}

// Create hearts continuously
setInterval(createHeart, 250);