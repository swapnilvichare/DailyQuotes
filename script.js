const localQuotes = [
  { text: "Believe in yourself.", author: "Unknown" },
  { text: "Every day is a second chance.", author: "Oprah Winfrey" },
  { text: "Stay positive, work hard, make it happen.", author: "Unknown" },
  { text: "Don’t watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { text: "What we think, we become.", author: "Buddha" },
  { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
  { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
  { text: "Everything you can imagine is real.", author: "Pablo Picasso" },
  { text: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis" },
  { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
  { text: "The best way to predict the future is to create it.", author: "Peter Drucker" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "With the new day comes new strength and new thoughts.", author: "Eleanor Roosevelt" }
];

function getNewQuote() {
  const random = localQuotes[Math.floor(Math.random() * localQuotes.length)];
  document.getElementById("quote").innerText = `"${random.text}"`;
  document.getElementById("author").innerText = `- ${random.author}`;
}

function saveFavorite() {
  const quote = document.getElementById("quote").innerText;
  const author = document.getElementById("author").innerText;
  const fullQuote = `${quote} ${author}`;

  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  if (!favorites.includes(fullQuote)) {
    favorites.push(fullQuote);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    showFavorites();
  }
}

function showFavorites() {
  const favList = document.getElementById("fav-list");
  favList.innerHTML = "";
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  favorites.forEach((quote) => {
    const li = document.createElement("li");
    li.textContent = quote;
    favList.appendChild(li);
  });
}

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("darkMode", isDark);
}

function applyDarkModeSetting() {
  const isDark = localStorage.getItem("darkMode") === "true";
  if (isDark) {
    document.body.classList.add("dark-mode");
  }
}

// Initialize
applyDarkModeSetting();
getNewQuote();
showFavorites();
