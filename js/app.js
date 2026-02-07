function generateTable() {
    const input = document.getElementById('numberInput');
    const number = parseInt(input.value);
    
    // Validate input
    if (!number || number < 1) {
        alert('Please enter a valid number greater than 0');
        return;
    }
    
    const tablesContainer = document.getElementById('tablesContainer');
    tablesContainer.innerHTML = ''; // Clear previous content
    
    // Generate tables from 1 to the entered number
    for (let i = 1; i <= number; i++) {
        // Create section for each table
        const tableSection = document.createElement('div');
        tableSection.className = 'table-section';
        
        // Add heading for each table
        const heading = document.createElement('h3');
        heading.textContent = `Table of ${i}`;
        tableSection.appendChild(heading);
        
        // Generate multiplication rows (1 to 10)
        for (let j = 1; j <= 10; j++) {
            const row = document.createElement('div');
            row.className = 'table-row';
            row.textContent = `${i} × ${j} = ${i * j}`;
            tableSection.appendChild(row);
        }
        
        tablesContainer.appendChild(tableSection);
    }
    
    // Show popup
    document.getElementById('popupOverlay').style.display = 'flex';
}

function closePopup() {
    document.getElementById('popupOverlay').style.display = 'none';
}

// Close popup when clicking outside the popup box
document.getElementById('popupOverlay').addEventListener('click', function(e) {
    if (e.target === this) {
        closePopup();
    }
});

// Allow Enter key to generate table
document.getElementById('numberInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        generateTable();
    }
});
