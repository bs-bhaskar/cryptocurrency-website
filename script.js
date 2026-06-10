var btc=document.getElementById("bitcoin");
var eth=document.getElementById("ethereum");
var doge=document.getElementById("dogecoin");
var settings={
    "async":true,
    "crossDomain":true,
    "url":"https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=usd",
    "method":"GET",
    "headers":{}
}
function fetchPrices(){
    $.ajax(settings).done(function(response){
        btc.innerHTML=response.bitcoin.usd.toLocaleString();
        eth.innerHTML=response.ethereum.usd.toLocaleString();
        doge.innerHTML=response.dogecoin.usd.toLocaleString();
    });
}
fetchPrices();
setInterval(fetchPrices, 30000);