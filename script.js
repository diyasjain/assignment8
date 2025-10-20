let counter = 0;

const counterDisplay = document.getElementById('counter');
const incrementBtn = document.getElementById('incrementBtn');
const saveBtn = document.getElementById('saveBtn');
const savedCounts = document.getElementById('savedCounts');

// Increment counter
incrementBtn.addEventListener('click', () => {
    counter++;
    counterDisplay.textContent = counter;
});

// Save counter and reset
saveBtn.addEventListener('click', () => {
    const span = document.createElement('span');
    span.textContent = counter + " ";
    savedCounts.appendChild(span);
    counter = 0;
    counterDisplay.textContent = counter;
});
