
// ENTER WEBSITE

const enterButton = document.getElementById("enterButton");
const landing = document.getElementById("landing");
const mainWebsite = document.getElementById("mainWebsite");

enterButton.addEventListener("click", function () {

    landing.style.transition = "opacity 0.8s ease";
    landing.style.opacity = "0";

    setTimeout(function () {
        landing.style.display = "none";
        mainWebsite.classList.add("show");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 800);

});

// GUESTBOOK

const guestbookForm = document.getElementById("guestbookForm");
const messagesContainer = document.getElementById("messages");

function loadMessages() {
    const savedMessages =
        JSON.parse(localStorage.getItem("krystalMessages")) || [];

    messagesContainer.innerHTML = "";

    savedMessages.forEach(function (message) {
        displayMessage(message);
    });
}

function displayMessage(message) {

    const card = document.createElement("div");
    card.className = "message-card";

    const visitor = document.createElement("h4");
    visitor.textContent = message.name;

    const content = document.createElement("p");
    content.textContent = message.text;

    card.appendChild(visitor);
    card.appendChild(content);

    messagesContainer.appendChild(card);
}

guestbookForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name =
        document.getElementById("visitorName").value.trim();

    const message =
        document.getElementById("visitorMessage").value.trim();

    if (!name || !message) return;

    const savedMessages =
        JSON.parse(localStorage.getItem("krystalMessages")) || [];

    savedMessages.push({
        name: name,
        text: message
    });

    localStorage.setItem(
        "krystalMessages",
        JSON.stringify(savedMessages)
    );

    guestbookForm.reset();
    loadMessages();

    alert("Thank you for leaving a little message! ♡");

});

// LOAD SAVED MESSAGES

loadMessages();
