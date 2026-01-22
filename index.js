// 1. Initialiseer de kaart (Gecentreerd op Kumasi)
    let map = L.map('map').setView([6.6885, -1.6244], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // 2. Jouw Data (Geconverteerd)
    // LET OP: Vul bij 'waarde' de echte gemeten luchtkwaliteit in!
    let meetPunten = [
        { id: "KU_001", naam: "Casley Hayford T-junction", lat: 6.674729, lng: -1.567430, waarde: 8.7, desc: "Busy junction on campus with bus stops where KNUST shuttle stops" },
        { id: "KU_002", naam: "Kotei Road Junction", lat: 6.675849, lng: -1.558835, waarde: 43.0, desc: "Busy junction on a small road close to campus, with little sidewalk shops" },
        { id: "KU_003", naam: "Tech Junction", lat: 6.686751, lng: -1.574251, waarde: 31.6, desc: "Very busy place with busy road coming from Accra" },
        { id: "KU_004", naam: "Krank High Business Olam", lat: 6.648675, lng: -1.609464, waarde: 40.1, desc: "Corner outside factory, mainly trucks and waste collectors" },
        { id: "KU_005", naam: "Guinness Factory", lat: 6.651276, lng: -1.606502, waarde: 33.5, desc: "Next to entrance, opposite plastic bottles waste collection" },
        { id: "KU_006", naam: "Kumasi City Mall", lat: 6.671692, lng: -1.605571, waarde: 49.3, desc: "In the turn to enter mall parking, semi-busy area" },
        { id: "KU_007", naam: "Asafo Market", lat: 6.689359, lng: -1.615131, waarde: 50.5, desc: "Important junction along Accra road" },
        { id: "KU_008", naam: "Kejetia Market", lat: 6.697341, lng: -1.621962, waarde: 42.2, desc: "Very busy place with biggest market in West Africa" },
        { id: "KU_009", naam: "Adum Prison", lat: 6.694327, lng: -1.623314, waarde: 43.7, desc: "Semi-busy roundabout, ending of the market" },
        { id: "KU_010", naam: "Hospital KATH", lat: 6.696021, lng: -1.627608, waarde: 36.9, desc: "Calmer area behind hospital parking lot, emergency generator nearby" },
        { id: "KU_011", naam: "Patasi Roundabout", lat: 6.672385, lng: -1.641166, waarde: 43.1, desc: "Busy roundabout with one main road crossing" },
        { id: "KU_012", naam: "Ahodwo Roundabout", lat: 6.669285, lng: -1.617577, waarde: 63.0, desc: "Green roundabout, connecting residential area" },
        { id: "KU_013", naam: "Sofoline Interchange", lat: 6.699994, lng: -1.650534, waarde: 71.2, desc: "In between two directions of a highway" },
        { id: "KU_014", naam: "Suame Circle", lat: 6.711108, lng: -1.627287, waarde: null, desc: "Dusty roundabout, close to where trotros stop" },
        { id: "KU_015", naam: "Airport Roundabout", lat: 6.708777, lng: -1.598928, waarde: 28.0, desc: "Closest roundabout to airport entrance, river nearby" },
        { id: "KU_016", naam: "Kings Palace", lat: 6.704311, lng: -1.611944, waarde: 57.3, desc: "Outer part of garden, residential area" },
        { id: "KU_017", naam: "Ashawase", lat: 6.698398, lng: -1.594550, waarde: 53.2, desc: "Sidewalk of a big two-directional road" },
        { id: "KU_018", naam: "Anloga Junction", lat: 6.688520, lng: -1.596052, waarde: 82.1, desc: "Very high traffic, main road from Kumasi to Accra" },
        { id: "KU_019", naam: "KNUST Main Entrance", lat: 6.685045, lng: -1.570636, waarde: 27.1, desc: "Main entrance for cars to the campus" },
        { id: "KU_020", naam: "Engineering Guest House", lat: 6.670178, lng: -1.579520, waarde: 9.1, desc: "End of a quiet road on Campus, surrounded by forest" }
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
    meetPunten.forEach(function(punt) {
        
        // Cirkel maken
        let cirkel = L.circleMarker([punt.lat, punt.lng], {
            color: 'white',        // Witte rand zodat ze opvallen
            weight: 2,             // Dikte rand
            fillColor: kiesKleur(punt.waarde), 
            fillOpacity: 0.8,
            radius: 10
        }).addTo(map);

        // Popup met de informatie uit jouw tekst
        cirkel.bindPopup(`
            <div style="font-family: sans-serif; min-width: 200px;">
                <h3 style="margin: 0 0 5px 0;">${punt.naam}</h3>
                <span style="font-size: 0.9em; color: #555;">${punt.id}</span>
                <hr style="border: 0; border-top: 1px solid #ccc; margin: 5px 0;">
                <strong>Luchtkwaliteit:</strong> ${punt.waarde !== null ? punt.waarde : '<em>Geen data</em>'}<br>
                <p style="margin-top: 5px; font-style: italic;">${punt.desc}</p>
            </div>
        `);
    });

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