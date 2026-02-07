// Main JavaScript for BetWise

// Simple state management
const state = {
    isLoggedIn: false,
    balance: 5000,
    user: null
};

// Check login status
function checkAuth() {
    const user = localStorage.getItem('betwise_user');
    if (user) {
        state.isLoggedIn = true;
        state.user = JSON.parse(user);
        updateUIForLoggedInUser();
    }
}

// Update UI for logged in user
function updateUIForLoggedInUser() {
    const authLink = document.getElementById('authLink');
    const authLinkMobile = document.getElementById('authLinkMobile');
    const userDashboard = document.getElementById('userDashboard');
    const headerBalanceContainer = document.getElementById('headerBalanceContainer');
    const headerBalance = document.getElementById('headerBalance');
    
    if (authLink) {
        authLink.innerHTML = '<i class="fas fa-user-circle"></i><span>Account</span>';
    }
    
    if (userDashboard) {
        userDashboard.style.display = 'grid';
    }
    
    if (headerBalanceContainer) {
        headerBalanceContainer.style.display = 'flex';
        headerBalance.textContent = `₦${state.balance.toLocaleString()}`;
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    
    // Add click handlers for game cards
    const gameCards = document.querySelectorAll('.game-card');
    gameCards.forEach(card => {
        card.addEventListener('click', () => {
            if (!state.isLoggedIn) {
                window.location.href = 'auth.html';
            } else {
                alert('Purchase modal would open here');
            }
        });
    });
});