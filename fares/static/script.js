// 1. The places in the dropdowns
const places = ["Nairobi", "Thika", "Naivasha", "Nakuru", "Nyeri", "Eldoret", "Kisumu", "Mombasa"];

// 2. Fares for each route (KES, estimates)
const fares = {
    "Nairobi-Thika": { km: 45, matatu: 150, taxi: 2500, time: "1 h 15 min" },
    "Nairobi-Naivasha": { km: 90, matatu: 400, taxi: 4500, time: "1 h 45 min" },
    "Nairobi-Nakuru": { km: 160, matatu: 600, taxi: 7000, time: "2 h 30 min" },
    "Nairobi-Nyeri": { km: 150, matatu: 600, taxi: 6500, time: "2 h 30 min" },
    "Nairobi-Eldoret": { km: 310, matatu: 1000, taxi: 12000, time: "5 h" },
    "Nairobi-Kisumu": { km: 340, matatu: 1300, taxi: 14000, time: "5 h 30 min" },
    "Nairobi-Mombasa": { km: 480, matatu: 1500, taxi: 18000, time: "8 h" },
    "Nakuru-Eldoret": { km: 150, matatu: 600, taxi: 6500, time: "2 h 30 min" },
    "Nakuru-Kisumu": { km: 180, matatu: 700, taxi: 7500, time: "3 h" },
    "Kisumu-Eldoret": { km: 140, matatu: 600, taxi: 6000, time: "2 h 30 min" }
};

// 3. The parts of the page we need
const fromBox = document.getElementById("from");
const toBox = document.getElementById("to");
const paxBox = document.getElementById("pax");
const peakBox = document.getElementById("peak");
const results = document.getElementById("out");

let summary = "";

// 4. Fill the dropdowns
for (const place of places) {

    fromBox.add(new Option(place, place));
    toBox.add(new Option(place, place));
}
fromBox.value = "Nairobi";
toBox.value = "Nakuru";

// 5. Write a number as money, e.g. KES 1,500
function money(amount) {
    return "KES " + (Math.round(amount / 10) * 10).toLocaleString("en-KE");
}

// 6. Look for the route in either direction
function findRoute(a, b) {
    return fares[a + "-" + b] || fares[b + "-" + a];
}

// 7. Work out the fares and show them
function showFares() {
    const a = fromBox.value;
    const b = toBox.value;

    if (a === b) {
        results.innerHTML = '<div class="empty">Pick two different places to see fares.</div>';
        summary = "";
        return;
    }

    const route = findRoute(a, b);
    if (!route) {
        results.innerHTML = '<div class="empty">No fare for this route yet.</div>';
        summary = "";
        return;
    }

    const people = Math.max(1, parseInt(paxBox.value) || 1);

    // Start with the normal fares
    let matatuFare = route.matatu * people;  // each person pays
    let taxiFare = route.taxi;               // one price for the whole car

    // Peak hour or rain: prices go up
    if (peakBox.checked) {
        matatuFare = matatuFare * 1.2;
        taxiFare = taxiFare * 1.3;
    }

    // Matatu is usually cheaper, so it is listed first
    const matatuIsCheaper = matatuFare <= taxiFare;

    const matatuCard =
        '<article class="mode' + (matatuIsCheaper ? ' best' : '') + '">' +
        '<h2>Matatu / bus' + (matatuIsCheaper ? '<span class="tag t1">Cheapest</span>' : '') + '</h2>' +
        '<div class="p">' + money(matatuFare) + '</div>' +
        '<small>About ' + route.time + '</small>' +
        '<small>' + people + (people > 1 ? ' people' : ' person') + '</small>' +
        '</article>';

    const taxiCard =
        '<article class="mode' + (!matatuIsCheaper ? ' best' : '') + '">' +
        '<h2>Taxi (Uber, Bolt)' + (!matatuIsCheaper ? '<span class="tag t1">Cheapest</span>' : '') + '</h2>' +
        '<div class="p">' + money(taxiFare) + '</div>' +
        '<small>About ' + route.time + '</small>' +
        '<small>Whole car</small>' +
        '</article>';

    results.innerHTML =
        '<div class="sum"><div class="big">' + route.km + ' km</div><span>' + a + ' to ' + b + '</span></div>' +
        '<div class="modes">' + matatuCard + taxiCard + '</div>';

    summary = "Nauli Kenya: " + a + " to " + b + " (" + route.km + " km)\n" +
        "- Matatu / bus: " + money(matatuFare) + "\n" +
        "- Taxi: " + money(taxiFare);
}

// 8. Update the page when the user changes something
fromBox.addEventListener("input", showFares);
toBox.addEventListener("input", showFares);
paxBox.addEventListener("input", showFares);
peakBox.addEventListener("input", showFares);

// 9. Swap button
document.getElementById("swap").addEventListener("click", function () {
    const oldFrom = fromBox.value;
    fromBox.value = toBox.value;
    toBox.value = oldFrom;
    showFares();
});

// 10. Copy summary button
document.getElementById("copy").addEventListener("click", async function () {
    const button = document.getElementById("copy");
    try {
        await navigator.clipboard.writeText(summary);
        button.textContent = "Copied";
    } catch (error) {
        button.textContent = "Copy not available";
    }
    setTimeout(function () {
        button.textContent = "Copy summary";
    }, 1800);
});

// 11. Show fares when the page first opens
showFares();