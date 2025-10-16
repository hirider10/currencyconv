const convertBtn = document.getElementById('convertBtn');
const result = document.getElementById('result');

convertBtn.addEventListener('click', async () => {
    const amount = parseFloat(document.getElementById('amount').value);
    const fromCurrency = document.getElementById('fromCurrency').value;
    const toCurrency = document.getElementById('toCurrency').value;

    if (isNaN(amount)) {
        result.textContent = "Please enter a valid amount!";
        return;
    }

    try {
        const response = await fetch(`https://v6.exchangerate-api.com/v6/6b57712b4fef2b85bad43298/latest/${fromCurrency}`);
        const data = await response.json();

        if (data.result === "error") {
            result.textContent = "Error fetching exchange rates.";
            return;
        }

        const rate = data.conversion_rates[toCurrency];
        if (!rate) {
            result.textContent = `Conversion rate for ${toCurrency} not available.`;
            return;
        }

        const convertedAmount = (amount * rate).toFixed(2);
        result.textContent = `${amount} ${fromCurrency} ≈ ${convertedAmount} ${toCurrency}`;
    } catch (error) {
        result.textContent = "Failed to fetch exchange rates.";
    }
});
