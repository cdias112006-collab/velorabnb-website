document.addEventListener("DOMContentLoaded", () => {
  // ---------- THEME PERSISTENCE ----------
  const savedTheme = localStorage.getItem('airbnbTheme') || 'gold';
  document.body.classList.remove('theme-rose','theme-gold');
  document.body.classList.add(savedTheme==='rose'?'theme-rose':'theme-gold');

  // ---------- HOTELS PAGE LOGIC ----------
  const grid = document.getElementById("hotelsGrid");
  const params = new URLSearchParams(window.location.search);
  const currentDest = params.get("destination")?.toLowerCase() || "";

  const STORAGE_BOOKS = 'airbnbBookings';
  const STORAGE_SAVED = 'airbnbSaved';

  function loadBookings() { return JSON.parse(localStorage.getItem(STORAGE_BOOKS)||'[]'); }
  function saveBookings(arr) { localStorage.setItem(STORAGE_BOOKS, JSON.stringify(arr)); }
  function loadSaved() { return JSON.parse(localStorage.getItem(STORAGE_SAVED)||'[]'); }
  function saveSaved(arr) { localStorage.setItem(STORAGE_SAVED, JSON.stringify(arr)); }

  // ---------- MODAL ELEMENTS ----------
  const modal = document.getElementById("bookingModal");
  const closeModal = document.getElementById("closeModal");
  const modalHotelName = document.getElementById("modalHotelName");
  const checkInInput = document.getElementById("checkIn");
  const checkOutInput = document.getElementById("checkOut");
  const guestsInput = document.getElementById("guests");
  const finalPrice = document.getElementById("finalPrice");
  const payBtn = document.getElementById("payBtn");
  const saveBookingBtn = document.getElementById("saveBookingBtn");
  const cancelBtn = document.getElementById("cancelBtn");

  const cardDetails = document.getElementById("cardDetails");

  // Add UPI input dynamically
  let upiInput = document.createElement("div");
  upiInput.className = "form-group";
  upiInput.style.display = "none";
  upiInput.innerHTML = `
    <label>UPI ID:</label>
    <input type="text" id="upiId" placeholder="example@upi">
  `;
  cardDetails.parentNode.insertBefore(upiInput, cardDetails.nextSibling);

  const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]');
  paymentRadios.forEach(radio => {
    radio.addEventListener('change', () => {
      if(radio.value === 'card'){
        cardDetails.style.display = 'block';
        upiInput.style.display = 'none';
      } else {
        cardDetails.style.display = 'none';
        upiInput.style.display = 'block';
      }
    });
  });

  // ---------- HOTELS DATA ----------
   // ---------- LUXURY HOTELS DATA (10 PER PLACE) ----------
const hotels = [

/* ================= GOA ================= */
{name:"The Leela Goa Resort", destination:"goa", location:"Mobor", price:12000, rating:4.9, amenities:["Private Beach","Spa","Pool"], lat:15.1713, lng:73.9443, image:"goa/leela.jpg"},
{name:"St. Regis Goa Resort", destination:"goa", location:"Mobor", price:12500, rating:4.9, amenities:["Butler","Golf","Spa"], lat:15.1721, lng:73.9451, image:"goa/regis.jpg"},
{name:"Taj Fort Aguada Resort & Spa", destination:"goa", location:"Candolim", price:11000, rating:4.8, amenities:["Sea View","Spa","Pool"], lat:15.4989, lng:73.8077, image:"goa/taj.jpg"},
{name:"W Goa", destination:"goa", location:"Vagator", price:10500, rating:4.7, amenities:["Infinity Pool","Sea View"], lat:15.5977, lng:73.7445, image:"goa/wgoa.jpg"},
{name:"Park Hyatt Goa Resort", destination:"goa", location:"Arossim", price:11500, rating:4.8, amenities:["Private Villas","Spa"], lat:15.3291, lng:73.9038, image:"goa/parkhyatt.jpg"},
{name:"Alila Diwa Goa", destination:"goa", location:"Majorda", price:9800, rating:4.6, amenities:["Luxury Suites","Spa"], lat:15.3053, lng:73.9196, image:"goa/alila.jpg"},
{name:"Cidade de Goa IHCL SeleQtions", destination:"goa", location:"Dona Paula", price:9200, rating:4.5, amenities:["Sea View","Fine Dining"], lat:15.4586, lng:73.8071, image:"goa/cidade.jpg"},
{name:"Grand Hyatt Goa", destination:"goa", location:"Bambolim", price:10800, rating:4.7, amenities:["Luxury Spa","Pool"], lat:15.4639, lng:73.8553, image:"goa/grandhyatt.jpg"},
{name:"Azaya Beach Resort", destination:"goa", location:"Benaulim", price:9000, rating:4.5, amenities:["Private Beach","Spa"], lat:15.2634, lng:73.9207, image:"goa/azaya.jpg"},
{name:"ITC Grand Goa", destination:"goa", location:"Arossim", price:10200, rating:4.6, amenities:["Luxury Dining","Pool"], lat:15.3295, lng:73.9029, image:"goa/itc.jpg"},

/* ================= PARIS ================= */
{name:"Ritz Paris", destination:"paris", location:"Place Vendôme", price:950, rating:4.9, amenities:["Michelin Dining","Spa"], lat:48.8686, lng:2.3285, image:"paris/ritz.jpg"},
{name:"Four Seasons Hotel George V", destination:"paris", location:"Champs-Élysées", price:1100, rating:5.0, amenities:["Eiffel View","Luxury Spa"], lat:48.8698, lng:2.3009, image:"paris/four.jpg"},
{name:"Le Meurice", destination:"paris", location:"Tuileries", price:900, rating:4.8, amenities:["Fine Dining","Spa"], lat:48.8656, lng:2.3275, image:"paris/meurice.jpg"},
{name:"Hôtel Plaza Athénée", destination:"paris", location:"Avenue Montaigne", price:980, rating:4.9, amenities:["Eiffel View","Spa"], lat:48.8666, lng:2.3051, image:"paris/athenee.jpg"},
{name:"Mandarin Oriental Paris", destination:"paris", location:"Rue Saint-Honoré", price:920, rating:4.8, amenities:["Luxury Spa","Dining"], lat:48.8661, lng:2.3272, image:"paris/mandarin.jpg"},
{name:"Shangri-La Paris", destination:"paris", location:"Trocadéro", price:1000, rating:4.9, amenities:["Eiffel View","Pool"], lat:48.8638, lng:2.2926, image:"paris/shangri.jpg"},
{name:"Hotel Lutetia", destination:"paris", location:"Saint-Germain", price:870, rating:4.7, amenities:["Luxury Spa","Dining"], lat:48.8519, lng:2.3250, image:"paris/lutetia.jpg"},
{name:"Le Bristol Paris", destination:"paris", location:"Rue du Faubourg", price:960, rating:4.9, amenities:["Michelin Dining","Pool"], lat:48.8718, lng:2.3145, image:"paris/bristol.jpg"},
{name:"Sofitel Paris Le Faubourg", destination:"paris", location:"Concorde", price:780, rating:4.6, amenities:["Luxury Rooms","Spa"], lat:48.8694, lng:2.3170, image:"paris/sofitel.jpg"},
{name:"Maison Albar Champs-Élysées", destination:"paris", location:"Champs-Élysées", price:740, rating:4.5, amenities:["Boutique Luxury"], lat:48.8738, lng:2.2950, image:"paris/maison.jpg"},

/* ================= DUBAI ================= */
{name:"Burj Al Arab Jumeirah", destination:"dubai", location:"Jumeirah", price:1800, rating:5.0, amenities:["Private Butler","Helipad"], lat:25.1412, lng:55.1853, image:"dubai/1.jpg"},
{name:"Atlantis The Palm", destination:"dubai", location:"Palm Jumeirah", price:950, rating:4.9, amenities:["Private Beach","Aquapark"], lat:25.1304, lng:55.1170, image:"dubai/2.jpg"},
{name:"Atlantis The Royal", destination:"dubai", location:"Palm Jumeirah", price:1500, rating:5.0, amenities:["Ultra Luxury","Sky Pool"], lat:25.1306, lng:55.1181, image:"dubai/3.jpg"},
{name:"Armani Hotel Dubai", destination:"dubai", location:"Downtown", price:850, rating:4.8, amenities:["Designer Suites"], lat:25.1972, lng:55.2744, image:"dubai/4.jpg"},
{name:"One&Only The Palm", destination:"dubai", location:"Palm Jumeirah", price:1200, rating:4.9, amenities:["Private Villas","Spa"], lat:25.1319, lng:55.1197, image:"dubai/5.jpg"},
{name:"Jumeirah Al Qasr", destination:"dubai", location:"Madinat Jumeirah", price:900, rating:4.8, amenities:["Luxury Canal Resort"], lat:25.1345, lng:55.1843, image:"dubai/6.jpg"},
{name:"Address Sky View", destination:"dubai", location:"Downtown", price:780, rating:4.7, amenities:["Infinity Pool","Burj View"], lat:25.2048, lng:55.2719, image:"dubai/7.jpg"},
{name:"Palazzo Versace Dubai", destination:"dubai", location:"Al Jaddaf", price:820, rating:4.7, amenities:["Designer Luxury"], lat:25.2302, lng:55.3324, image:"dubai/8.jpg"},
{name:"Bulgari Resort Dubai", destination:"dubai", location:"Jumeirah Bay", price:1400, rating:4.9, amenities:["Private Island"], lat:25.1867, lng:55.2285, image:"dubai/9.jpg"},
{name:"Raffles The Palm", destination:"dubai", location:"Palm Jumeirah", price:1000, rating:4.8, amenities:["Ultra Luxury","Spa"], lat:25.1158, lng:55.1317, image:"dubai/10.jpg"},
    
/* ================= ROME ================= */
{name:"Hotel de Russie", destination:"rome", location:"Via del Babuino", price:950, rating:4.9, amenities:["Luxury Garden","Spa"], lat:41.9099, lng:12.4769, image:"rome/1.jpg"},
{name:"Hassler Roma", destination:"rome", location:"Spanish Steps", price:1100, rating:5.0, amenities:["Panoramic View","Fine Dining"], lat:41.9059, lng:12.4828, image:"rome/2.jpg"},
{name:"Rome Cavalieri Waldorf Astoria", destination:"rome", location:"Monte Mario", price:900, rating:4.8, amenities:["Luxury Spa","City View"], lat:41.9297, lng:12.4473, image:"rome/3.jpg"},
{name:"Hotel Eden", destination:"rome", location:"Via Ludovisi", price:980, rating:4.9, amenities:["Rooftop Dining","Spa"], lat:41.9066, lng:12.4876, image:"rome/4.jpg"},
{name:"Palazzo Manfredi", destination:"rome", location:"Colosseum View", price:1200, rating:5.0, amenities:["Colosseum View","Fine Dining"], lat:41.8902, lng:12.4924, image:"rome/5.jpg"},
{name:"Anantara Palazzo Naiadi", destination:"rome", location:"Piazza della Repubblica", price:880, rating:4.7, amenities:["Rooftop Pool","Spa"], lat:41.9028, lng:12.4956, image:"rome/6.jpg"},
{name:"Hotel Artemide", destination:"rome", location:"Via Nazionale", price:750, rating:4.6, amenities:["Luxury Suites","Spa"], lat:41.8999, lng:12.4964, image:"rome/7.jpg"},
{name:"J.K. Place Roma", destination:"rome", location:"Via di Monte d'Oro", price:970, rating:4.8, amenities:["Boutique Luxury"], lat:41.9071, lng:12.4789, image:"rome/8.jpg"},
{name:"Baglioni Hotel Regina", destination:"rome", location:"Via Veneto", price:860, rating:4.7, amenities:["Luxury Spa","Dining"], lat:41.9060, lng:12.4889, image:"rome/9.jpg"},
{name:"Hotel Splendide Royal", destination:"rome", location:"Via Veneto", price:890, rating:4.8, amenities:["Panoramic Terrace"], lat:41.9070, lng:12.4897, image:"rome/10.jpg"},

/* ================= BALI ================= */
{name:"Four Seasons Resort Bali at Sayan", destination:"bali", location:"Ubud", price:1400, rating:5.0, amenities:["Private Villas","Jungle View"], lat:-8.5069, lng:115.2625, image:"bali/1.jpg"},
{name:"Four Seasons Bali at Jimbaran Bay", destination:"bali", location:"Jimbaran", price:1350, rating:4.9, amenities:["Private Beach","Villas"], lat:-8.7926, lng:115.1610, image:"bali/2.jpg"},
{name:"The St. Regis Bali Resort", destination:"bali", location:"Nusa Dua", price:1500, rating:5.0, amenities:["Lagoon Villas","Butler"], lat:-8.8056, lng:115.2227, image:"bali/3.jpg"},
{name:"Mandapa Ritz-Carlton Reserve", destination:"bali", location:"Ubud", price:1600, rating:5.0, amenities:["Ultra Luxury","Private Villas"], lat:-8.4965, lng:115.2641, image:"bali/4.jpg"},
{name:"Alila Villas Uluwatu", destination:"bali", location:"Uluwatu", price:1450, rating:4.9, amenities:["Cliff Villas","Infinity Pool"], lat:-8.8486, lng:115.1384, image:"bali/5.jpg"},
{name:"Bulgari Resort Bali", destination:"bali", location:"Uluwatu", price:1800, rating:5.0, amenities:["Private Cliff Villas"], lat:-8.8156, lng:115.1380, image:"bali/6.jpg"},
{name:"COMO Shambhala Estate", destination:"bali", location:"Ubud", price:1300, rating:4.8, amenities:["Wellness Retreat"], lat:-8.4927, lng:115.2584, image:"bali/7.jpg"},
{name:"AYANA Resort Bali", destination:"bali", location:"Jimbaran", price:1200, rating:4.7, amenities:["Rock Bar","Private Beach"], lat:-8.7889, lng:115.1602, image:"bali/8.jpg"},
{name:"Viceroy Bali", destination:"bali", location:"Ubud", price:1250, rating:4.8, amenities:["Valley Villas"], lat:-8.4776, lng:115.2894, image:"bali/9.jpg"},
{name:"Six Senses Uluwatu", destination:"bali", location:"Uluwatu", price:1550, rating:4.9, amenities:["Ocean Cliff","Spa"], lat:-8.8305, lng:115.0847, image:"bali/10.jpg"},

/* ================= SYDNEY ================= */
{name:"Park Hyatt Sydney", destination:"sydney", location:"Circular Quay", price:950, rating:4.9, amenities:["Opera House View"], lat:-33.8573, lng:151.2146, image:"sydney/1.jpg"},
{name:"Four Seasons Hotel Sydney", destination:"sydney", location:"Circular Quay", price:880, rating:4.8, amenities:["Harbour View"], lat:-33.8610, lng:151.2103, image:"sydney/2.jpg"},
{name:"Shangri-La Sydney", destination:"sydney", location:"The Rocks", price:820, rating:4.7, amenities:["Sky Lounge","Spa"], lat:-33.8606, lng:151.2094, image:"sydney/3.jpg"},
{name:"Crown Towers Sydney", destination:"sydney", location:"Barangaroo", price:1100, rating:5.0, amenities:["Ultra Luxury","Infinity Pool"], lat:-33.8625, lng:151.2012, image:"sydney/4.jpg"},
{name:"The Langham Sydney", destination:"sydney", location:"Millers Point", price:780, rating:4.6, amenities:["Luxury Spa"], lat:-33.8591, lng:151.2040, image:"sydney/5.jpg"},
{name:"Sofitel Sydney Darling Harbour", destination:"sydney", location:"Darling Harbour", price:850, rating:4.7, amenities:["Infinity Pool"], lat:-33.8748, lng:151.1987, image:"sydney/6.jpg"},
{name:"InterContinental Sydney", destination:"sydney", location:"Circular Quay", price:900, rating:4.8, amenities:["Heritage Luxury"], lat:-33.8618, lng:151.2108, image:"sydney/7.jpg"},
{name:"W Sydney", destination:"sydney", location:"Darling Harbour", price:870, rating:4.6, amenities:["Designer Hotel"], lat:-33.8735, lng:151.1970, image:"sydney/8.jpg"},
{name:"The Fullerton Hotel Sydney", destination:"sydney", location:"CBD", price:760, rating:4.5, amenities:["Heritage Building"], lat:-33.8679, lng:151.2065, image:"sydney/9.jpg"},
{name:"Ovolo Woolloomooloo", destination:"sydney", location:"Woolloomooloo", price:720, rating:4.4, amenities:["Boutique Luxury"], lat:-33.8715, lng:151.2240, image:"sydney10.jpg"},
/* ================= NEW YORK ================= */
{name:"The Plaza Hotel", destination:"ny", location:"Central Park", price:1200, rating:5.0, amenities:["Iconic Luxury","Park View"], lat:40.7644, lng:-73.9747, image:"pictures/ny1.jpg"},
{name:"Four Seasons Hotel New York", destination:"ny", location:"Midtown Manhattan", price:1150, rating:4.9, amenities:["Luxury Spa","City View"], lat:40.7616, lng:-73.9716, image:"pictures/ny2.jpg"},
{name:"The Ritz-Carlton Central Park", destination:"ny", location:"Central Park South", price:1100, rating:4.9, amenities:["Park View","Butler Service"], lat:40.7662, lng:-73.9776, image:"pictures/ny3.jpg"},
{name:"Mandarin Oriental New York", destination:"ny", location:"Columbus Circle", price:1050, rating:4.8, amenities:["Skyline View","Luxury Spa"], lat:40.7680, lng:-73.9835, image:"pictures/ny4.jpg"},
{name:"The St. Regis New York", destination:"ny", location:"Fifth Avenue", price:980, rating:4.8, amenities:["Butler Service","Fine Dining"], lat:40.7587, lng:-73.9763, image:"pictures/ny5.jpg"},
{name:"The Peninsula New York", destination:"ny", location:"Midtown", price:990, rating:4.8, amenities:["Rooftop Bar","Luxury Spa"], lat:40.7615, lng:-73.9750, image:"pictures/ny6.jpg"},
{name:"Baccarat Hotel New York", destination:"ny", location:"Fifth Avenue", price:1250, rating:5.0, amenities:["Ultra Luxury","Crystal Spa"], lat:40.7614, lng:-73.9741, image:"pictures/ny7.jpg"},
{name:"Equinox Hotel Hudson Yards", destination:"ny", location:"Hudson Yards", price:920, rating:4.7, amenities:["Wellness Luxury","Infinity Pool"], lat:40.7538, lng:-74.0027, image:"pictures/ny8.jpg"},
{name:"The Langham New York", destination:"ny", location:"Fifth Avenue", price:890, rating:4.7, amenities:["Luxury Suites"], lat:40.7505, lng:-73.9810, image:"pictures/ny9.jpg"},
{name:"JW Marriott Essex House", destination:"ny", location:"Central Park South", price:870, rating:4.6, amenities:["Park View","Luxury Rooms"], lat:40.7667, lng:-73.9793, image:"pictures/ny10.jpg"},

/* ================= TOKYO ================= */
{name:"Aman Tokyo", destination:"tokyo", location:"Otemachi", price:1300, rating:5.0, amenities:["Ultra Luxury","Skyline Spa"], lat:35.6852, lng:139.7668, image:"tokyo/1.jpg"},
{name:"The Ritz-Carlton Tokyo", destination:"tokyo", location:"Roppongi", price:1150, rating:4.9, amenities:["Panoramic View","Luxury Spa"], lat:35.6654, lng:139.7310, image:"tokyo/2.jpg"},
{name:"Mandarin Oriental Tokyo", destination:"tokyo", location:"Nihonbashi", price:1100, rating:4.9, amenities:["Fine Dining","City View"], lat:35.6841, lng:139.7745, image:"tokyo/3.jpg"},
{name:"The Peninsula Tokyo", destination:"tokyo", location:"Marunouchi", price:1080, rating:4.8, amenities:["Imperial Palace View"], lat:35.6733, lng:139.7588, image:"tokyo/4.jpg"},
{name:"Four Seasons Hotel Tokyo at Otemachi", destination:"tokyo", location:"Otemachi", price:1050, rating:4.8, amenities:["Sky Pool","Luxury Spa"], lat:35.6861, lng:139.7657, image:"tokyo/5.jpg"},
{name:"Four Seasons Hotel Tokyo at Marunouchi", destination:"tokyo", location:"Tokyo Station", price:980, rating:4.7, amenities:["Boutique Luxury"], lat:35.6814, lng:139.7670, image:"tokyo/6.jpg"},
{name:"Park Hyatt Tokyo", destination:"tokyo", location:"Shinjuku", price:950, rating:4.8, amenities:["Iconic Luxury","Skyline View"], lat:35.6850, lng:139.6920, image:"tokyo/7.jpg"},
{name:"HOSHINOYA Tokyo", destination:"tokyo", location:"Otemachi", price:900, rating:4.7, amenities:["Ryokan Luxury","Onsen"], lat:35.6859, lng:139.7662, image:"tokyo/8.jpg"},
{name:"Shangri-La Tokyo", destination:"tokyo", location:"Tokyo Station", price:930, rating:4.6, amenities:["Luxury Suites"], lat:35.6812, lng:139.7671, image:"tokyo/9.jpg"},
{name:"Conrad Tokyo", destination:"tokyo", location:"Shiodome", price:890, rating:4.6, amenities:["Bay View","Luxury Spa"], lat:35.6664, lng:139.7595, image:"tokyo/10.jpg"}
];

  let filteredHotels = hotels.filter(h => h.destination.toLowerCase() === currentDest);

  // Dynamic page title
  const pageTitle = document.getElementById("pageTitle");
  pageTitle.textContent = currentDest.charAt(0).toUpperCase() + currentDest.slice(1);

  // ---------- RENDER HOTELS ----------
  function renderHotels(list){
    grid.innerHTML = '';
    if(!list.length){
      grid.innerHTML = `<div style="text-align:center;color:#999;">No hotels found.</div>`;
      return;
    }

    list.forEach(h => {
      const card = document.createElement('div');
      card.className = 'hotel-card fade-in';
      card.innerHTML = `
        <img src="${h.image}" alt="${h.name}">
        <div class="hotel-info">
          <h3>${h.name}</h3>
          <p>${h.location}</p>
          <p>Price: ${h.priceText || h.price}</p>
          <p>Rating: ${h.rating} ⭐</p>
          <p>Amenities: ${h.amenities.join(', ')}</p>
          <p><a href="https://www.google.com/maps?q=${h.lat},${h.lng}" target="_blank">View on Map</a></p>
          <div class="hotel-bottom">
            <button class="book-btn" data-name="${h.name}">Book</button>
            <button class="save-btn" data-name="${h.name}">Save</button>
          </div>
        </div>
      `;
      grid.appendChild(card);

      // ---------- SAVE BUTTON ----------
      const saveBtn = card.querySelector('.save-btn');
      saveBtn.addEventListener('click', () => {
        const saved = loadSaved();
        if(!saved.find(s=>s.name===h.name)) saved.push(h);
        saveSaved(saved);
        saveBtn.textContent = 'Saved ✓';
        saveBtn.disabled = true;
      });

      // ---------- BOOK BUTTON ----------
      const bookBtn = card.querySelector('.book-btn');
      bookBtn.addEventListener('click', () => {
        modal.style.display = "flex";
        modalHotelName.textContent = h.name;
        guestsInput.value = 1;
        checkInInput.value = '';
        checkOutInput.value = '';
        finalPrice.textContent = `Total Price: ${h.priceText || h.price}`;

        function updatePrice() {
          const checkIn = new Date(checkInInput.value);
          const checkOut = new Date(checkOutInput.value);
          const guests = parseInt(guestsInput.value) || 1;
          if(checkOut > checkIn){
            const nights = Math.ceil((checkOut - checkIn)/(1000*60*60*24));
            finalPrice.textContent = `Total Price: ₹${h.price * nights * guests}`;
          } else {
            finalPrice.textContent = `Total Price: ${h.priceText || h.price}`;
          }
        }

        checkInInput.addEventListener('change', updatePrice);
        checkOutInput.addEventListener('change', updatePrice);
        guestsInput.addEventListener('input', updatePrice);

        payBtn.onclick = () => {
          const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
          if(paymentMethod==='card'){
            const cardName = document.getElementById("cardName").value.trim();
            const cardNumber = document.getElementById("cardNumber").value.trim();
            const expiryMonth = document.getElementById("expiryMonth").value.trim();
            const expiryYear = document.getElementById("expiryYear").value.trim();
            const cvv = document.getElementById("cvv").value.trim();
            if(!cardName||!cardNumber||!expiryMonth||!expiryYear||!cvv){
              alert("Please fill all card details!");
              return;
            }
          } else {
            const upi = document.getElementById("upiId").value.trim();
            if(!upi){
              alert("Please enter UPI ID!");
              return;
            }
          }

          const bookings = loadBookings();
          if(!bookings.find(b=>b.name===h.name)){
            bookings.push({
              ...h,
              checkIn: checkInInput.value,
              checkOut: checkOutInput.value,
              guests: guestsInput.value,
              paymentMethod
            });
            saveBookings(bookings);
          }
          alert(`Booking confirmed for ${h.name} via ${paymentMethod.toUpperCase()}!`);
          modal.style.display = "none";
          bookBtn.textContent = 'Booked';
          bookBtn.disabled = true;
        };

        saveBookingBtn.onclick = () => {
          const saved = loadSaved();
          if(!saved.find(s=>s.name===h.name)) saved.push(h);
          saveSaved(saved);
          saveBookingBtn.textContent = 'Saved ✓';
          saveBookingBtn.disabled = true;
          alert('Hotel saved!');
        };
      });
    });
  }

  closeModal.onclick = () => modal.style.display = "none";
  cancelBtn.onclick = () => modal.style.display = "none";
  window.onclick = e => { if(e.target == modal) modal.style.display = "none"; }

  renderHotels(filteredHotels);

  // ---------- FILTER & SORT ----------
  const priceFilter = document.getElementById("priceFilter");
  const ratingFilter = document.getElementById("ratingFilter");
  const amenitiesFilters = document.querySelectorAll("#amenitiesFilters input");
  const sortFilter = document.getElementById("sortFilter");

  function applyFiltersAndSort() {
    let filtered = hotels.filter(h => h.destination.toLowerCase()===currentDest);

    // Price
    const priceVal = priceFilter.value;
    filtered = filtered.filter(h => {
      if(priceVal==='all') return true;
      const [min,max] = priceVal.split('-').map(Number);
      return h.price >= min && h.price <= (max||Infinity);
    });

    // Rating
    const ratingVal = ratingFilter.value;
    if(ratingVal!=='all') filtered = filtered.filter(h => h.rating >= parseFloat(ratingVal));

    // Amenities
    const selectedAmenities = Array.from(amenitiesFilters).filter(a=>a.checked).map(a=>a.value);
    if(selectedAmenities.length>0){
      filtered = filtered.filter(h => selectedAmenities.every(am => h.amenities.includes(am)));
    }

    // Sort
    if(sortFilter.value==='priceAsc') filtered.sort((a,b)=>a.price-b.price);
    if(sortFilter.value==='priceDesc') filtered.sort((a,b)=>b.price-a.price);
    if(sortFilter.value==='ratingAsc') filtered.sort((a,b)=>a.rating-b.rating);
    if(sortFilter.value==='ratingDesc') filtered.sort((a,b)=>b.rating-a.rating);

    renderHotels(filtered);
  }

  [priceFilter, ratingFilter, ...amenitiesFilters, sortFilter].forEach(el=>{
    el.addEventListener('change', applyFiltersAndSort);
  });
});
// ===== FEEDBACK STAR RATING =====
const stars = document.querySelectorAll("#starRating i");
const ratingInput = document.getElementById("fbRating");

