// 1️⃣ Retrieve user type
let userType = localStorage.getItem("userType") || "individual"; // default for testing

// 2️⃣ Select key elements
const profileTitle = document.getElementById("profile-title");
const profileName = document.getElementById("profile-name");
const profilePicture = document.getElementById("profile-picture");
const profileEmail = document.getElementById("profile-email");
const profileLocation = document.getElementById("profile-location");
const profileQuote = document.getElementById("profile-quote");
const stats = document.getElementById("stats");
const nav = document.getElementById("profileNav");
const main = document.getElementById("content");

// 3️⃣ Dummy data
const dummyIndividual = {
  fullname: "Stephan A.",
  email: "stephan.a@example.com",
  location: "Algiers, Algeria",
  quote: "Creating beauty and harmony through sharing.",
  stats: { items: 12, active: 5, completed: 20 },
  items: ["Handmade Bracelet", "Vintage Bag", "Decorative Mug"],
  pending: ["Scarf - Waiting approval", "Painting - Pending"],
  history: ["Candle Set", "Wool Scarf"],
};

const dummyCompany = {
  fullname: "EcoTrade Ltd.",
  email: "contact@ecotrade.com",
  location: "Oran, Algeria",
  quote: "We make sustainability simple.",
  stats: { items: 18, sold: 45 },
  items: ["Bamboo Cutlery Set", "Reusable Tote Bags", "Organic Soaps"],
  sold: ["Bulk Tote Sale", "Soap Shipment"],
};

// 4️⃣ Load correct data
const data = userType === "company" ? dummyCompany : dummyIndividual;

// Fill top info
profileTitle.textContent = userType === "company" ? "Company Profile" : "Individual Profile";
profileName.textContent = data.fullname;
profileEmail.textContent = data.email;
profileLocation.innerHTML = `<i class="fa-solid fa-location-dot"></i>${data.location}`;
profileQuote.textContent = `"${data.quote}"`;
profilePicture.src = "https://cdn-icons-png.flaticon.com/512/847/847969.png";

// Fill stats
if (userType === "individual") {
  stats.innerHTML = `
    <div class="stat"><h3>${data.stats.items}</h3><p>Items</p></div>
    <div class="stat"><h3>${data.stats.active}</h3><p>Active Swaps</p></div>
    <div class="stat"><h3>${data.stats.completed}</h3><p>Completed Swaps</p></div>
  `;
} else {
  stats.innerHTML = `
    <div class="stat"><h3>${data.stats.items}</h3><p>Items</p></div>
    <div class="stat"><h3>${data.stats.sold}</h3><p>Items Sold</p></div>
  `;
}

// 5️⃣ Build navigation + sections dynamically
if (userType === "individual") {
  nav.innerHTML = `
    <button class="nav-btn active" data-section="items-section">My Items</button>
    <button class="nav-btn" data-section="pending-section">Appending Items</button>
    <button class="nav-btn" data-section="history-section">History</button>
  `;

  main.innerHTML = `
    <section id="items-section" class="section active-section">
      <h3>My Items <button class="add-item-btn">+</button></h3>
      <div class="items">${data.items.map(i => `<div class="item">${i}</div>`).join("")}</div>
    </section>

    <section id="pending-section" class="section">
      <h3>Appending Items</h3>
      <div class="items">${data.pending.map(p => `<div class="item">${p}</div>`).join("")}</div>
    </section>

    <section id="history-section" class="section">
      <h3>History</h3>
      <div class="items">${data.history.map(h => `<div class="item">${h}</div>`).join("")}</div>
    </section>
  `;
} else {
  nav.innerHTML = `
    <button class="nav-btn active" data-section="items-section">Company Items</button>
    <button class="nav-btn" data-section="sold-section">Sold Items</button>
  `;

  main.innerHTML = `
    <section id="items-section" class="section active-section">
      <h3>Company Items <button class="add-item-btn">+</button></h3>
      <div class="items">${data.items.map(i => `<div class="item">${i}</div>`).join("")}</div>
    </section>

    <section id="sold-section" class="section">
      <h3>Sold Items</h3>
      <div class="items">${data.sold.map(s => `<div class="item">${s}</div>`).join("")}</div>
    </section>
  `;
}

