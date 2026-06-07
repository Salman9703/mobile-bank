document.getElementById('add-money').addEventListener('click', function (event) {
  event.preventDefault();
  const Acount=document.getElementById('Acount-num').value;
  const convertedacount=parseInt(Acount);
  const amount = document.getElementById('amount').value;
  const convertedAmount = parseFloat(amount);
  const pin = document.getElementById('pin').value;
  const convertedPin = parseInt(pin);
  const mainTk = document.getElementById('main-tk').innerText;
  const convertedMaintk = parseFloat(mainTk);


  if (convertedAmount.length===11) {

    if (convertedPin === 1234) {
      const sum = convertedMaintk + convertedAmount;
      document.getElementById('main-tk').innerText = sum;
    }

   else{
    alert('enter ta pin')
   }
  }


  else {
    console.log('add kora jabe na')
  }


})