stars.forEach(star => {
  star.addEventListener("click", () => {
    const value = star.dataset.value;
    ratingInput.value = value;

    stars.forEach(s => {
      s.classList.toggle("active", s.dataset.value <= value);
    });
  });
});

// ===== SUBMIT FEEDBACK =====
document.getElementById("submitFeedback").addEventListener("click", () => {
  if (ratingInput.value === "0") {
    alert("Please select a rating");
    return;
  }

  document.getElementById("feedbackSuccess").classList.remove("hidden");

  setTimeout(() => {
    document.getElementById("feedbackModal").style.display = "none";
    document.getElementById("feedbackSuccess").classList.add("hidden");

    // reset
    ratingInput.value = "0";
    document.getElementById("fbComment").value = "";
    stars.forEach(s => s.classList.remove("active"));
  }, 1500);
});
// ===============================
// ⭐ FEEDBACK SYSTEM (SAFE VERSION)
// ===============================

const FEEDBACK_KEY = "hotelFeedback";

// modal refs
const feedbackModal = document.getElementById("feedbackModal");
const closeFeedback = document.getElementById("closeFeedback");
const feedbackHotelTitle = document.getElementById("feedbackHotelTitle");
const fbName = document.getElementById("fbName");
const fbRating = document.getElementById("fbRating");
const fbComment = document.getElementById("fbComment");
const submitFeedback = document.getElementById("submitFeedback");

