# FLAVIUS EARTH LIVE AI v1.0

Aplicație web instalabilă (PWA) pentru explorarea imaginilor satelitare NASA GIBS, cu hartă Leaflet, selecție dată și legături către NASA Worldview și Copernicus Browser.

## Testare locală
Necesită Python 3:
```bash
python -m http.server 8080
```
Deschide http://localhost:8080

## Publicare gratuită cu GitHub Pages
1. Creează un repository public `flavius-earth-live-ai`.
2. Încarcă toate fișierele în rădăcina repository-ului.
3. Settings → Pages → Deploy from a branch.
4. Branch `main`, folder `/(root)`, Save.
5. După publicare deschide `https://USERNAME.github.io/flavius-earth-live-ai/`.
6. Pe Android, deschide în Chrome → meniul ⋮ → Instalează aplicația / Add to Home screen.

Alternativ poți folosi Netlify sau Cloudflare Pages cu publish directory `.` și fără comandă de build.

## Surse și actualitate
- NASA GIBS: https://worldview.earthdata.nasa.gov/
- Copernicus Browser: https://dataspace.copernicus.eu/browser/
- Documentație NASA GIBS: https://nasa-gibs.github.io/gibs-api-docs/
- Copernicus Browser necesită cont gratuit pentru unele funcții. Datele Sentinel-1/2 sunt în general disponibile la circa 24 h după achiziție; Sentinel-3/5P la circa 3 h, conform FAQ Copernicus.

## Limitări
Nu este video live. Imaginile satelitare sunt observații la anumite momente, cu rezoluție, acoperire, nori și întârzieri variabile. Harta de bază este OpenStreetMap. Straturile NASA sunt încărcate de pe internet și pot avea lipsuri pentru unele date sau produse. Geolocalizarea cere permisiune și HTTPS.
