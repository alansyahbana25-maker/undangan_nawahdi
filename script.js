// Initialize AOS
AOS.init({
    once: true,
    offset: 50,
    duration: 1000
});

// Setup Guest Name from URL
const urlParams = new URLSearchParams(window.location.search);
const guestName = urlParams.get('to') || 'Tamu Undangan';
document.getElementById('guest-name').innerText = guestName;

// Cover & Audio Logic
const btnOpen = document.getElementById('open-invitation');
const cover = document.getElementById('cover');
const mainContent = document.getElementById('main-content');
const audio = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
const musicIcon = musicBtn.querySelector('i');
let isPlaying = false;

btnOpen.addEventListener('click', () => {
    // Hide cover with animation
    cover.classList.add('cover-up');
    
    setTimeout(() => {
        cover.style.display = 'none';
        mainContent.classList.remove('hidden');
        AOS.refresh();
        window.scrollTo(0, 0);
    }, 1000);

    // Play music
    playAudio();
    musicBtn.classList.remove('hide');
});

function playAudio() {
    audio.play().then(() => {
        isPlaying = true;
        musicIcon.classList.add('fa-spin');
        musicIcon.classList.remove('fa-pause');
        musicIcon.classList.add('fa-compact-disc');
    }).catch(err => console.log("Audio play blocked by browser:", err));
}

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        audio.pause();
        musicIcon.classList.remove('fa-spin');
        musicIcon.classList.remove('fa-compact-disc');
        musicIcon.classList.add('fa-pause');
    } else {
        playAudio();
    }
    isPlaying = !isPlaying;
});

// Countdown Timer
const countdownDate = new Date("Aug 20, 2026 08:00:00").getTime();

const x = setInterval(function() {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("cd-days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("cd-hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("cd-minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("cd-seconds").innerText = seconds < 10 ? "0" + seconds : seconds;

    if (distance < 0) {
        clearInterval(x);
        document.querySelector(".countdown-container").innerHTML = "<h3 class='text-center w-100 mt-3'>Acara Sedang Berlangsung</h3>";
    }
}, 1000);

// Copy Text Function
function copyText(elementId, btnElement) {
    const textToCopy = document.getElementById(elementId).innerText;
    
    navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = btnElement.innerHTML;
        btnElement.innerHTML = '<i class="fas fa-check"></i> Berhasil Disalin';
        setTimeout(() => {
            btnElement.innerHTML = originalText;
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}

// Lightbox Logic
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

function openLightbox(imgElement) {
    lightbox.style.display = "block";
    lightboxImg.src = imgElement.src;
}

function closeLightbox() {
    lightbox.style.display = "none";
}

// RSVP & Guestbook
const rsvpForm = document.getElementById('rsvp-form');
const messagesContainer = document.getElementById('messages-container');

// Load messages from local storage on load
let messages = JSON.parse(localStorage.getItem('wedding_messages')) || [];

function renderMessages() {
    messagesContainer.innerHTML = '';
    
    if (messages.length === 0) {
        messagesContainer.innerHTML = '<p class="text-center text-muted">Belum ada ucapan. Jadilah yang pertama!</p>';
        return;
    }

    messages.slice().reverse().forEach(msg => {
        const div = document.createElement('div');
        div.className = 'message-card';
        div.innerHTML = `
            <div class="message-header">
                <span class="message-name">${msg.name} ${msg.guests > 1 ? `(+${msg.guests-1})` : ''}</span>
                <span class="message-attendance">${msg.attendance}</span>
            </div>
            <p class="message-text">${msg.message}</p>
            <small style="font-size:0.7rem; color:#888;">${msg.date}</small>
        `;
        messagesContainer.appendChild(div);
    });
}

// Initial render
renderMessages();

rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('form-name').value;
    const attendance = document.getElementById('form-attendance').value;
    const guests = document.getElementById('form-guests').value;
    const message = document.getElementById('form-message').value;
    
    const date = new Date().toLocaleDateString('id-ID', {
        year: 'numeric', month: 'long', day: 'numeric',
        hour: '2-digit', minute:'2-digit'
    });

    const newMessage = { name, attendance, guests, message, date };
    
    messages.push(newMessage);
    localStorage.setItem('wedding_messages', JSON.stringify(messages));
    
    renderMessages();
    rsvpForm.reset();

    // SweetAlert Success
    Swal.fire({
        icon: 'success',
        title: 'Terima Kasih!',
        text: 'Ucapan & konfirmasi kehadiran Anda telah tersimpan.',
        confirmButtonColor: '#b5838d'
    });
});

// Share Buttons
function shareToWA() {
    const text = `Kepada Yth. ${guestName}\n\nTanpa mengurangi rasa hormat, kami mengundang Anda untuk hadir di acara pernikahan kami.\n\nBuka undangan digital: ${window.location.href}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`);
}

function shareToFB() {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`);
}

function copyUrl() {
    navigator.clipboard.writeText(window.location.href).then(() => {
        Swal.fire({
            icon: 'success',
            title: 'Link Disalin',
            text: 'Tautan undangan berhasil disalin ke clipboard!',
            timer: 1500,
            showConfirmButton: false
        });
    });
}
