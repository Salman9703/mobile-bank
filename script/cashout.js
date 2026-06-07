document.getElementById("cashout-btn").addEventListener("click", function(e){
e.preventDefault();
const pin =document.getElementById('cashout-pin').value;
const convertedpin=parseInt(pin);
const amounts=document.getElementById("cash-amount").value;
const convertedAmounts=parseFloat(amounts);
const maintk=document.getElementById('main-tk').innerText;
const convertedmaintk=parseFloat(maintk);
if(convertedpin===1234){
    const sum=convertedmaintk - convertedAmounts;
    document.getElementById('main-tk').innerText=sum;
   
}

else{
    alert('enter pin')
}

})