let currentHotel = null;

function getFeedbackData() {
  return JSON.parse(localStorage.getItem(FEEDBACK_KEY)) || {};
}

function saveFeedbackData(data) {
  localStorage.setItem(FEEDBACK_KEY, JSON.stringify(data));
}

// close modal
closeFeedback.onclick = () => feedbackModal.style.display = "none";
window.addEventListener("click", e => {
  if (e.target === feedbackModal) feedbackModal.style.display = "none";
});

// 🔁 Attach feedback buttons AFTER hotels load
function attachFeedbackButtons() {
  document.querySelectorAll(".hotel-card").forEach(card => {

    // avoid duplicates
    if (card.querySelector(".feedback-btn")) return;

    const hotelName = card.querySelector("h3")?.textContent;
    if (!hotelName) return;

    const btn = document.createElement("button");
    btn.className = "feedback-btn";
    btn.textContent = "Feedback";

    btn.onclick = () => {
      currentHotel = hotelName;
      feedbackHotelTitle.textContent = `Feedback – ${hotelName}`;
      fbName.value = "";
      fbRating.value = "5";
      fbComment.value = "";
      feedbackModal.style.display = "flex";
    };

    card.querySelector(".hotel-bottom").appendChild(btn);

    // show review count
    const feedbackData = getFeedbackData();
    if (feedbackData[hotelName]) {
      const count = document.createElement("div");
      count.className = "feedback-list";
      count.textContent = `⭐ ${feedbackData[hotelName].length} review(s)`;
      card.querySelector(".hotel-info").appendChild(count);
    }
  });
}

// submit
submitFeedback.onclick = () => {
  if (!currentHotel) return;

  const data = getFeedbackData();
  if (!data[currentHotel]) data[currentHotel] = [];

  data[currentHotel].push({
    name: fbName.value || "Anonymous",
    rating: fbRating.value,
    comment: fbComment.value,
    date: new Date().toLocaleString()
  });

  saveFeedbackData(data);
  alert("✅ Feedback submitted");
  feedbackModal.style.display = "none";
};

// ⏱️ Run after DOM + whenever hotels update
setTimeout(attachFeedbackButtons, 500);
