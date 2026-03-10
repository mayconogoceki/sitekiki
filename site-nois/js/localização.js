let map = L.map('map').setView([0,0],2);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: 'Mapa'
}).addTo(map);

function pegarLocalizacao(){

if(navigator.geolocation){

navigator.geolocation.getCurrentPosition(function(pos){

let lat = pos.coords.latitude;
let lon = pos.coords.longitude;

map.setView([lat,lon],15);

L.marker([lat,lon])
.addTo(map)
.bindPopup("Você está aqui ❤️")
.openPopup();

});

}else{

alert("Seu navegador não suporta localização");

}

}