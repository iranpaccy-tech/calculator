const rates = {
    USD: 130,
    EUR: 140,
    RWF: 1
};

function convert() {
    const amount = parseFloat(document.getElementById("amount").value);
    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;

    if (isNaN(amount)) return;

    const rwf = amount * rates[from];
    const result = rwf / rates[to];

    document.getElementById("result").innerText =
        Math.round(result).toLocaleString();
}

window.onload = convert;