// --- PENGATURAN GAME ---
const imgSrc = 'desy1.jpeg'; // <-- GANTI GAMBAR ANDA DI SINI
const GRID_SIZE = 3; // 3x3 puzzle
const PIECE_SIZE = 90; // 90px per kotak
// --- END PENGATURAN ---

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('puzzle-grid');
    const shuffleButton = document.getElementById('shuffle-button');
    
    let pieces = []; // Menyimpan elemen div
    let board = []; // Menyimpan urutan board
    let emptyIndex = GRID_SIZE * GRID_SIZE - 1; // Potongan terakhir adalah yang kosong

    function initGame() {
        grid.innerHTML = '';
        pieces = [];
        board = [];

        for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) {
            board.push(i); // Urutan board awal (0, 1, 2... 8)

            const piece = document.createElement('div');
            piece.className = 'puzzle-piece';
            
            // Atur gambar latar belakang untuk setiap potongan
            const xPos = (i % GRID_SIZE) * (100 / (GRID_SIZE - 1));
            const yPos = Math.floor(i / GRID_SIZE) * (100 / (GRID_SIZE - 1));
            piece.style.backgroundImage = `url(${imgSrc})`;
            piece.style.backgroundPosition = `${xPos}% ${yPos}%`;
            
            // Simpan indeks asli untuk pengecekan
            piece.dataset.index = i;

            // Tambahkan event klik
            piece.addEventListener('click', () => onPieceClick(i));
            
            grid.appendChild(piece);
            pieces.push(piece);
        }

        // Sembunyikan potongan terakhir (yang kosong)
        pieces[emptyIndex].style.visibility = 'hidden';

        // Langsung acak saat dimulai
        shuffle();
    }

    function onPieceClick(clickedPieceIndex) {
        // Temukan posisi potongan yang diklik di board
        const boardIndex = board.indexOf(clickedPieceIndex);
        // Temukan posisi potongan kosong di board
        const emptyBoardIndex = board.indexOf(emptyIndex);

        if (isAdjacent(boardIndex, emptyBoardIndex)) {
            // Tukar posisi di array board
            [board[boardIndex], board[emptyBoardIndex]] = [board[emptyBoardIndex], board[boardIndex]];
            
            renderBoard();
            
            // Cek apakah menang
            if (checkWin()) {
                setTimeout(() => alert('Selamat! Anda Berhasil! 🎉'), 200);
            }
        }
    }

    function renderBoard() {
        for (let i = 0; i < board.length; i++) {
            const pieceIndex = board[i]; // Indeks asli potongan (0-8)
            const pieceDiv = pieces[pieceIndex]; // Div untuk potongan itu
            
            // 'i' adalah posisi baru di grid (0-8)
            const row = Math.floor(i / GRID_SIZE);
            const col = i % GRID_SIZE;

            // Atur posisi grid di CSS
            pieceDiv.style.gridRow = row + 1;
            pieceDiv.style.gridColumn = col + 1;
        }
    }

    function isAdjacent(index1, index2) {
        const row1 = Math.floor(index1 / GRID_SIZE);
        const col1 = index1 % GRID_SIZE;
        const row2 = Math.floor(index2 / GRID_SIZE);
        const col2 = index2 % GRID_SIZE;

        // Cek apakah bersebelahan (atas/bawah atau kiri/kanan)
        return (Math.abs(row1 - row2) === 1 && col1 === col2) || 
               (Math.abs(col1 - col2) === 1 && row1 === row2);
    }

    function shuffle() {
        // Acak dengan melakukan 100 gerakan acak dari posisi kosong
        for (let i = 0; i < 100; i++) {
            const emptyBoardIndex = board.indexOf(emptyIndex);
            const neighbors = [];
            
            const row = Math.floor(emptyBoardIndex / GRID_SIZE);
            const col = emptyBoardIndex % GRID_SIZE;

            if (row > 0) neighbors.push(emptyBoardIndex - GRID_SIZE); // Atas
            if (row < GRID_SIZE - 1) neighbors.push(emptyBoardIndex + GRID_SIZE); // Bawah
            if (col > 0) neighbors.push(emptyBoardIndex - 1); // Kiri
            if (col < GRID_SIZE - 1) neighbors.push(emptyBoardIndex + 1); // Kanan

            // Pilih tetangga acak
            const randNeighborIndex = neighbors[Math.floor(Math.random() * neighbors.length)];
            
            // Tukar di array board
            [board[emptyBoardIndex], board[randNeighborIndex]] = [board[randNeighborIndex], board[emptyBoardIndex]];
        }
        renderBoard();
    }

    function checkWin() {
        for (let i = 0; i < board.length; i++) {
            if (board[i] !== i) return false;
        }
        return true;
    }

    // Sambungkan tombol acak
    shuffleButton.addEventListener('click', shuffle);

    // Mulai game
    initGame();

});
