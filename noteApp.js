let noteArr = [];

const addBtn = document.querySelector('.add-btn');
const mainDiv = document.querySelector('.main');
const dataField = document.querySelector('.data-field');
const closeBtn = document.querySelector('.close-btn');
const form = document.querySelector('.form');
const imgURL = document.querySelector('#image-url');
const fullName = document.querySelector('#full-name');
const town = document.querySelector('#home-town');
const purpose = document.querySelector('#purpose');
const stack = document.querySelector('.stack');
const upBtn = document.querySelector('.up-btn');
const downBtn = document.querySelector('.down-btn');

// Show form
addBtn.addEventListener('click', () => {
    mainDiv.style.display = 'none';
    dataField.style.display = 'flex';
});

// Hide form
closeBtn.addEventListener('click', () => {
    dataField.style.display = 'none';
    mainDiv.style.display = 'flex';
});

// Save note to localStorage
const saveToLocalStorage = (note) => {
    const notes = JSON.parse(localStorage.getItem('notes')) || [];
    notes.push(note);
    localStorage.setItem('notes', JSON.stringify(notes));
}

// Create and render a card element
const createCard = (note) => {
    const card = document.createElement('article');
    card.classList.add('card');

    const profileDiv = document.createElement('div');
    profileDiv.classList.add('profile');
    const profileImg = document.createElement('img');
    profileImg.src = note?.img;
    profileImg.alt = "Profile Picture";
    profileDiv.appendChild(profileImg);

    const nameDiv = document.createElement('div');
    nameDiv.classList.add('name');
    const h3 = document.createElement('h3');
    h3.textContent = note?.noteName;
    nameDiv.appendChild(h3);

    const addressDiv = document.createElement('div');
    addressDiv.classList.add('address');
    addressDiv.innerHTML = `<p>HomeTown:</p><p>${note.homeTown}</p>`;

    const bookingDiv = document.createElement('div');
    bookingDiv.classList.add('booking');
    bookingDiv.innerHTML = `<p>Purpose:</p><p>${note.purposeData}</p>`;

    const contactDiv = document.createElement('div');
    contactDiv.classList.add('contact');
    contactDiv.innerHTML = `<button class="call">Call</button><button class="message">Message</button>`;

    card.append(profileDiv, nameDiv, addressDiv, bookingDiv, contactDiv);
    return card;
}

// Render all notes
const showNotes = () => {
    stack.innerHTML = ''; // Clear existing cards
    const notes = JSON.parse(localStorage.getItem('notes')) || [];
    notes.forEach(note => stack.appendChild(createCard(note)));
    updateStack();
}

// Stack update logic (top 3 cards visible)
const updateStack = () => {
    const cards = stack.querySelectorAll('.card');
    const maxVisible = 3;

    cards.forEach((card, index) => {
        if (index < maxVisible) {
            card.style.display = 'block';
            card.style.zIndex = maxVisible - index;
            card.style.transform = `translateY(${index * 15}px) scale(${1 - index * 0.05})`;
            card.style.opacity = `${1 - index * 0.2}`;
        } else {
            card.style.display = 'none';
        }
    });
}

// Form submission
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const newNote = {
        img: imgURL.value,
        noteName: fullName.value,
        homeTown: town.value,
        purposeData: purpose.value,
        category: document.querySelector('input[name="category"]:checked').value
    };

    saveToLocalStorage(newNote);
    form.reset();
    dataField.style.display = 'none';
    mainDiv.style.display = 'flex';
    showNotes();
});

// Up / Down stack buttons
upBtn.addEventListener('click', () => {
    const firstChild = stack.firstElementChild;
    if (firstChild) {
        stack.append(firstChild);
        updateStack();
    }
});

downBtn.addEventListener('click', () => {
    const lastChild = stack.lastElementChild;
    if (lastChild) {
        stack.insertBefore(lastChild, stack.firstElementChild);
        updateStack();
    }
});

// Initialize
showNotes();