// --- LOGICA VOOR MODAL 1 ---
let modal1 = document.getElementById("uitlegModal1");
let img1 = document.getElementById("uitlegImg1");
let sluit1 = document.getElementById("sluitModal1");

img1.onclick = function() { modal1.style.display = "block"; }
sluit1.onclick = function() { modal1.style.display = "none"; }

// --- LOGICA VOOR MODAL 2 ---
let modal2 = document.getElementById("uitlegModal2");
let img2 = document.getElementById("uitlegImg2");
let sluit2 = document.getElementById("sluitModal2");

img2.onclick = function() { modal2.style.display = "block"; }
sluit2.onclick = function() { modal2.style.display = "none"; }

let modal3 = document.getElementById("uitlegModal3");
let img3 = document.getElementById("uitlegImg3");
let sluit3 = document.getElementById("sluitModal3");

img3.onclick = function() { modal3.style.display = "block"; }
sluit3.onclick = function() { modal3.style.display = "none"; }

let modal4 = document.getElementById("uitlegModal4");
let img4 = document.getElementById("uitlegImg4");
let sluit4 = document.getElementById("sluitModal4");

img4.onclick = function() { modal4.style.display = "block"; }
sluit4.onclick = function() { modal4.style.display = "none"; }

// --- SLUITEN ALS JE NAAST HET VAK KLIKT ---
window.onclick = function(event) {
    if (event.target == modal1) { modal1.style.display = "none"; }
    if (event.target == modal2) { modal2.style.display = "none"; }
    if (event.target == modal3) { modal3.style.display = "none"; }
    if (event.target == modal4) { modal4.style.display = "none"; }
}


