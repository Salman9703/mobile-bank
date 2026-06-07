document.getElementById("add-money").addEventListener('click', function (event) {
    event.preventDefault();
    const Acount = document.getElementById('Acount-num').value;
    const pin = document.getElementById('pin').value;
    const convertedPin = parseInt(pin);
    const amount = document.getElementById('amount').value;
    const convertedAmount = parseFloat(amount);
    const mainbalance = document.getElementById('main-tk').innerText;
    const convertedmainTk = parseFloat(mainbalance);


    if (Acount.length===11) {

        if (convertedPin === 1234) {
            const sum = convertedAmount + convertedmainTk;
            document.getElementById("main-tk").innerText = sum;
        }
        else {
            alert("pin thik nai")
        }
    }
    else {
        alert("acount namber thik nai")
    }




})