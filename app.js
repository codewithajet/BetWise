// Demo Data
const demoGames = [
    {
        id: 1,
        category: 'single',
        homeTeam: 'Manchester United',
        awayTeam: 'Liverpool',
        league: 'Premier League',
        date: '2026-02-07',
        time: '15:00',
        prediction: 'Over 2.5 Goals',
        odd: 1.85,
        confidence: 85,
        price: 500,
        purchased: false
    },
    {
        id: 2,
        category: 'daily2',
        homeTeam: 'Real Madrid',
        awayTeam: 'Barcelona',
        league: 'La Liga',
        date: '2026-02-07',
        time: '20:00',
        prediction: 'Both Teams To Score',
        odd: 2.10,
        confidence: 78,
        price: 800,
        purchased: false
    },
    {
        id: 3,
        category: 'safe',
        homeTeam: 'Bayern Munich',
        awayTeam: 'Dortmund',
        league: 'Bundesliga',
        date: '2026-02-08',
        time: '17:30',
        prediction: 'Bayern Win',
        odd: 1.65,
        confidence: 92,
        price: 300,
        purchased: false
    },
    {
        id: 4,
        category: 'daily10',
        homeTeam: 'PSG',
        awayTeam: 'Marseille',
        league: 'Ligue 1',
        date: '2026-02-08',
        time: '19:00',
        prediction: 'PSG -1.5',
        odd: 12.50,
        confidence: 68,
        price: 1500,
        purchased: false
    },
    {
        id: 5,
        category: 'jackpot',
        homeTeam: 'Juventus',
        awayTeam: 'Inter Milan',
        league: 'Serie A',
        date: '2026-02-09',
        time: '18:00',
        prediction: 'Correct Score 2-1',
        odd: 52.00,
        confidence: 55,
        price: 2500,
        purchased: false
    },
    {
        id: 6,
        category: 'single',
        homeTeam: 'Arsenal',
        awayTeam: 'Chelsea',
        league: 'Premier League',
        date: '2026-02-09',
        time: '16:30',
        prediction: 'Under 3.5 Goals',
        odd: 1.72,
        confidence: 80,
        price: 500,
        purchased: false
    },
    {
        id: 7,
        category: 'daily2',
        homeTeam: 'Atletico Madrid',
        awayTeam: 'Sevilla',
        league: 'La Liga',
        date: '2026-02-10',
        time: '21:00',
        prediction: 'Home Win',
        odd: 2.30,
        confidence: 75,
        price: 800,
        purchased: false
    },
    {
        id: 8,
        category: 'safe',
        homeTeam: 'Manchester City',
        awayTeam: 'Everton',
        league: 'Premier League',
        date: '2026-02-10',
        time: '14:00',
        prediction: 'Man City Win',
        odd: 1.40,
        confidence: 95,
        price: 300,
        purchased: false
    }
];

const demoHistory = [
    {
        id: 101,
        homeTeam: 'Tottenham',
        awayTeam: 'West Ham',
        prediction: 'Over 2.5 Goals',
        odd: 1.95,
        result: 'won',
        date: '2026-02-05',
        price: 500
    },
    {
        id: 102,
        homeTeam: 'AC Milan',
        awayTeam: 'Napoli',
        prediction: 'BTTS',
        odd: 2.10,
        result: 'won',
        date: '2026-02-04',
        price: 800
    },
    {
        id: 103,
        homeTeam: 'Lyon',
        awayTeam: 'Monaco',
        prediction: 'Draw',
        odd: 3.50,
        result: 'lost',
        date: '2026-02-03',
        price: 1000
    },
    {
        id: 104,
        homeTeam: 'Leipzig',
        awayTeam: 'Frankfurt',
        prediction: 'Under 3.5',
        odd: 1.85,
        result: 'won',
        date: '2026-02-02',
        price: 500
    }
];

// App State
let currentUser = null;
let userBalance = 0;
let purchasedGames = [];
let transactions = [];
let currentCategory = 'all';

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    renderGames();
    checkAuthStatus();
});

