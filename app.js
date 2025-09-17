// Search functionality
 let searchIcon = document.querySelector('.search-icon');
    searchIcon .addEventListener('click', function() {
    const searchValue = document.querySelector('.search-input').value;
    alert('You searched for: ' + searchValue);
});
 let searchInput = document.querySelector('.search-input');
    searchInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        document.querySelector('.search-icon').click();
    }
});

// Back to Top functionality
 let footPanel = document.querySelector('.foot-panel1');
 footPanel.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Optional: Hamburger menu (panel-all) toggle example
 let panelAll = document.querySelector('.panel-all');
 panelAll .addEventListener('click', function() {
    alert('Menu clicked! (Add your side panel here)');
});