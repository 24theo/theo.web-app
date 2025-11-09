document.addEventListener('DOMContentLoaded', () => {
    const cells = document.querySelectorAll('.cell');
    const statusMessage = document.getElementById('status-message');
    const resetButton = document.getElementById('reset-button');
    
    // State Awal Game
    let gameActive = true;
    let currentPlayer = "X";
    // Array untuk melacak status papan. 9 elemen, awalnya string kosong.
    let gameState = ["", "", "", "", "", "", "", "", ""]; 

    // Semua Kombinasi Kemenangan yang Mungkin
    const winningConditions = [
        [0, 1, 2], // Baris 1
        [3, 4, 5], // Baris 2
        [6, 7, 8], // Baris 3
        [0, 3, 6], // Kolom 1
        [1, 4, 7], // Kolom 2
        [2, 5, 8], // Kolom 3
        [0, 4, 8], // Diagonal 1
        [2, 4, 6]  // Diagonal 2
    ];

    // --- Core Game Functions ---

    // 1. Handle Cell Click
    function handleCellClick(event) {
        const clickedCell = event.target;
        const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

        // Cek apakah game sudah selesai atau cell sudah terisi
        if (gameState[clickedCellIndex] !== "" || !gameActive) {
            return;
        }

        // Update State & Tampilan
        gameState[clickedCellIndex] = currentPlayer;
        clickedCell.innerHTML = currentPlayer;
        clickedCell.classList.add(currentPlayer.toLowerCase()); // Tambahkan class 'x' atau 'o' untuk styling

        handleResultValidation();
    }

    // 2. Check for Winner or Draw
    function handleResultValidation() {
        let roundWon = false;
        let winningLine = [];

        for (let i = 0; i < winningConditions.length; i++) {
            const winCondition = winningConditions[i];
            let a = gameState[winCondition[0]];
            let b = gameState[winCondition[1]];
            let c = gameState[winCondition[2]];

            if (a === '' || b === '' || c === '') {
                continue;
            }
            if (a === b && b === c) {
                roundWon = true;
                winningLine = winCondition;
                break;
            }
        }

        if (roundWon) {
            statusMessage.innerHTML = `🤩 Player ${currentPlayer} Wins! Awesome Glow! 🤩`;
            gameActive = false;
            highlightWinner(winningLine);
            return;
        }

        // Cek Seri (Draw)
        let roundDraw = !gameState.includes("");
        if (roundDraw) {
            statusMessage.innerHTML = `🤝 It's a Draw! Time for a rematch! 🤝`;
            gameActive = false;
            return;
        }

        // Lanjut ke Giliran Pemain Berikutnya
        handlePlayerChange();
    }

    // 3. Switch Player
    function handlePlayerChange() {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusMessage.innerHTML = `It's Player ${currentPlayer}'s Turn! Go, go, go!`;
    }

    // 4. Reset Game
    function handleRestartGame() {
        gameActive = true;
        currentPlayer = "X";
        gameState = ["", "", "", "", "", "", "", "", ""];
        statusMessage.innerHTML = "It's Player X's Turn! Go, go, go!";
        
        cells.forEach(cell => {
            cell.innerHTML = "";
            cell.classList.remove('x', 'o', 'winner');
        });
    }

    // 5. Highlight Winning Cells
    function highlightWinner(winningLine) {
        winningLine.forEach(index => {
            cells[index].classList.add('winner');
        });
    }

    // --- Event Listeners ---
    cells.forEach(cell => {
        cell.addEventListener('click', handleCellClick);
    });

    resetButton.addEventListener('click', handleRestartGame);
});