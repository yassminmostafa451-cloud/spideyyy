// =========================================
//  DATA
// =========================================

const messages = [
    "Hi spidey. ",
    "Welcome back.🤍 ",
    "I miss you more than you can imagine.",
    "I wanted to make something special just for you.",
    "So every time you open it…",
    "You remember how loved you are.🤍"
];

const galleryData = [
    { image: 'images/photo1.jpg', me: 'jesyy', date: '11/07/2026', add: 'Clay date', mate: 'SPIDEY' },
    { image: 'images/photo2.jpg', me: 'jessy', date: '04/07/2026', add: 'Bowling', mate: 'SPIDEY' },
    { image: 'images/photo3.jpg', me: 'jessy', date: '12/07/2026', add: 'last date before✈️', mate: 'SPIDEY' },
    { image: 'images/photo4.jpg', me: 'jessy', date: '17/06/2026', add: 'First date', mate: 'SPIDEY' },
    { image: 'images/photo5.jpg', me: 'jessy', date: '26/06/2026', add: 'Nailssss', mate: 'SPIDEY' },
    { image: 'images/photo6.jpg', me: 'jessy', date: '28/06/2026', add: 'The day i realized i was with the right person.', mate: 'SPIDEY' }
];

const reasons = [
    "I love how passionate you get when you talk about something you truly love. It makes you look so alive.",
    "I love the way you care for people. Seeing how dedicated you are to becoming a surgeon makes me admire you even more.",
    "I love that I can be my real self around you, even when I'm acting like a nine-year-old kid.",
    "I love your smile because it can make my whole day better without you even realizing it.",
    "I love the little random conversations we have. Somehow, they always become my favorite moments.",
    "I love how safe and comfortable I feel when things are good between us.",
    "I love the way you look when you wear your glasses. I honestly think you look incredibly attractive.",
    "I love that being with you makes even ordinary moments feel special.",
    "I love how ambitious you are and how hard you work for the future you dream of. It inspires me.",
    "I love you because, despite everything we've been through, my heart still chooses you every single day.❤️"
];

// =========================================
//  INIT
// =========================================
let currentSlide = 0;
let currentPage = 1;
const totalPages = 8;

// Floating Hearts
function createHearts() {
    const container = document.getElementById('heartsBg');
    const symbols = ['❤️', '♥️', '💕', '💗'];
    for (let i = 0; i < 25; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-float';
        heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 10 + 8) + 'px';
        heart.style.animationDuration = (Math.random() * 14 + 10) + 's';
        heart.style.animationDelay = (Math.random() * 12) + 's';
        container.appendChild(heart);
    }
}
createHearts();

// Auto redirect from splash
window.addEventListener('DOMContentLoaded', () => {
    showPage(1);
    setTimeout(() => goToPage(2), 2500);
});

// =========================================
//  NAVIGATION
// =========================================
function goToPage(num) {
    if (num < 1 || num > 8 && num !== 65) return;
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById('page' + num);
    if (target) target.classList.add('active');
    currentPage = num;

    if (num === 3) renderMessages();
    if (num === 4) renderGallery();
    if (num === 5) renderReasons();
    if (num === 6) startCountdown();
}

function showPage(num) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById('page' + num);
    if (target) target.classList.add('active');
    currentPage = num;
}

// =========================================
//  PAGE 2: OPEN BUTTON
// =========================================
document.addEventListener('click', function(e) {
    const bubble = document.getElementById('openBubble');
    if (bubble && bubble.contains(e.target)) {
        bubble.classList.add('clicked');
    }
});

// =========================================
//  PAGE 3: MESSAGES
// =========================================
let messagesShown = false;
function renderMessages() {
    if (messagesShown) return;
    messagesShown = true;

    const container = document.getElementById('messagesContainer');
    container.innerHTML = '';

    messages.forEach((msg, index) => {
        const bubble = document.createElement('div');
        bubble.className = 'message-bubble';
        bubble.textContent = msg;
        container.appendChild(bubble);

        setTimeout(() => {
            bubble.classList.add('show');
        }, (index + 1) * 1500);
    });

    const totalDelay = messages.length * 1500 + 500;
    setTimeout(() => {
        document.getElementById('continueBtn1').style.display = 'inline-block';
    }, totalDelay);
}

