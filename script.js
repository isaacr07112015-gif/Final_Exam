// Select required elements
const nameInput = document.querySelector("#name");
const greetingMessage = document.querySelector("#greeting-message");
const greetButton = document.querySelector("#greet-btn");

// Add click event for greeting
greetButton.addEventListener("click", () => {
    const nameValue = nameInput.value.trim();

    if (nameValue === "") {
        greetingMessage.textContent = "Please enter your name in the first box.";
    } else {
        greetingMessage.textContent = `Welcome, ${nameValue}!`;
    }
});

/*
textContent vs innerHTML:
- textContent inserts only plain text and does not interpret HTML.
- innerHTML can insert real HTML tags.

innerHTML is unsafe with user input because it can allow malicious code (XSS attacks)
to be injected into the page.
*/
