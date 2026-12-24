const $=id=>document.getElementById(id);
const today=new Date();const ymd=d=>d.toISOString().slice(0,10);
const yesterday=new Date(today);yesterday.setUTCDate(yesterday.getUTCDate()-1);
$('date').value=ymd(yesterday);$('date').max=ymd(today);
const map=L.map('map',{worldCopyJump:true,zoomControl:true}).setView([20,0],2);
const osm=L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap contributors'});
osm.addTo(map);
let satellite=null;
function update(){
 const date=$('date').value||ymd(yesterday),layer=$('layer').value;
 if(satellite)map.removeLayer(satellite);
 const url=`https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/${layer}/default/${date}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg`;
 satellite=L.tileLayer(url,{tileSize:256,maxZoom:9,attribution:'Imagery courtesy NASA GIBS',crossOrigin:true});
 satellite.addTo(map);
 $('layerInfo').textContent='NASA GIBS · '+layer.replaceAll('_',' ');
 $('dateShown').textContent='Data selectată: '+date;
 $('status').textContent='Se solicită dale satelitare NASA. Dacă imaginea lipsește, încearcă o dată anterioară sau alt strat.';
 satellite.on('load',()=>$('status').textContent='Stratul satelitar a fost încărcat. Data afișată este data observației selectate.');
 satellite.on('tileerror',()=>$('status').textContent='Unele dale nu sunt disponibile pentru această dată/strat. Încearcă altă dată.');
}
$('refresh').addEventListener('click',update);$('layer').addEventListener('change',update);
$('locate').addEventListener('click',()=>{if(!navigator.geolocation){$('status').textContent='Geolocalizarea nu este acceptată de browser.';return;}$('status').textContent='Se determină poziția…';navigator.geolocation.getCurrentPosition(p=>{map.setView([p.coords.latitude,p.coords.longitude],8);L.marker([p.coords.latitude,p.coords.longitude]).addTo(map).bindPopup('Poziția dispozitivului').openPopup();$('status').textContent='Hartă centrată pe poziția dispozitivului.';},e=>$('status').textContent='Poziția nu a putut fi obținută: '+e.message,{enableHighAccuracy:false,timeout:10000});});
$('full').addEventListener('click',()=>{const el=$('map');if(!document.fullscreenElement)el.requestFullscreen?.();else document.exitFullscreen?.();setTimeout(()=>map.invalidateSize(),250);});
update();
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));