// =========================================
//  PAGE 4: GALLERY (Swipe + Arrows)
// =========================================
let galleryRendered = false;
function renderGallery() {
    if (galleryRendered) return;
    galleryRendered = true;

    const wrapper = document.getElementById('galleryWrapper');
    wrapper.innerHTML = '';

    galleryData.forEach((item, index) => {
        const slide = document.createElement('div');
        slide.className = 'gallery-slide';
        slide.innerHTML = `
            <img src="${item.image}" alt="Memory ${index+1}" onerror="this.src='https://via.placeholder.com/400x300/1a1a2e/ffb6c1?text=📸+${index+1}'" />
            <div class="gallery-info">
                <div><span>ME:</span> ${item.me}</div>
                <div><span>DATE:</span> ${item.date}</div>
                <div><span>ADD:</span> ${item.add}</div>
                <div><span>MATE:</span> ${item.mate}</div>
            </div>
        `;
        wrapper.appendChild(slide);
    });

    // Add arrows
    const container = document.getElementById('galleryContainer');
    const oldLeft = container.querySelector('.gallery-arrow-left');
    const oldRight = container.querySelector('.gallery-arrow-right');
    if (oldLeft) oldLeft.remove();
    if (oldRight) oldRight.remove();

    const leftArrow = document.createElement('button');
    leftArrow.className = 'gallery-arrow-left';
    leftArrow.innerHTML = '‹';
    leftArrow.onclick = prevSlide;

    const rightArrow = document.createElement('button');
    rightArrow.className = 'gallery-arrow-right';
    rightArrow.innerHTML = '›';
    rightArrow.onclick = nextSlide;

    container.appendChild(leftArrow);
    container.appendChild(rightArrow);

    updateGallery();
    document.getElementById('continueBtn2').style.display = 'none';
}

function updateGallery() {
    const wrapper = document.getElementById('galleryWrapper');
    wrapper.style.transform = `translateX(-${currentSlide * 100}%)`;

    if (currentSlide === galleryData.length - 1) {
        document.getElementById('continueBtn2').style.display = 'inline-block';
    } else {
        document.getElementById('continueBtn2').style.display = 'none';
    }
}

function nextSlide() {
    if (currentSlide < galleryData.length - 1) {
        currentSlide++;
        updateGallery();
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updateGallery();
    }
}

// Swipe support
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    if (currentPage !== 4) return;
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    if (currentPage !== 4) return;
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 30) {
        if (diff > 0) nextSlide();
        else prevSlide();
    }
});

// =========================================
//  PAGE 5: REASONS
// =========================================
let reasonsRendered = false;
function renderReasons() {
    if (reasonsRendered) return;
    reasonsRendered = true;

    const container = document.getElementById('reasonsContainer');
    container.innerHTML = '';
    reasons.forEach((reason, index) => {
        const div = document.createElement('div');
        div.className = 'reason-item';
        div.innerHTML = `<span class="num">${index+1}.</span> ${reason}`;
        container.appendChild(div);
    });
}

// =========================================
//  PAGE 6: COUNTDOWN
// =========================================
let countdownInterval = null;
function startCountdown() {
    if (countdownInterval) return;

    const startDate = new Date('2026-06-16T00:00:00');

    function update() {
        const now = new Date();
        let diff = now - startDate;
        if (diff < 0) diff = 0;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const years = Math.floor(days / 365);
        const remainingDays = days % 365;
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

        document.getElementById('days').textContent = remainingDays;
        document.getElementById('years').textContent = years;
        document.getElementById('hours').textContent = hours;
    }

    update();
    countdownInterval = setInterval(update, 60000);
}

// =========================================
//  SPOTIFY SONG
// =========================================
let songOpenedFlag = false;

function songOpened() {
    songOpenedFlag = true;
    setTimeout(() => {
        const btn = document.getElementById('continueAfterSong');
        if (btn) btn.style.display = 'inline-block';
    }, 2000);
}