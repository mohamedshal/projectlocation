let selectedCountry = document.getElementById("countries");
let map;

selectedCountry.addEventListener("change", async function () {
	// Fetch lat & lon
	let responseCountry = await fetch(`https://restcountries.com/v3.1/name/${selectedCountry.value}`);
	let resp = await responseCountry.json();
	let latLong = resp[0].latlng; // [lat, lon]

	const myLat = latLong[0];
	const myLon = latLong[1];

	if (map) {
		map.remove();
	}

	// Create map centered on selected country
	map = L.map("map").setView([myLat, myLon], 5);

	L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
		maxZoom: 4,
	}).addTo(map);

	// Marker / circle
	L.circle([myLat, myLon], {
		color: "red",
		fillColor: "#f03",
		fillOpacity: 0.5,
		radius: 500000,
	}).addTo(map);
});
