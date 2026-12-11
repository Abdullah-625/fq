// =========================================================
// EDITABLE CONFIGURATION — Update names, photos, places & dates here
// =========================================================
const SITE_DATA = {
  title: "The 10 Originals",
  subtitle: "Ten friends, countless late nights, and the places we left our mark.",
  footer: "The Squad Archive • Built & Hosted on GitHub",

  // 10 Friends Identity List
  friends: [
    {
      name: "Fardin",
      role: "2305009 / Nortoki • Leader",
      bio: "Always down for a spontaneous midnight tea run.",
      photo: "images/friends/fardin.jpg"
    },
    {
      name: "Riyad",
      role: "2305022 / BP • Founder",
      bio: "The unofficial trip planner and spreadsheet keeper.",
      photo: "images/friends/riyad.jpg"
    },
    {
      name: "Mosabbir",
      role: "2305084 / Mojammel • Luccha",
      bio: "Never misses a group photo or a good joke.",
      photo: "images/friends/mosabbir.jpg"
    },
    {
      name: "Rubaiyet",
      role: "2305007 / Rubs • Masterbator",
      bio: "Brings the playlist and the best stories.",
      photo: "images/friends/rubaiyet.jpg"
    },
    {
      name: "Abdullah",
      role: "2305043 / Choto • Hacker",
      bio: "Always 10 minutes late, always worth the wait.",
      photo: "images/friends/abdullah.jpg"
    },
    {
      name: "Tofayel",
      role: "2305017 / Topper • Generel",
      bio: "The calm voice of reason in every chaotic plan.",
      photo: "images/friends/tofayel.jpg"
    },
    {
      name: "Shovon",
      role: "2305059 / Bhaiya • BBC",
      bio: "Master of last-minute exam prep and snacks.",
      photo: "images/friends/shovon.jpg"
    },
    {
      name: "Tasnim",
      role: "2305051 / Ripa Bhabi • Gay",
      bio: "First to suggest a tour, last to pack.",
      photo: "images/friends/tasnim.jpg"
    },
    {
      name: "Shawon",
      role: "2305027 / Class 4 • General",
      bio: "Keeps the group chat alive at 2 AM.",
      photo: "images/friends/shawon.webp"
    },
    {
      name: "Tamzid",
      role: "2305046 / Nerd • General",
      bio: "Photographer behind half of these memories.",
      photo: "images/friends/tamzid.jpg"
    }
  ],

  // 10 Group Memory Photos with Place & Time
  memories: [
    {
      title: "Condom Distrubution",
      place: "Fossil er Mor",
      time: "December 10, 2026 • 11:30 PM",
      photo: "images/memories/condom.jpg"
    },
    {
      title: "Dhon Shilri Resturent",
      place: "Abidin Park",
      time: "December 4, 2026 • 10:19 AM",
      photo: "images/memories/Dhonsiri.jpg"
    },
    {
      title: "Rainy Afternoon Walk",
      place: "Riverside Promenade",
      time: "July 08, 2024 • 5:10 PM",
      photo: "images/memories/shovonbd.jpg"
    },
    {
      title: "Post-Exam Celebration",
      place: "Downtown Rooftop Cafe",
      time: "September 19, 2024 • 8:00 PM",
      photo: "images/memories/viralbiri.jpg"
    },
    {
      title: "Early Morning Road Trip",
      place: "Highway Viewpoint",
      time: "November 03, 2024 • 6:20 AM",
      photo: "images/memories/ratargul.JPG"
    },
    {
      title: "Winter Bonfire Night",
      place: "Hall Courtyard",
      time: "December 27, 2024 • 10:45 PM",
      photo: "images/memories/sadapator.JPG"
    },
    {
      title: "Annual Group Tour",
      place: "Hilltop Resort",
      time: "February 14, 2025 • 3:40 PM",
      photo: "images/memories/tamzidbd.jpg"
    },
    {
      title: "Sunset by the Water",
      place: "Brahmaputra Riverbank",
      time: "May 11, 2025 • 6:05 PM",
      photo: "images/memories/mujabd.jpg"
    },
    {
      title: "Birthday Surprise",
      place: "Room 304",
      time: "August 29, 2025 • 12:01 AM",
      photo: "images/memories/elec.jpg"
    },
    {
      title: "Full Squad Reunion",
      place: "Main Gate Plaza",
      time: "November 18, 2026 • 5:00 PM",
      photo: "images/memories/memory10.jpg"
    }
  ]
};

// =========================================================
// RENDER ENGINE — No need to edit below unless changing layout
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("site-title").textContent = SITE_DATA.title;
  document.getElementById("site-subtitle").textContent = SITE_DATA.subtitle;
  document.getElementById("footer-text").textContent = SITE_DATA.footer;

  // Render 10 Friends
  const friendsGrid = document.getElementById("friends-grid");
  SITE_DATA.friends.forEach((friend) => {
    const card = document.createElement("article");
    card.className = "friend-card";
    card.innerHTML = `
      <div class="friend-photo-wrap">
        <img src="${friend.photo}" alt="${friend.name}" loading="lazy"
             onerror="this.src='https://placehold.co/400x400/1e293b/94a3b8?text=${encodeURIComponent(friend.name)}'">
      </div>
      <div class="friend-info">
        <h3 class="friend-name">${friend.name}</h3>
        <div class="friend-role">${friend.role}</div>
        <p class="friend-bio">${friend.bio}</p>
      </div>
    `;
    friendsGrid.appendChild(card);
  });

  // Render 10 Memories
  const memoriesGrid = document.getElementById("memories-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxMeta = document.getElementById("lightbox-meta");

  SITE_DATA.memories.forEach((memory) => {
    const card = document.createElement("article");
    card.className = "memory-card";
    card.innerHTML = `
      <div class="memory-photo-wrap">
        <img src="${memory.photo}" alt="${memory.title}" loading="lazy"
             onerror="this.src='https://placehold.co/800x500/1e293b/94a3b8?text=${encodeURIComponent(memory.title)}'">
        <div class="memory-overlay">
          <h3 class="memory-title">${memory.title}</h3>
          <div class="memory-meta">
            <span>📍 ${memory.place}</span>
            <span>🕒 ${memory.time}</span>
          </div>
        </div>
      </div>
    `;

    card.addEventListener("click", () => {
      lightboxImg.src = memory.photo;
      lightboxImg.alt = memory.title;
      lightboxTitle.textContent = memory.title;
      lightboxMeta.textContent = `📍 ${memory.place}  •  🕒 ${memory.time}`;
      lightbox.classList.add("active");
    });

    memoriesGrid.appendChild(card);
  });

  // Lightbox Close Handlers
  document.getElementById("lightbox-close").addEventListener("click", () => {
    lightbox.classList.remove("active");
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("active");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") lightbox.classList.remove("active");
  });
});