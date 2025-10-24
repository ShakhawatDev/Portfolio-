

function loadSection(id, file) {
    fetch(file)
        .then(res => {
            if(!res.ok){
                throw new Error(`Network Response is not ok:${file}`)
            }
           return res.text()
        })
        .then(data => {
            document.getElementById(id).innerHTML = data;
           
        })           
        .catch(err => {
            console.error('Error loading section:', err)
            document.getElementById(id).innerHTML = `<p class = "text-red-500 bg-red-100 p-4> Fail to load section: ${file}</p>`
        });
}

loadSection("header", "header.html");
loadSection("farming", "farming.html");
loadSection("crop", "crop.html");
loadSection("contact", "contact.html");
loadSection("dtls", "CropCardDtls.html");
loadSection("AgroGpt", "AgroGpt.html");


// agrogpt

// script.js
const cardsContainer = document.getElementById('cardsContainer');
const template = document.getElementById('cardTemplate');
const detailSection = document.getElementById('detailSection');
const detailImage = document.getElementById('detailImage');
const detailTitle = document.getElementById('detailTitle');
const detailText = document.getElementById('detailText');
const detailCategory = document.getElementById('detailCategory');
const backBtn = document.getElementById('backBtn');

const searchInput = document.getElementById('search');
const filterSelect = document.getElementById('filter');

let cardsData = [];

// Load JSON data and render cards
async function loadCards() {
  try {
    const res = await fetch("./cards.json");
    cardsData = await res.json();
    renderCards(cardsData);
  } catch (err) {
    console.error('Failed to load cards:', err);
    cardsContainer.innerHTML = '<p class="text-red-500">Failed to load cards.</p>';
  }
}

function renderCards(list) {
  cardsContainer.innerHTML = ''; // clear
  if (!list.length) {
    cardsContainer.innerHTML = '<p class="text-gray-500">No results</p>';
    return;
  }

  list.forEach(item => {
    const clone = template.content.cloneNode(true);
    const card = clone.querySelector('.card');
    clone.querySelector('img').src = item.image;
    clone.querySelector('.card-title').textContent = item.title;
    clone.querySelector('.card-summary').textContent = item.summary;
    clone.querySelector('.card-category').textContent = item.category;

    // click on whole card or view button
    card.addEventListener('click', () => showDetail(item));
    const viewBtn = clone.querySelector('.view-details');
    viewBtn.addEventListener('click', (e) => { e.stopPropagation(); showDetail(item); });

    cardsContainer.appendChild(clone);
  });
}

function showDetail(item) {
  // populate detail section & scroll to it
  detailImage.src = item.image;
  detailTitle.textContent = item.title;
  detailText.textContent = item.detail;
  detailCategory.textContent = item.category;
  detailSection.classList.remove('hidden');
  detailSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  // optionally hide cards
  // cardsContainer.style.display = 'none';
}

backBtn.addEventListener('click', () => {
  // hide details and show cards
  detailSection.classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // cardsContainer.style.display = '';
});

// SEARCH & FILTER
searchInput.addEventListener('input', applyFilters);
filterSelect.addEventListener('change', applyFilters);

function applyFilters() {
  const q = searchInput.value.trim().toLowerCase();
  const category = filterSelect.value;

  const filtered = cardsData.filter(item => {
    const matchesQ = item.title.toLowerCase().includes(q) || item.summary.toLowerCase().includes(q);
    const matchesCat = category ? item.category === category : true;
    return matchesQ && matchesCat;
  });

  renderCards(filtered);
}

// init
loadCards();
