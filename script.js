// Array of quotes
const quotes = [
  { text: "The best way to predict the future is to create it.", author: "Peter Drucker" },
  { text: "You miss 100% of the shots you don’t take.", author: "Wayne Gretzky" },
  { text: "Whether you think you can or think you can’t, you’re right.", author: "Henry Ford" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "Success is not final; failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { text: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
];

// Select elements
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const newQuoteBtn = document.getElementById("newQuoteBtn");
const saveQuoteBtn = document.getElementById("saveQuoteBtn");
const viewSavedBtn = document.getElementById("viewSavedBtn");
const savedQuotes = document.getElementById("savedQuotes");
const closeSavedBtn = document.getElementById("closeSavedBtn");
const savedList = document.getElementById("savedList");

// Show a random quote
function showNewQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  const quote = quotes[random];
  quoteText.textContent = `"${quote.text}"`;
  quoteAuthor.textContent = `- ${quote.author}`;
}

// Save current quote
function saveQuote() {
  const quote = {
    text: quoteText.textContent,
    author: quoteAuthor.textContent
  };
  let saved = JSON.parse(localStorage.getItem("savedQuotes")) || [];
  saved.push(quote);
  localStorage.setItem("savedQuotes", JSON.stringify(saved));
  alert("Quote saved! ✅");
}

// Show saved quotes
function showSavedQuotes() {
  savedList.innerHTML = "";
  const saved = JSON.parse(localStorage.getItem("savedQuotes")) || [];
  if (saved.length === 0) {
    savedList.innerHTML = "<li>No saved quotes yet.</li>";
  } else {
    saved.forEach((q) => {
      const li = document.createElement("li");
      li.textContent = `${q.text} ${q.author}`;
      savedList.appendChild(li);
    });
  }
  savedQuotes.classList.remove("hidden");
}

// Close saved quotes view
function closeSavedQuotes() {
  savedQuotes.classList.add("hidden");
}

// Event listeners
newQuoteBtn.addEventListener("click", showNewQuote);
saveQuoteBtn.addEventListener("click", saveQuote);
viewSavedBtn.addEventListener("click", showSavedQuotes);
closeSavedBtn.addEventListener("click", closeSavedQuotes);

// Load one random quote initially
showNewQuote();