// 1. Initialiseer de kaart (Gecentreerd op Kumasi)
    let map = L.map('map').setView([6.6885, -1.6244], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // 2. Jouw Data (Geconverteerd)
    // LET OP: Vul bij 'waarde' de echte gemeten luchtkwaliteit in!
 


    var meetPunten = [
    { 
        id: "KU_001", 
        naam: "Casley Hayford T-junction", 
        lat: 6.674729, lng: -1.567430, 
        desc: "Busy junction on campus with bus stops", 
        waarden: { mei: 8.7, juni: 11.4, juli: 15, augustus: 14.6, september: 14.5, oktober: 12.5, november: 22.0, december: 14.3 }
    },
    { 
        id: "KU_002", 
        naam: "Kotei Road Junction", 
        lat: 6.675849, lng: -1.558835, 
        desc: "Busy junction on a small road close to campus", 
        waarden: { mei: 43.0, juni: 42.6, juli: 48.5, augustus: 43.2, september: 49.9, oktober: 34.9, november: 44.9, december: 43.9 }
    },
    { 
        id: "KU_003", 
        naam: "Tech Junction", 
        lat: 6.686751, lng: -1.574251, 
        desc: "Very busy place with busy road coming from Accra", 
        waarden: { mei: 31.6, juni: 20.0, juli: 32.3, augustus: 28.0, september: 30.3, oktober: 26.1, november: 39.4, december: 36.1 }
    },
    { 
        id: "KU_004", 
        naam: "Krank High Business Olam", 
        lat: 6.648675, lng: -1.609464, 
        desc: "Corner outside factory, mainly trucks", 
        waarden: { mei: 40.1, juni: 13.7, juli: 23.8, augustus: 29.1, september: 36.1, oktober: 24.9, november: 25.5, december: 35.1 }
    },
    { 
        id: "KU_005", 
        naam: "Guinness Factory", 
        lat: 6.651276, lng: -1.606502, 
        desc: "Next to entrance, opposite plastic bottles waste", 
        waarden: { mei: 33.5, juni: 4.6, juli: 39.2, augustus: 46.5, september: 54.2, oktober: 27.5, november: 43.8, december: 23.8 }
    },
    { 
        id: "KU_006", 
        naam: "Kumasi City Mall", 
        lat: 6.671692, lng: -1.605571, 
        desc: "In the turn to enter mall parking", 
        waarden: { mei: 49.3, juni: 36.6, juli: null, augustus: 40.9, september: 41.8, oktober: 34.3, november: 42.4, december: 51.3 }
    },
    { 
        id: "KU_007", 
        naam: "Asafo Market", 
        lat: 6.689359, lng: -1.615131, 
        desc: "Important junction along Accra road", 
        waarden: { mei: 50.5, juni: 45.8, juli: 40.5, augustus: 38.2, september: 47.1, oktober: 35.7, november: 51.3, december: 37.5 }
    },
    { 
        id: "KU_008", 
        naam: "Kejetia Market", 
        lat: 6.697341, lng: -1.621962, 
        desc: "Very busy place with biggest market in West Africa", 
       waarden: { mei: 42.2, juni: 56.1, juli: 51.1, augustus: 61.8, september: 58.4, oktober: 32.6, november: 60.1, december: 45.8 }
    },
    { 
        id: "KU_009", 
        naam: "Adum Prison", 
        lat: 6.694327, lng: -1.623314, 
        desc: "Semi-busy roundabout, ending of the market", 
        waarden: { mei: 43.7, juni: 44.0, juli: 51.9, augustus: null, september: 56.8, oktober: 35.7, november: 50.2, december: 14.4 }
    },
    { 
        id: "KU_010", 
        naam: "Hospital KATH", 
        lat: 6.696021, lng: -1.627608, 
        desc: "Calmer area behind hospital parking lot", 
        waarden: {mei: 36.9, juni: 15.9, juli: 30.8, augustus: 31.3, september: 39.9, oktober: 23.3, november: 33.0, december: 25.8 } 
    },
    { 
        id: "KU_011", 
        naam: "Patasi Roundabout", 
        lat: 6.672385, lng: -1.641166, 
        desc: "Busy roundabout with one main road crossing", 
        waarden: { mei: 43.1, juni: 29.8, juli: 37.5, augustus: 40.2, september: 45.7, oktober: 28.9, november: 43.5, december: 29.4 }
    },
    { 
        id: "KU_012", 
        naam: "Ahodwo Roundabout", 
        lat: 6.669285, lng: -1.617577, 
        desc: "Green roundabout, connecting residential area", 
        waarden: { mei: 63.0, juni: 31.7, juli: 48.1, augustus: 28.3, september: 45.6, oktober: 41.7, november: 45.2, december: 46.9 }
    },
    { 
        id: "KU_013", 
        naam: "Sofoline Interchange", 
        lat: 6.699994, lng: -1.650534, 
        desc: "In between two directions of a highway", 
        waarden: { mei: 71.2, juni: 49.7, juli: 71.3, augustus: 70.3, september: 68.2, oktober: 62.2, november: 77.2, december: 52.8 }
    },
    { 
        id: "KU_014", 
        naam: "Suame Circle", 
        lat: 6.711108, lng: -1.627287, 
        desc: "Dusty roundabout, close to where trotros stop", 
        waarden: { mei: 43.7, juni: 49.4, juli: null, augustus: 47.7, september: 49.7, oktober: 36.3, november: 48.3, december: 40.9 }
    },
    { 
        id: "KU_015", 
        naam: "Airport Roundabout", 
        lat: 6.708777, lng: -1.598928, 
        desc: "Closest roundabout to airport entrance", 
        waarden: { mei: 28.0, juni: 25.8, juli: 21.3, augustus: 27.4, september: 36.1, oktober: 29.7, november: 38.5, december: 38.3 }
    },
    { 
        id: "KU_016", 
        naam: "Kings Palace", 
        lat: 6.704311, lng: -1.611944, 
        desc: "Outer part of garden, residential area", 
       waarden: { mei: 57.3, juni: 29.8, juli: null, augustus: 29.3, september: 32.7, oktober: 8.1, november: 33.3, december: 36.1 }
    },
    { 
        id: "KU_017", 
        naam: "Ashawase", 
        lat: 6.698398, lng: -1.594550, 
        desc: "Sidewalk of a big two-directional road", 
        waarden: { mei: 53.2, juni: 44.6, juli: 47.2, augustus: 45.6, september: 51.2, oktober: 41.0, november: 55.8, december: 23.7 }
    },
    { 
        id: "KU_018", 
        naam: "Anloga Junction", 
        lat: 6.688520, lng: -1.596052, 
        desc: "Very high traffic, main road from Kumasi to Accra", 
        waarden: { mei: 82.1, juni: 74.5, juli: 72.3, augustus: 65.4, september: 75.0, oktober: 63.0, november: 84.8, december: 51.3 }
    },
    { 
        id: "KU_019", 
        naam: "KNUST Main Entrance", 
        lat: 6.685045, lng: -1.570636, 
        desc: "Main entrance for cars to the campus", 
        waarden: { mei: 27.1, juni: 19.7, juli: 25.2, augustus: 22.5, september: 23.2, oktober: 19.9, november: 30.4, december: 29.7 }
    },
    { 
        id: "KU_020", 
        naam: "Engineering Guest House", 
        lat: 6.670178, lng: -1.579520, 
        desc: "End of a quiet road on Campus", 
        waarden: { mei: 9.1, juni: 7.7, juli: 10.7, augustus: 11.1, september: 14.4, oktober: 9.6, november: 18.2, december: 12.4 }
    }
];
    // 3. Functie om de kleur te bepalen (Pas de getallen aan naar jouw standaarden!)
    function kiesKleur(waarde) {
        if (waarde === null) {
            return '#a9a9a9';
        }
        
        if (waarde > 70) return '#d32f2f'; // Rood (Erg slecht)
        if (waarde > 45) return '#f57c00'; // Oranje (Slecht)
        if (waarde > 20)  return '#fbc02d'; // Geel (Matig)
        return '#388e3c';                   // Groen (Goed)
    }

    // 4. Punten op de kaart zetten
   // --- 4. DATA PLAATSEN OP DE KAART ---

// A. Maak een lege groep aan voor de markers en voeg die toe aan de kaart
var markersGroep = L.layerGroup().addTo(map);

// B. De functie die de kaart tekent voor een specifieke maand
function updateKaart() {
    // 1. Haal de gekozen maand op uit de HTML
    var geselecteerdeMaand = document.getElementById('maandSelect').value;

    // 2. Maak de kaart eerst helemaal leeg (verwijder oude cirkels)
    markersGroep.clearLayers();

    // 3. Loop door alle punten en teken ze opnieuw voor de nieuwe maand
    meetPunten.forEach(function(punt) {
        
        // Haal de waarde op voor de gekozen maand
        // Als de maand niet bestaat in de data, is het null
        var huidigeWaarde = punt.waarden[geselecteerdeMaand];
        
        // Als undefined is (bv typo in data), maak er null van
        if (huidigeWaarde === undefined) huidigeWaarde = null;

        var kleur = kiesKleur(huidigeWaarde);

        // Marker maken
        var cirkel = L.circleMarker([punt.lat, punt.lng], {
            color: 'white',
            weight: 1,
            fillColor: kleur,
            fillOpacity: 0.8,
            radius: 10
        });

        // Teksten voor popup
        var waardeTekst = huidigeWaarde !== null ? huidigeWaarde : '<em>Onbekend</em>';
        
        var statusTekst = '';
        if (huidigeWaarde === null) statusTekst = 'Geen meting';
        else if (huidigeWaarde > 70) statusTekst = 'Erg Slecht';
        else if (huidigeWaarde > 45) statusTekst = 'Slecht';
        else if (huidigeWaarde > 20) statusTekst = 'Matig';
        else statusTekst = 'Goed';

        var popupInhoud = `
            <div class="popup-content">
                <h3>${punt.naam}</h3>
                <span style="color: #666; font-size: 0.8em;">${punt.id}</span>
                <hr style="margin: 5px 0; border: 0; border-top: 1px solid #eee;">
                <div><strong>Maand:</strong> ${geselecteerdeMaand}</div>
                <div><span class="popup-label">Waarde:</span> ${waardeTekst}</div>
                <div><span class="popup-label">Status:</span> ${statusTekst}</div>
                <p style="margin-top: 8px; font-style: italic;">${punt.desc}</p>
            </div>
        `;

        cirkel.bindPopup(popupInhoud);

        // 4. Voeg de cirkel toe aan de GROEP, niet direct aan de map
        markersGroep.addLayer(cirkel);
    });
}

// C. Roep de functie 1x aan bij het opstarten (standaard op januari)
updateKaart();

    // --- INTERACTIEVE TIPS ---

// 1. De data: Hier typ je de teksten die bij elk onderwerp horen
let actieData = [
    {
        titel: "Mouth Masks",
        tekst: "Wearing a face mask can help protect you from breathing in polluted air. This is especially important for people who travel by scooter or motorcycle, such as many residents and students.       A mask can reduce the amount of dust and exhaust fumes you inhale. Although it is not a complete solution, wearing a mask is much better than wearing nothing."
    },
    {
        titel: "Don't burn waste",
        tekst: "Burning trash, especially plastics and tires, releases toxic chemicals into the air. Instead of burning, try to separate your waste and use official collection services available in Kumasi."
    },
    {
        titel: "Walk short distances",
        tekst: "Vehicles are a major source of pollution in Kumasi. By walking short distances (for example on the KNUST campus) instead of taking a taxi or shuttle, you reduce exhaust emissions and improve your own health."
    }
];

// 2. De functie die wordt aangeroepen als je klikt
function toonActie(index) {
    // A. Haal de elementen op die we moeten veranderen
    let titelElement = document.getElementById('actie-titel');
    let tekstElement = document.getElementById('actie-tekst');
    let alleKnoppen = document.querySelectorAll('.action-btn');

    // B. Verander de tekst op basis van de index (0, 1 of 2)
    titelElement.innerText = actieData[index].titel;
    tekstElement.innerText = actieData[index].tekst;

    // C. Update de knoppen (zodat de aangeklikte knop groen wordt)
    
    // Eerst bij ALLE knoppen de class 'active' weghalen
    alleKnoppen.forEach(function(knop) {
        knop.classList.remove('active');
    });

    // Dan bij de aangeklikte knop de class 'active' toevoegen
    alleKnoppen[index].classList.add('active');
}