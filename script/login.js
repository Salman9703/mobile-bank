document.getElementById('login-btn').addEventListener('click', function (event) {
    event.preventDefault();
    const acountnamber = document.getElementById('Acount-num').value;
    const pin = document.getElementById('pin').value;
    const convertedpin = parseInt(pin)
    if (acountnamber.length ===11) {
        console.log('yess')
        if (convertedpin === 1234) {
            window.location.href='main.html';
        }
        else {
            console.log('thik nai')
        }
    }
    else {
        console.log('need valid')
    }
})