// Event Listeners
function initializeEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.id !== 'authLink') {
                e.preventDefault();
                const page = link.dataset.page;
                if (page) {
                    navigateToPage(page);
                }
            }
        });
    });

    // Category filters
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderGames();
        });
    });

    // Auth modal
    document.getElementById('authLink').addEventListener('click', (e) => {
        e.preventDefault();
        if (currentUser) {
            logout();
        } else {
            openAuthModal();
        }
    });

    // Auth form switches
    document.getElementById('showRegister').addEventListener('click', (e) => {
        e.preventDefault();
        showRegisterForm();
    });

    document.getElementById('showLogin').addEventListener('click', (e) => {
        e.preventDefault();
        showLoginForm();
    });

    // Auth forms
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    document.getElementById('paymentForm').addEventListener('submit', handlePayment);

    // Modal close buttons
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            closeAllModals();
        });
    });

    // Quick amount buttons
    document.querySelectorAll('.quick-amount').forEach(btn => {
        btn.addEventListener('click', () => {
            const amount = btn.dataset.amount;
            document.getElementById('paymentAmount').value = amount;
        });
    });

    // Payment methods
    document.querySelectorAll('.payment-method').forEach(method => {
        method.addEventListener('click', () => {
            document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('active'));
            method.classList.add('active');
        });
    });

    // Click outside modal to close
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeAllModals();
        }
    });
}

// Navigation
function navigateToPage(page) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === page) {
            link.classList.add('active');
        }
    });

    document.querySelectorAll('.page-content').forEach(p => {
        p.classList.remove('active');
    });

    const pageElement = document.getElementById(`${page}Page`);
    if (pageElement) {
        pageElement.classList.add('active');
        if (page === 'history') renderHistory();
        if (page === 'wallet') renderWallet();
    }
}

// Authentication
function openAuthModal() {
    const modal = document.getElementById('authModal');
    modal.classList.add('active');
}

function showLoginForm() {
    document.getElementById('loginForm').style.display = 'flex';
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('authTitle').textContent = 'Welcome Back';
    document.getElementById('authSubtitle').textContent = 'Sign in to access premium predictions';
}

function showRegisterForm() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'flex';
    document.getElementById('authTitle').textContent = 'Create Account';
    document.getElementById('authSubtitle').textContent = 'Join thousands of winning bettors';
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Demo login - accept any credentials
    if (email && password) {
        currentUser = {
            name: email.split('@')[0],
            email: email,
            role: email.includes('admin') ? 'Admin' : 'Premium User',
            isAdmin: email.includes('admin')
        };

        userBalance = 25000; // Demo balance
        localStorage.setItem('user', JSON.stringify(currentUser));
        localStorage.setItem('balance', userBalance);
        
        closeAllModals();
        updateAuthUI();
        showNotification('Login successful!', 'success');
    }
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;

    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        return;
    }

    if (name && email && password) {
        currentUser = {
            name: name,
            email: email,
            role: 'Premium User',
            isAdmin: false
        };

        userBalance = 5000; // Welcome bonus
        localStorage.setItem('user', JSON.stringify(currentUser));
        localStorage.setItem('balance', userBalance);
        
        closeAllModals();
        updateAuthUI();
        showNotification('Account created! Welcome bonus: ₦5,000', 'success');
    }
}

function logout() {
    currentUser = null;
    userBalance = 0;
    purchasedGames = [];
    transactions = [];
    localStorage.clear();
    updateAuthUI();
    renderGames();
    showNotification('Logged out successfully', 'success');
}

function checkAuthStatus() {
    const savedUser = localStorage.getItem('user');
    const savedBalance = localStorage.getItem('balance');
    const savedPurchases = localStorage.getItem('purchases');
    const savedTransactions = localStorage.getItem('transactions');

    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        userBalance = parseFloat(savedBalance) || 0;
        purchasedGames = savedPurchases ? JSON.parse(savedPurchases) : [];
        transactions = savedTransactions ? JSON.parse(savedTransactions) : [];
        updateAuthUI();
    }
}

function updateAuthUI() {
    const authLink = document.getElementById('authLink');
    const dashboardHeader = document.getElementById('dashboardHeader');
    
    if (currentUser) {
        authLink.textContent = 'Logout';
        dashboardHeader.style.display = 'flex';
        document.getElementById('userName').textContent = currentUser.name;
        document.getElementById('userRole').textContent = currentUser.role;
        updateBalanceDisplay();
    } else {
        authLink.textContent = 'Login';
        dashboardHeader.style.display = 'none';
    }
}

