async function loadPrice(){
try{
const r = await fetch('https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT');
const d = await r.json();
document.getElementById('prices').innerHTML='BTC: '+d.price;
}catch(e){
document.getElementById('prices').innerHTML='خطا در دریافت قیمت';
}
}
loadPrice();
setInterval(loadPrice,10000);
