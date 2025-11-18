// Menunggu sampai semua elemen HTML dimuat
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. AMBIL SEMUA ELEMEN YANG DIBUTUHKAN DARI index.html ---

    // Elemen Halaman 1 (Loading)
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    const loadingScreen = document.getElementById('loading-screen');

    // Elemen Halaman 2 (Game-Boy)
    const birthdayContent = document.getElementById('birthday-content');
    const startButton = document.getElementById('start-btn');
    const screenTitle = document.getElementById('screen-title');
    const screenSubtitle = document.getElementById('screen-subtitle');

    // --- 2. LOGIKA LAYAR LOADING ---

    let progress = 0;
    const loadingSpeed = 40; // Angka lebih kecil = lebih cepat

    // Cek dulu apakah elemen loading ada di halaman ini
    if (loadingScreen) {
        const interval = setInterval(() => {
            progress += 1;
            progressBar.style.width = progress + '%';
            progressText.textContent = progress + '%';

            if (progress >= 100) {
                clearInterval(interval); 
                
                setTimeout(() => {
                    loadingScreen.style.display = 'none'; // Sembunyikan Halaman 1
                    birthdayContent.classList.remove('hidden'); // Tampilkan Halaman 2
                }, 500);
            }
        }, loadingSpeed);
    }


    // --- 3. LOGIKA GAME-BOY (Tombol START) ---

    // Cek dulu apakah tombol START ada di halaman ini
    if (startButton) {
        startButton.addEventListener('click', () => {
            screenTitle.textContent = 'Choose Menu!';
            screenSubtitle.textContent = 'What do you want to see? 💖';
        });
    }

    // --- Bagian 4 (Logika Navigasi Pesan) SUDAH DIHAPUS ---

});