function updateBalanceDisplay() {
    const balanceElements = ['walletBalance', 'walletTotal'];
    balanceElements.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = `₦${userBalance.toLocaleString()}`;
        }
    });
}

// Payment
function openPaymentModal() {
    if (!currentUser) {
        showNotification('Please login first', 'error');
        openAuthModal();
        return;
    }
    const modal = document.getElementById('paymentModal');
    modal.classList.add('active');
}

function handlePayment(e) {
    e.preventDefault();
    const amount = parseFloat(document.getElementById('paymentAmount').value);

    if (amount < 100) {
        showNotification('Minimum deposit is ₦100', 'error');
        return;
    }

    userBalance += amount;
    localStorage.setItem('balance', userBalance);
    
    const transaction = {
        id: Date.now(),
        type: 'deposit',
        amount: amount,
        description: 'Wallet top-up',
        date: new Date().toISOString()
    };
    
    transactions.unshift(transaction);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    
    updateBalanceDisplay();
    closeAllModals();
    showNotification(`Successfully added ₦${amount.toLocaleString()}`, 'success');
    document.getElementById('paymentForm').reset();
}

// Games
function renderGames() {
    const gamesGrid = document.getElementById('gamesGrid');
    let filteredGames = currentCategory === 'all' 
        ? demoGames 
        : demoGames.filter(game => game.category === currentCategory);

    gamesGrid.innerHTML = filteredGames.map(game => {
        const isPurchased = purchasedGames.includes(game.id);
        const categoryNames = {
            single: 'Single Game',
            daily2: 'Daily 2+ Odds',
            daily10: 'Daily 10 Odds',
            safe: 'Safe Pick',
            jackpot: '50+ Odds'
        };

        return `
            <div class="game-card">
                <div class="game-header">
                    <span class="game-category">${categoryNames[game.category]}</span>
                    <span class="game-date">${formatDate(game.date)}</span>
                </div>
                <div class="game-body">
                    <div class="game-match">
                        <div class="team">
                            <div class="team-logo">⚽</div>
                            <div class="team-name">${game.homeTeam}</div>
                        </div>
                        <div class="vs">VS</div>
                        <div class="team">
                            <div class="team-logo">⚽</div>
                            <div class="team-name">${game.awayTeam}</div>
                        </div>
                    </div>
                    <div class="game-league">
                        <i class="fas fa-trophy"></i>
                        ${game.league} • ${game.time}
                    </div>
                    <div class="prediction-section">
                        <div class="prediction-locked ${isPurchased ? '' : 'visible'}">
                            <div class="lock-icon">
                                <i class="fas fa-lock"></i>
                            </div>
                            <h4>Prediction Locked</h4>
                            <p>Purchase to unlock expert prediction</p>
                        </div>
                        <div class="prediction-unlocked ${isPurchased ? 'visible' : ''}">
                            <div class="prediction-item">
                                <span class="prediction-label">Prediction:</span>
                                <span class="prediction-value">${game.prediction}</span>
                            </div>
                            <div class="prediction-item">
                                <span class="prediction-label">Odd:</span>
                                <span class="odd-value">${game.odd}</span>
                            </div>
                            <div class="prediction-item">
                                <span class="prediction-label">Confidence:</span>
                                <span class="prediction-value">${game.confidence}%</span>
                            </div>
                        </div>
                    </div>
                    <div class="game-footer">
                        <span class="game-price">₦${game.price.toLocaleString()}</span>
                        ${isPurchased 
                            ? '<button class="btn btn-success btn-sm" disabled><i class="fas fa-check"></i> Purchased</button>'
                            : `<button class="btn btn-primary btn-sm" onclick="purchaseGame(${game.id})"><i class="fas fa-shopping-cart"></i> Buy Now</button>`
                        }
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function purchaseGame(gameId) {
    if (!currentUser) {
        showNotification('Please login to purchase predictions', 'error');
        openAuthModal();
        return;
    }

    const game = demoGames.find(g => g.id === gameId);
    if (!game) return;

    if (userBalance < game.price) {
        showNotification('Insufficient balance. Please add funds.', 'error');
        openPaymentModal();
        return;
    }

    // Show confirmation modal
    document.getElementById('purchaseGameDetails').textContent = 
        `${game.homeTeam} vs ${game.awayTeam}`;
    document.getElementById('purchasePrice').textContent = `₦${game.price.toLocaleString()}`;
    
    window.currentPurchaseId = gameId;
    const modal = document.getElementById('purchaseModal');
    modal.classList.add('active');
}

function confirmPurchase() {
    const gameId = window.currentPurchaseId;
    const game = demoGames.find(g => g.id === gameId);
    
    if (!game) return;

    userBalance -= game.price;
    localStorage.setItem('balance', userBalance);
    
    purchasedGames.push(gameId);
    localStorage.setItem('purchases', JSON.stringify(purchasedGames));
    
    const transaction = {
        id: Date.now(),
        type: 'purchase',
        amount: -game.price,
        description: `${game.homeTeam} vs ${game.awayTeam}`,
        date: new Date().toISOString()
    };
    
    transactions.unshift(transaction);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    
    updateBalanceDisplay();
    renderGames();
    closePurchaseModal();
    showNotification('Prediction unlocked successfully!', 'success');
}

function closePurchaseModal() {
    const modal = document.getElementById('purchaseModal');
    modal.classList.remove('active');
}

// History
function renderHistory() {
    const historyGrid = document.getElementById('historyGrid');
    
    const allHistory = [...demoHistory, ...purchasedGames.map(id => {
        const game = demoGames.find(g => g.id === id);
        return {
            id: game.id,
            homeTeam: game.homeTeam,
            awayTeam: game.awayTeam,
            prediction: game.prediction,
            odd: game.odd,
            result: 'pending',
            date: game.date,
            price: game.price
        };
    })];

    historyGrid.innerHTML = allHistory.map(item => `
        <div class="history-card">
            <div class="history-info">
                <h4>${item.homeTeam} vs ${item.awayTeam}</h4>
                <div class="history-meta">
                    <span><i class="fas fa-calendar"></i> ${formatDate(item.date)}</span>
                    <span><i class="fas fa-chart-line"></i> ${item.prediction}</span>
                    <span><i class="fas fa-percentage"></i> Odd: ${item.odd}</span>
                </div>
            </div>
            <div class="history-result">
                <span class="result-badge ${item.result}">${item.result.toUpperCase()}</span>
                <div class="transaction-amount negative">-₦${item.price.toLocaleString()}</div>
            </div>
        </div>
    `).join('');
}

function filterHistory() {
    const startDate = document.getElementById('filterStartDate').value;
    const endDate = document.getElementById('filterEndDate').value;
    
    if (startDate && endDate) {
        showNotification(`Filtering from ${startDate} to ${endDate}`, 'success');
        renderHistory();
    }
}

// Wallet
function renderWallet() {
    const totalSpent = transactions
        .filter(t => t.type === 'purchase')
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    
    const totalPurchases = purchasedGames.length;
    
    document.getElementById('totalSpent').textContent = `₦${totalSpent.toLocaleString()}`;
    document.getElementById('totalPurchases').textContent = totalPurchases;
    
    const transactionsList = document.getElementById('transactionsList');
    transactionsList.innerHTML = transactions.map(t => `
        <div class="transaction-item">
            <div class="transaction-info">
                <div class="transaction-icon ${t.type}">
                    <i class="fas fa-${t.type === 'deposit' ? 'arrow-down' : 'shopping-cart'}"></i>
                </div>
                <div class="transaction-details">
                    <h5>${t.description}</h5>
                    <span class="transaction-date">${new Date(t.date).toLocaleDateString()}</span>
                </div>
            </div>
            <div class="transaction-amount ${t.amount > 0 ? 'positive' : 'negative'}">
                ${t.amount > 0 ? '+' : ''}₦${Math.abs(t.amount).toLocaleString()}
            </div>
        </div>
    `).join('');
}

// Utilities
function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#22c55e' : type === 'error' ? '#ef4444' : '#6366f1'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);