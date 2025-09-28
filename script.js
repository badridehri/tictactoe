document.addEventListener('DOMContentLoaded', () => {
    const board = document.getElementById('board');
    const cells = document.querySelectorAll('[data-cell]');
    const status = document.getElementById('status');
    const restartButton = document.getElementById('restartButton');
    let currentPlayer = 'X';
    let gameActive = true;
    let gameState = ['', '', '', '', '', '', '', '', ''];

    const winningCombinations = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
        [0, 4, 8], [2, 4, 6] // Diagonals
    ];

    const handleCellClick = (e) => {
        const cell = e.target;
        const cellIndex = Array.from(cells).indexOf(cell);

        if (gameState[cellIndex] !== '' || !gameActive) return;

        gameState[cellIndex] = currentPlayer;
        cell.textContent = currentPlayer;
        cell.classList.add(currentPlayer.toLowerCase());

        // Add pop animation
        cell.style.animation = 'pop 0.3s ease-out';
        cell.addEventListener('animationend', () => {
            cell.style.animation = '';
        }, {once: true});

        if (checkWin()) {
            gameActive = false;
            status.textContent = `Player ${currentPlayer} wins!`;
            status.style.color = currentPlayer === 'X' ? '#e74c3c' : '#3498db';
            return;
        }

        if (checkDraw()) {
            gameActive = false;
            status.textContent = 'Game ended in a draw!';
            status.style.color = '#666';
            return;
        }

        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        status.textContent = `Player ${currentPlayer}'s turn`;
    };

    const checkWin = () => {
        return winningCombinations.some(combination => {
            return combination.every(index => {
                return gameState[index] === currentPlayer;
            });
        });
    };

    const checkDraw = () => {
        return gameState.every(cell => cell !== '');
    };

    const restartGame = () => {
        currentPlayer = 'X';
        gameActive = true;
        gameState = ['', '', '', '', '', '', '', '', ''];
        status.textContent = `Player ${currentPlayer}'s turn`;
        status.style.color = '#666';
        cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('x', 'o');
        });

        // Add fade animation to board
        board.style.animation = 'fade 0.5s ease-in-out';
        board.addEventListener('animationend', () => {
            board.style.animation = '';
        }, {once: true});
    };

    // Add event listeners
    cells.forEach(cell => {
        cell.addEventListener('click', handleCellClick);
    });
    restartButton.addEventListener('click', restartGame);

    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pop {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }

        @keyframes fade {
            0% { opacity: 0.5; }
            100% { opacity: 1; }
        }
    `;
    document.head.appendChild(style);
});