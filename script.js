// ============================================
// WEBSITE UNDANGAN PERNIKAHAN - JAVASCRIPT
// ============================================

// ============ DOM READY ============
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupFormSubmission();
    setupScrollAnimations();
    setupMobileMenu();
}

// ============ MOBILE MENU ============
function setupMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.style.maxHeight = '0';
        });
    });
}

// ============ FORM SUBMISSION ============
function setupFormSubmission() {
    const form = document.getElementById('rsvpForm');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(form);
            const data = {
                nama: formData.get('nama'),
                email: formData.get('email'),
                telepon: formData.get('telepon'),
                jumlah: formData.get('jumlah'),
                kehadiran: formData.get('kehadiran'),
                pesan: formData.get('pesan'),
                tanggal: new Date().toLocaleString('id-ID')
            };

            // Validasi form
            if (!data.nama || !data.email || !data.telepon || !data.jumlah || !data.kehadiran) {
                showAlert('Mohon isi semua kolom yang wajib diisi!', 'error');
                return;
            }

            // Validasi email
            if (!isValidEmail(data.email)) {
                showAlert('Format email tidak valid!', 'error');
                return;
            }

            // Validasi telepon (minimal 9 digit)
            if (!isValidPhone(data.telepon)) {
                showAlert('Format nomor telepon tidak valid!', 'error');
                return;
            }

            // Simpan ke localStorage
            saveRsvpData(data);

            // Tampilkan pesan sukses
            showAlert(
                `Terima kasih ${data.nama}! Konfirmasi kehadiran Anda telah kami terima.`,
                'success'
            );

            // Reset form
            form.reset();

            // Scroll ke atas
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

// ============ VALIDASI EMAIL ============
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ============ VALIDASI TELEPON ============
function isValidPhone(phone) {
    const phoneRegex = /^[\d\-\+\(\)\s]{9,}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// ============ SIMPAN DATA RSVP ============
function saveRsvpData(data) {
    // Ambil data yang sudah ada
    let rsvpList = JSON.parse(localStorage.getItem('rsvpList')) || [];

    // Tambah data baru
    rsvpList.push(data);

    // Simpan ke localStorage
    localStorage.setItem('rsvpList', JSON.stringify(rsvpList));

    console.log('RSVP data saved:', data);
    console.log('Total RSVP:', rsvpList.length);
}

// ============ ALERT CUSTOM ============
function showAlert(message, type = 'info') {
    // Buat elemen alert
    const alert = document.createElement('div');
    alert.className = `custom-alert alert-${type}`;
    alert.innerHTML = `
        <div class="alert-content">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="close-btn">&times;</button>
        </div>
    `;

    // Tambah ke body
    document.body.insertBefore(alert, document.body.firstChild);

    // Auto remove setelah 5 detik
    setTimeout(() => {
        alert.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => alert.remove(), 300);
    }, 5000);
}

// ============ SCROLL ANIMATIONS ============
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe semua elemen yang ingin di-animate
    document.querySelectorAll('.acara-card, .hadiah-item, .story-item, .gallery-item').forEach(el => {
        observer.observe(el);
    });
}

// ============ SMOOTH SCROLL NAVIGATION ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============ COUNTDOWN TIMER ============
function startCountdown(targetDate) {
    const countdownElement = document.getElementById('countdown');
    
    if (!countdownElement) return;

    function updateCountdown() {
        const now = new Date().getTime();
        const timeLeft = new Date(targetDate).getTime() - now;

        if (timeLeft < 0) {
            countdownElement.innerHTML = '<p>Acara telah dimulai!</p>';
            return;
        }

        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

        countdownElement.innerHTML = `
            <div class="countdown-item">
                <span class="countdown-number">${days}</span>
                <span class="countdown-label">Hari</span>
            </div>
            <div class="countdown-item">
                <span class="countdown-number">${hours}</span>
                <span class="countdown-label">Jam</span>
            </div>
            <div class="countdown-item">
                <span class="countdown-number">${minutes}</span>
                <span class="countdown-label">Menit</span>
            </div>
            <div class="countdown-item">
                <span class="countdown-number">${seconds}</span>
                <span class="countdown-label">Detik</span>
            </div>
        `;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Panggil countdown untuk tanggal 15 April 2024
document.addEventListener('DOMContentLoaded', () => {
    startCountdown('2024-04-15T10:00:00');
});

// ============ GALLERY LIGHTBOX ============
function setupGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const src = img.src;
            const alt = img.alt;

            // Buat lightbox
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <button class="lightbox-close">&times;</button>
                    <img src="${src}" alt="${alt}">
                </div>
            `;

            // Tambah ke body
            document.body.appendChild(lightbox);

            // Close button
            lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
                lightbox.remove();
            });

            // Close ketika klik di luar gambar
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    lightbox.remove();
                }
            });
        });
    });
}

// Setup gallery lightbox saat DOM loaded
document.addEventListener('DOMContentLoaded', setupGalleryLightbox);

// ============ SHARE FUNCTIONALITY ============
function shareToSocial(platform) {
    const title = 'Pernikahan Budi & Siti - Silakan Hadiri Acara Kami';
    const url = window.location.href;
    const text = 'Saya diundang untuk menghadiri pernikahan Budi & Siti. Bergabunglah dengan kami!';

    let shareUrl = '';

    switch(platform) {
        case 'whatsapp':
            shareUrl = `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`;
            break;
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
            break;
        case 'telegram':
            shareUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
            break;
    }

    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
}

// ============ PRINT INVITATION ============
function printInvitation() {
    window.print();
}

// ============ COPY TO CLIPBOARD ============
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showAlert('Nomor rekening berhasil disalin!', 'success');
    }).catch(() => {
        showAlert('Gagal menyalin nomor rekening', 'error');
    });
}

// ============ CONSOLE LOG ============
console.log('%c🎊 Selamat Datang di Website Undangan Pernikahan Budi & Siti 🎊', 
    'color: #c41e3a; font-size: 20px; font-weight: bold;');
console.log('%cUndangan digital ini dibuat dengan ❤️ menggunakan HTML, CSS & JavaScript', 
    'color: #d4a574; font-size: 14px;');
