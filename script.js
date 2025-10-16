const convertBtn = document.getElementById('convertBtn');
const result = document.getElementById('result');

convertBtn.addEventListener('click', () => {
    const amount = parseFloat(document.getElementById('amount').value);
    const fromCurrency = document.getElementById('fromCurrency').value;
    const toCurrency = document.getElementById('toCurrency').value;

    if(isNaN(amount)) {
        result.textContent = "Please enter a valid amount!";
        return;
    }

    // Placeholder conversion (will replace with API later)
    const rate = 1.2; // dummy conversion rate
    const converted = (amount * rate).toFixed(2);

    result.textContent = `${amount} ${fromCurrency} ≈ ${converted} ${toCurrency}`;
});
