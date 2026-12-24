
 const sendWishBtn = document.getElementById("btn1")
const greeting = document.getElementById("greeting")
sendWishBtn.addEventListener("click", ()=> {greeting.textContent = "Merry Christmas!"})
const visitorName = document.getElementById("name1")
const personaliseBtn = document.getElementById("btn2")
const personalisedMessage = document.getElementById("message")
const name = visitorName.value
personaliseBtn.addEventListener("click", () => { const name = visitorName.value; 
if (name === "") {
  personalisedMessage.textContent = "Please kindly enter your name!"
  }
else {
  personalisedMessage.textContent = `Season's greetings to you, ${name}!`
  }
                                                 });
const wishBtn = document.getElementById("revealBtn")
const wishParagraph = document.getElementById("christmasWish")
wishBtn.addEventListener("click", () => {wishParagraph.textContent = " I wish you a merry christmas in joy, health, peace and lots of cash!";
wishParagraph.style.display = "block";
                                        });
wishParagraph.style.display = "none";
if (wishParagraph.style.display === "none") {
  wishParagraph.style.display = "block"
  }
else {
  wishParagraph.style.display ="none"
  }
const wishButtons = document.querySelectorAll(".wish-card-btn");
const wishParagraphs = document.querySelectorAll(".wish-card-message");
const christmasWishes = [
  "May your Christmas be filled with joy!",
  "May peace fill your heart and home!",
  "May love surround you this Christmas!"
];
wishButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    const currentParagraph = wishParagraphs[index]
    currentParagraph.textContent = christmasWishes[index]
  });
});
