document.addEventListener("DOMContentLoaded", () => {
  // Elements
  const welcomeText = document.getElementById("welcomeText");
  const profileIcon = document.getElementById("profileIcon");
  const profileDropdown = document.getElementById("profileDropdown");
  const dpEditProfile = document.getElementById("dpEditProfile");
  const dpSaved = document.getElementById("dpSaved");
  const dpBookings = document.getElementById("dpBookings");
  const dpLogout = document.getElementById("dpLogout");
  const themeToggle = document.getElementById("themeToggle");

  const searchInput = document.getElementById("searchInput");
  const suggestions = document.getElementById("suggestions");
  const resultsGrid = document.getElementById("results");

  const modalEditProfile = document.getElementById("modalEditProfile");
  const modalSaved = document.getElementById("modalSaved");
  const modalBookings = document.getElementById("modalBookings");
  const modalContact = document.getElementById("modalContact");

  const edit_fullname = document.getElementById("edit_fullname");
  const edit_username = document.getElementById("edit_username");
  const edit_password = document.getElementById("edit_password");
  const saveProfileBtn = document.getElementById("saveProfileBtn");

  const savedContainer = document.getElementById("savedContainer");
  const savedEmpty = document.getElementById("savedEmpty");
  const bookingsContainer = document.getElementById("bookingsContainer");
  const bookingsEmpty = document.getElementById("bookingsEmpty");
  const contactUsBtn = document.getElementById("contactUsBtn");

  // Destination dataset (with image filenames in images/)
  const destinations = [
    {id: 'goa',    name: 'Goa',       subtitle: 'Beaches & nightlife',   img:'pictures/goa.jpg'},
    {id: 'paris',  name: 'Paris',     subtitle: 'City of lights',        img:'pictures/paris.jpg'},
    {id: 'dubai',  name: 'Dubai',     subtitle: 'Luxury & skyline',      img:'pictures/dubai.jpg'},
    {id: 'bali',   name: 'Bali',      subtitle: 'Tropical paradise',     img:'pictures/bali.jpg'},
    {id: 'tokyo',  name: 'Tokyo',     subtitle: 'Modern + tradition',    img:'pictures/tokyo.jpg'},
    {id: 'rome',   name: 'Rome',      subtitle: 'History & pasta',       img:'pictures/rome.webp'},
    {id: 'sydney', name: 'Sydney',    subtitle: 'Harbour beauty',        img:'pictures/sydney.jpg'},
  ];

  // ---------- Storage helpers ----------
  const STORAGE_USER = 'airbnbUser';
  const STORAGE_SAVED = 'airbnbSaved';
  const STORAGE_BOOKS = 'airbnbBookings';

  function loadUser(){
    const raw = localStorage.getItem(STORAGE_USER);
    if (!raw) return null;
    try { return JSON.parse(raw); } catch { return null; }
  }
  function saveUser(u){ localStorage.setItem(STORAGE_USER, JSON.stringify(u)); }

  function loadSaved(){ return JSON.parse(localStorage.getItem(STORAGE_SAVED) || '[]'); }
  function saveSaved(arr){ localStorage.setItem(STORAGE_SAVED, JSON.stringify(arr)); }

  function loadBookings(){ return JSON.parse(localStorage.getItem(STORAGE_BOOKS) || '[]'); }
  function saveBookings(arr){ localStorage.setItem(STORAGE_BOOKS, JSON.stringify(arr)); }

  // ---------- ensure logged in ----------
  const user = loadUser();
  if (!user) {
    // no user -> go to login
    window.location.href = 'index.html';
    return;
  }
  welcomeText.textContent = `Welcome back, Velorabnb !`;

  // ---------- ensure modals hidden on load ----------
  [modalEditProfile, modalSaved, modalBookings, modalContact].forEach(m => {
    if (m) m.classList.add('hidden');
  });

  // ---------- profile dropdown ----------
  profileIcon.addEventListener('click', (e) => {
    e.stopPropagation();
    profileDropdown.classList.toggle('hidden');
  });
  document.addEventListener('click', (e) => {
    if (!profileIcon.contains(e.target) && !profileDropdown.contains(e.target)) {
      profileDropdown.classList.add('hidden');
    }
  });

  // ---------- theme toggle ----------
  // default: body.theme-gold already. toggle will switch to theme-rose
  function applyTheme(isRose){
    if (isRose) document.body.classList.replace('theme-gold','theme-rose');
    else document.body.classList.replace('theme-rose','theme-gold');
    localStorage.setItem('airbnbTheme', isRose ? 'rose' : 'gold');
  }
  // load saved theme
  const storedTheme = localStorage.getItem('airbnbTheme') || 'gold';
  if (storedTheme === 'rose') {
    document.body.classList.remove('theme-gold');
    document.body.classList.add('theme-rose');
    themeToggle.checked = true;
  } else {
    document.body.classList.add('theme-gold');
  }
  themeToggle.addEventListener('change', (e) => {
    applyTheme(e.target.checked);
  });

  // ---------- Edit Profile ----------
  dpEditProfile.addEventListener('click', () => {
    profileDropdown.classList.add('hidden');
    edit_fullname.value = user.name || '';
    edit_username.value = user.username || '';
    edit_password.value = user.password || '';
    modalEditProfile.classList.remove('hidden');
  });

  // Close modal helpers (buttons that have data-close)
  document.querySelectorAll('[data-close]').forEach(btn=>{
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-close');
      const node = document.getElementById(target);
      if (node) node.classList.add('hidden');
    });
  });
  // also close modal when clicking outside of box
  document.querySelectorAll('.modal').forEach(mod=>{
    mod.addEventListener('click', (e)=>{
      if (e.target === mod) mod.classList.add('hidden');
    });
  });

  saveProfileBtn.addEventListener('click', ()=>{
    // update stored user and localStorage
    const newName = edit_fullname.value.trim() || user.name;
    const newUser = edit_username.value.trim() || user.username;
    const newPass = edit_password.value.trim() || user.password;
    const updated = Object.assign({}, user, { name:newName, username:newUser, password:newPass });
    saveUser(updated);
    // update welcome text and in-memory user
    welcomeText.textContent = `Welcome back, ${updated.name || updated.username}!`;
    modalEditProfile.classList.add('hidden');
    alert('✅ Profile updated');
  });

  // ---------- Saved & Bookings handlers ----------
  dpSaved.addEventListener('click', () => {
    profileDropdown.classList.add('hidden');
    renderSaved();
    modalSaved.classList.remove('hidden');
  });

  dpBookings.addEventListener('click', () => {
    profileDropdown.classList.add('hidden');
    renderBookings();
    modalBookings.classList.remove('hidden');
  });

  dpLogout.addEventListener('click', () => {
    if (confirm('Are you sure you want to logout?')){
      localStorage.removeItem(STORAGE_USER);
      window.location.href = 'index.html';
    }
  });

  contactUsBtn.addEventListener('click', ()=>{
    modalContact.classList.remove('hidden');
  });

  // ---------- Search suggestions & results rendering ----------
  // show suggestions as you type
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    suggestions.innerHTML = '';
    if (!q) { suggestions.classList.add('hidden'); renderResults(destinations); return; }
    const filt = destinations.filter(d => d.name.toLowerCase().includes(q));
    if (filt.length === 0) {
      suggestions.classList.add('hidden');
    } else {
      filt.forEach(d => {
        const li = document.createElement('li');
        li.textContent = d.name;
        li.addEventListener('click', () => {
          searchInput.value = d.name;
          suggestions.classList.add('hidden');
          // show only matching
          renderResults([d]);
        });
        suggestions.appendChild(li);
      });
      suggestions.classList.remove('hidden');
    }
  });
  // hide suggestions on outside click
  document.addEventListener('click', (e)=>{
    if (!document.querySelector('.search-wrap').contains(e.target)) suggestions.classList.add('hidden');
  });

  // initial render: all destinations
  renderResults(destinations);

  // ---------- render functions ----------
  function renderResults(list){
    resultsGrid.innerHTML = '';
    if (!list || list.length === 0) {
      resultsGrid.innerHTML = `<div class="empty" style="grid-column:1/-1">No destinations found.</div>`;
      return;
    }
    list.forEach(d=>{
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <img src="${d.img}" alt="${d.name}">
        <div class="card-body">
          <div class="card-title">${d.name}</div>
          <div class="card-sub">${d.subtitle}</div>
          <div class="card-actions">
           <button class="btn primary view-btn" data-dest="${d.name}">
           <i class="fa fa-hotel"></i> View Hotels
           </button>
          </div>
        </div>
      `;
      resultsGrid.appendChild(card);
    });
    resultsGrid.querySelectorAll('.view-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const destination = btn.dataset.dest;
    window.location.href = `hotels.html?destination=${encodeURIComponent(destination)}`;
  });
});

    // Attach save/book listeners
    resultsGrid.querySelectorAll('.save-btn').forEach(btn=>{
      btn.addEventListener('click', (e)=>{
        const id = btn.dataset.id;
        saveDestination(id);
        // visual feedback
        btn.textContent = 'Saved';
        btn.disabled = true;
      });
    });
    resultsGrid.querySelectorAll('.book-btn').forEach(btn=>{
      btn.addEventListener('click', (e)=>{
        const id = btn.dataset.id;
        bookDestination(id);
        btn.textContent = 'Booked';
        btn.disabled = true;
      });
    });
  }

  // ---------- saved/book operations ----------
  function saveDestination(id){
    const saved = loadSaved();
    if (saved.find(s=>s.id===id)) return;
    const dest = destinations.find(d=>d.id===id);
    if (!dest) return;
    saved.push(dest);
    saveSaved(saved);
  }
  function bookDestination(id){
    const bookings = loadBookings();
    const dest = destinations.find(d=>d.id===id);
    if (!dest) return;
    const entry = Object.assign({}, dest, { bookedAt: new Date().toISOString() });
    bookings.push(entry);
    saveBookings(bookings);
  }

  function renderSaved(){
    const saved = loadSaved();
    savedContainer.innerHTML = '';
    if (!saved || saved.length === 0){
      savedEmpty.classList.remove('hidden');
      savedContainer.classList.add('hidden');
    } else {
      savedEmpty.classList.add('hidden');
      savedContainer.classList.remove('hidden');
      saved.forEach(s=>{
        const node = document.createElement('div');
        node.className = 'saved-card';
        node.innerHTML = `
          <img src="${s.img}" alt="${s.name}">
          <div class="saved-body">
            <div style="font-weight:700">${s.name}</div>
            <div style="color:var(--muted)">${s.subtitle}</div>
            <div style="margin-top:8px; display:flex; gap:8px;">
              <button class="btn primary open-book" data-id="${s.id}">Book</button>
              <button class="btn ghost remove-saved" data-id="${s.id}">Remove</button>
            </div>
          </div>
        `;
        savedContainer.appendChild(node);
      });
      // listeners inside saved modal
      savedContainer.querySelectorAll('.remove-saved').forEach(b=>{
        b.addEventListener('click', ()=>{
          const id = b.dataset.id;
          const arr = loadSaved().filter(x=>x.id!==id);
          saveSaved(arr);
          renderSaved();
        });
      });
      savedContainer.querySelectorAll('.open-book').forEach(b=>{
        b.addEventListener('click', ()=>{
          const id = b.dataset.id;
          bookDestination(id);
          renderBookings();
          alert('✅ Booking created from saved destination.');
        });
      });
    }
  }

  function renderBookings(){
    const books = loadBookings();
    bookingsContainer.innerHTML = '';
    if (!books || books.length === 0){
      bookingsEmpty.classList.remove('hidden');
      bookingsContainer.classList.add('hidden');
    } else {
      bookingsEmpty.classList.add('hidden');
      bookingsContainer.classList.remove('hidden');
      books.forEach(b=>{
        const node = document.createElement('div');
        node.className = 'saved-card';
        const bookedAt = new Date(b.bookedAt || Date.now()).toLocaleString();
        node.innerHTML = `
          <img src="${b.img}" alt="${b.name}">
          <div class="saved-body">
            <div style="font-weight:700">${b.name}</div>
            <div style="color:var(--muted)">${b.subtitle}</div>
            <div style="font-size:0.85rem; margin-top:8px">Booked: ${bookedAt}</div>
          </div>
        `;
        bookingsContainer.appendChild(node);
      });
    }
  }

  // ---------- initial sync: mark already saved/booked buttons ----------
  function syncButtons(){
    const saved = loadSaved();
    const bookings = loadBookings();
    document.querySelectorAll('.save-btn').forEach(btn=>{
      const id = btn.dataset.id;
      if (saved.find(s=>s.id===id)) { btn.textContent='Saved'; btn.disabled=true; }
    });
    document.querySelectorAll('.book-btn').forEach(btn=>{
      const id = btn.dataset.id;
      if (bookings.find(b=>b.id===id)) { btn.textContent='Booked'; btn.disabled=true; }
    });
  }
  // run after initial render
  setTimeout(syncButtons, 60);

  // ---------- render results on Enter key when focused ----------
  searchInput.addEventListener('keydown', (e)=>{
    if (e.key === 'Enter'){
      e.preventDefault();
      const q = searchInput.value.trim().toLowerCase();
      const match = destinations.filter(d => d.name.toLowerCase().includes(q));
      renderResults(match.length ? match : []);
    }
  })

  if (window.location.pathname.includes("hotels.html")) {
  // Run hotel-page logic here (load hotels dynamically)
} else {
  // Run home-page logic here (search, view hotels, etc.)
}

});

// =============================
// 🌍 VIEW HOTELS NAVIGATION
// =============================
document.querySelectorAll(".view-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const destination = btn.dataset.dest;
    // redirect with destination name in query
    window.location.href = `hotels.html?destination=${encodeURIComponent(destination)}`;
  });
});

const clearAllBtn = document.getElementById("clearAllBtn");

clearAllBtn.onclick = () => {
  if(confirm("Are you sure you want to clear all saved and booked hotels?")) {
    localStorage.removeItem('airbnbBookings');
    localStorage.removeItem('airbnbSaved');

    // Update the page
    renderHotels(filteredHotels);
    renderSaved();

    alert("All bookings and saved hotels have been cleared!");
  }
};
// =============================
// ⭐ MY FEEDBACKS FUNCTIONALITY
// =============================

// Add Feedbacks item to profile dropdown
const dpFeedbacks = document.createElement('button');
dpFeedbacks.className = 'dropdown-item';
dpFeedbacks.innerHTML = `<i class="fa fa-comment-dots"></i> My Feedbacks`;
profileDropdown.insertBefore(dpFeedbacks, profileDropdown.querySelector('.dropdown-divider'));

// Create feedback modal
const modalFeedbacks = document.createElement('div');
modalFeedbacks.className = 'modal hidden';
modalFeedbacks.id = 'modalFeedbacks';
modalFeedbacks.setAttribute('role','dialog');
modalFeedbacks.setAttribute('aria-modal','true');
modalFeedbacks.innerHTML = `
  <div class="modal-box large">
    <button class="modal-close" data-close="modalFeedbacks">&times;</button>
    <h3>My Feedbacks</h3>
    <div id="feedbacksContainer" class="cards"></div>
    <div id="feedbacksEmpty" class="empty">No feedbacks given yet.</div>
  </div>
`;
document.body.appendChild(modalFeedbacks);

const feedbacksContainer = document.getElementById('feedbacksContainer');
const feedbacksEmpty = document.getElementById('feedbacksEmpty');

// Function to save hotel feedback (called from hotels.js)
window.saveHotelFeedback = function(hotelName, rating, comment){
  const currentUser = loadUser();
  if(!currentUser) return;
  const key = `feedbacks_${currentUser.username || currentUser.name}`;
  let arr = JSON.parse(localStorage.getItem(key) || '[]');
  arr.push({ hotelName, rating, comment, date: new Date().toLocaleString() });
  localStorage.setItem(key, JSON.stringify(arr));
};

// Render feedbacks
function renderFeedbacks(){
  const currentUser = loadUser();
  if(!currentUser) return;
  const key = `feedbacks_${currentUser.username || currentUser.name}`;
  const arr = JSON.parse(localStorage.getItem(key) || '[]');

  feedbacksContainer.innerHTML = '';
  if(!arr || arr.length === 0){
    feedbacksEmpty.classList.remove('hidden');
    feedbacksContainer.classList.add('hidden');
  } else {
    feedbacksEmpty.classList.add('hidden');
    feedbacksContainer.classList.remove('hidden');

    arr.forEach(fb=>{
      const node = document.createElement('div');
      node.className = 'saved-card';
      node.innerHTML = `
        <div class="saved-body">
          <div style="font-weight:700">${fb.hotelName}</div>
          <div style="color:var(--muted)">Rating: ${'⭐'.repeat(fb.rating)}</div>
          <div style="margin-top:5px">${fb.comment}</div>
          <div style="font-size:0.75rem; color:var(--muted); margin-top:5px">${fb.date}</div>
        </div>
      `;
      feedbacksContainer.appendChild(node);
    });
  }
}

// Open feedbacks modal
dpFeedbacks.addEventListener('click', () => {
  profileDropdown.classList.add('hidden');
  renderFeedbacks();
  modalFeedbacks.classList.remove('hidden');
});