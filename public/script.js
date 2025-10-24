// script.js
document.getElementById('saveBtn').addEventListener('click', async () => {
    const quoteInput = document.getElementById('quoteInput');
    const quote = quoteInput.value.trim();

    if (quote === '') return;

    // Send quote to server
    await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quote })
    });

    quoteInput.value = '';
    loadQuotes();
});

// Load and display quotes
async function loadQuotes() {
    const res = await fetch('/api/quotes');
    const quotes = await res.json();

    const quoteList = document.getElementById('quoteList');
    quoteList.innerHTML = '';

    quotes.forEach(q => {
        const li = document.createElement('li');
        li.textContent = q;
        quoteList.appendChild(li);
    });
}

// Load quotes on page load
loadQuotes();
