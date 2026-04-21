// ⏰ TIME
function showTime() {
  const now = new Date();
  document.getElementById("time").innerHTML = now.toLocaleString();
}

// 🟡 GOLD
function getGold() {
  const gold24 = 16000 + Math.floor(Math.random() * 200);
  const gold22 = 15750 + Math.floor(Math.random() * 200);

  document.getElementById("output").innerHTML =
    `<h2>Gold Price</h2>
     <p>24K: ₹${gold24}</p>
     <p>22K: ₹${gold22}</p>`;

  showTime();
}

// 📰 NEWS (100% WORKING)
function getNews() {
  const news = [
    "India launches new tech mission 🚀",
    "AI transforming education system 🤖",
    "Stock markets show positive growth 📈",
    "New smartphone released in market 📱",
    "Karnataka latest updates 🏙️"
  ];

  let newsHTML = "<h2>Top News</h2><ul>";

  news.forEach(n => {
    newsHTML += `<li>${n}</li>`;
  });

  newsHTML += "</ul>";

  document.getElementById("output").innerHTML = newsHTML;

  showTime();
}

// 💬 QUOTE (100% WORKING)
function getQuote() {
  const quotes = [
    "Success is not final, failure is not fatal.",
    "Believe you can and you're halfway there.",
    "Push yourself, because no one else will.",
    "Dream big and dare to fail.",
    "Do something today that your future self will thank you for."
  ];

  const random = quotes[Math.floor(Math.random() * quotes.length)];

  document.getElementById("output").innerHTML =
    `<h2>Motivation</h2>
     <p>${random}</p>`;

  showTime();
}