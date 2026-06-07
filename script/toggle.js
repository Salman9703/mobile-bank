 document.getElementById('cash-out').style.display="none"


document.getElementById('addmoney-box').addEventListener('click', function(){
    document.getElementById('addmoney').style.display="block"
    document.getElementById('cash-out').style.display="none"
})


document.getElementById('cashout-box').addEventListener('click', function(){
    document.getElementById('addmoney').style.display="none"
    document.getElementById('cash-out').style.display="block"
})