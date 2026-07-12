// Menunggu halaman web sepenuhnya termuat
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Animasi Masuk (Fade-in) saat website dibuka
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateX(-50px)';
    heroContent.style.transition = 'all 1s ease-out';
    
    heroImage.style.opacity = '0';
    heroImage.style.transform = 'scale(0.9)';
    heroImage.style.transition = 'all 1.2s ease-out';

    setTimeout(() => {
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateX(0)';
    }, 200);

    setTimeout(() => {
        heroImage.style.opacity = '1';
        heroImage.style.transform = 'scale(1)';
    }, 400);


    // 2. Efek Interaktif Mengikuti Gerakan Mouse pada Karakter (Parallax Ringan)
    const character = document.querySelector('.character-img');
    
    if(character) {
        document.addEventListener('mousemove', (e) => {
            // Menghitung posisi koordinat mouse
            const xAxis = (window.innerWidth / 2 - e.pageX) / 45;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 45;
            
            // Gambar karakter akan sedikit miring mengikuti arah mouse
            character.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });

        // Mengembalikan posisi semula saat mouse meninggalkan layar
        document.addEventListener('mouseleave', () => {
            character.style.transform = `rotateY(0deg) rotateX(0deg)`;
            character.style.transition = 'all 0.5s ease';
        });
    }
});

// 4. Efek Interaktif Pulse Lingkaran Glow di Section Skill
    const skillCircle = document.querySelector('.skills-glow-circle');
    if(skillCircle) {
        let scale = 1;
        let growing = true;
        
        setInterval(() => {
            if(growing) {
                scale += 0.005;
                if(scale >= 1.05) growing = false;
            } else {
                scale -= 0.005;
                if(scale <= 0.95) growing = true;
            }
            skillCircle.style.transform = `scale(${scale})`;
        }, 50);
    }

    // 5. Efek Hover Dinamis Kartu Core Skill Kiri
    const coreCards = document.querySelectorAll('.core-skill-card');
    coreCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const line = card.querySelector('.pointer-line');
            if(line) line.style.width = '35px'; // Memperpanjang garis indikator laser
        });
        card.addEventListener('mouseleave', () => {
            const line = card.querySelector('.pointer-line');
            if(line) line.style.width = '20px'; // Kembalikan ke ukuran semula
        });
    });

    // 6. Animasi Interaktif Glitch Cahaya pada Kartu Exp saat di-Hover
    const expCards = document.querySelectorAll('.cyber-exp-card');
    
    expCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Memberikan denyut kilatan hijau singkat pada logo di dalam kartu saat disentuh mouse
            const logoBox = card.querySelector('.project-logo-wrapper');
            if (logoBox) {
                logoBox.style.boxShadow = '0 0 25px rgba(0, 255, 102, 0.8)';
                logoBox.style.transition = 'all 0.2s ease';
            }
        });

        card.addEventListener('mouseleave', () => {
            const logoBox = card.querySelector('.project-logo-wrapper');
            if (logoBox) {
                logoBox.style.boxShadow = '0 0 15px rgba(0, 255, 102, 0.2)';
            }
        });
    });

    // 7. Animasi Interaktif Muncul Perlahan (Scroll Reveal) untuk Kartu Event
    const eventCards = document.querySelectorAll('.event-card');
    
    const revealEvents = () => {
        const triggerPoint = window.innerHeight / 5 * 4.5;
        
        eventCards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            
            if(cardTop < triggerPoint) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    };

    // Konfigurasi style awal kartu sebelum kena scroll
    eventCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.5s ease-out';
    });

    window.addEventListener('scroll', revealEvents);
    revealEvents(); // Jalankan sekali di awal pemuatan
// Pastikan kode ini berjalan setelah DOM (Halaman) selesai dimuat
document.addEventListener('DOMContentLoaded', function() {
  
  // 1. Temukan elemen tombol berdasarkan ID-nya
  const downloadBtn = document.getElementById('download-cv-btn');

  // 2. Tautan unduhan langsung Google Drive Anda
  // Ini adalah tautan yang sudah diubah untuk mode unduh paksa.
  const cvDownloadUrl = 'https://drive.google.com/uc?id=1GUBY1zx__8Bf5r6uxAD0iwRsDKHu5Vhu&export=download';

  // 3. Tambahkan "event listener" untuk menangani klik
  downloadBtn.addEventListener('click', function(event) {
    
    // Mencegah perilaku default tautan (yang biasanya mencoba mengarahkan halaman)
    event.preventDefault();

    // Membuka tautan unduhan langsung di tab baru
    window.open(cvDownloadUrl, '_blank');
    
  });
});