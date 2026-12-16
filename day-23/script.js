// This is an incomplete starter. Run the finished page in a browser.
// TODO: Select the button and message paragraph by their IDs.

const button = document.querySelector('#aButton');
const messageParagraph = document.querySelector('#clickButton');

// TODO: Declare Boolean state matching the initial message in HTML.
let isClicked = true;

// TODO: Define a named function that accepts the Boolean and returns a message.
function getMessage(isClicked) {
    if (isClicked) {
        return "Click the button to see a message.";
    } else {
        return "You clicked the button!";
    }
}

// TODO: Add a click listener that changes the Boolean and updates textContent
// using the function's return value. A second activation must restore the first message.
button.addEventListener('click', () => {
  isClicked = !isClicked;
  messageParagraph.textContent = getMessage(isClicked);
});
messageParagraph.textContent = getMessage(isClicked);