// 6️⃣ Navigation logic
const navButtons = document.querySelectorAll(".nav-btn");
const contentSections = document.querySelectorAll(".section");

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    navButtons.forEach(b => b.classList.remove("active"));
    contentSections.forEach(s => s.classList.remove("active-section"));

    btn.classList.add("active");
    const target = btn.getAttribute("data-section");
    document.getElementById(target).classList.add("active-section");
  });
});

// Add-item button logic (with popup)
const popupOverlay = document.getElementById("add-item-popup");
const cancelPopup = document.getElementById("cancel-popup");
const addItemForm = document.getElementById("add-item-form");

document.addEventListener("click", e => {
  // Open popup when + clicked
  if (e.target.classList.contains("add-item-btn")) {
    popupOverlay.style.display = "flex";
  }
});

// Close popup
cancelPopup.addEventListener("click", () => {
  popupOverlay.style.display = "none";
  addItemForm.reset();
});

// Form submission
/*addItemForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("item-name").value;
  const desc = document.getElementById("item-description").value;
  const img = document.getElementById("item-image").value;

  const myItems = document.getElementById("myitems");
  const newItem = document.createElement("div");
  newItem.classList.add("item");
  newItem.innerHTML = `
    <strong>${name}</strong><br>
    <small>${desc}</small>
    ${img ? `<br><img src="${img}" alt="${name}" style="width:80px;margin-top:5px;border-radius:8px;">` : ""}
  `;
  myItems.appendChild(newItem);

  popupOverlay.style.display = "none";
  addItemForm.reset();
});*/


































// 5️⃣ Fill tab content
/*const sections = {
  "profile-section": `
    <h3>${userType === "company" ? "Company Information" : "Profile Overview"}</h3>
    <div class="profile-details">
      <div class="detail"><span class="label">Full Name:</span> <span class="value">${data.fullname}</span></div>
      <div class="detail"><span class="label">Email:</span> <span class="value">${data.email}</span></div>
      <div class="detail"><span class="label">Location:</span> <span class="value">${data.location}</span></div>
      <div class="detail"><span class="label">Description:</span> <span class="value">${data.quote}</span></div>
    </div>
  `,
  "items-section": `
    <h3>${userType === "company" ? "Company Items for Sale" : "My Items"}     
      <button class="add-item-btn">+</button>
    </h3>
    <div class="items">${data.items.map(i => `<div class="item">${i}</div>`).join("")}</div>
  `,
  "history-section": `
    <h3>${userType === "company" ? "Sold Items" : "Swap History"}</h3>
    <div class="items">${data.history.map(h => `<div class="item">${h}</div>`).join("")}</div>
  `,
  "settings-section": `
    <h3>Settings</h3>
    <p>Manage your account preferences, privacy, and notifications.</p>
  `
};

// Insert default section content
Object.keys(sections).forEach(id => {
  document.getElementById(id).innerHTML = sections[id];
});

// 6️⃣ Navigation Logic
const navButtons = document.querySelectorAll(".nav-btn");
const contentSections = document.querySelectorAll(".section");

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    navButtons.forEach(b => b.classList.remove("active"));
    contentSections.forEach(s => s.classList.remove("active-section"));

    btn.classList.add("active");
    const target = btn.getAttribute("data-section");
    document.getElementById(target).classList.add("active-section");
  });
});

// Add-item button logic (with popup)
const popupOverlay = document.getElementById("add-item-popup");
const cancelPopup = document.getElementById("cancel-popup");
const addItemForm = document.getElementById("add-item-form");

document.addEventListener("click", e => {
  // Open popup when + clicked
  if (e.target.classList.contains("add-item-btn")) {
    popupOverlay.style.display = "flex";
  }
});

// Close popup
cancelPopup.addEventListener("click", () => {
  popupOverlay.style.display = "none";
  addItemForm.reset();
});*/

