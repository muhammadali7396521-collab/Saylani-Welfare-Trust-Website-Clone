const locationBtn = document.querySelector("#locationbtn");
const mapbtn = document.querySelector("#mapbtn");
const output = document.querySelector("#output"); 

const options = {
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 0
};

locationBtn.addEventListener("click", () => {
    output.innerText = "Waiting...";
    navigator.geolocation.getCurrentPosition(success, error, options);
});

mapbtn.addEventListener("click", () => {
    navigator.geolocation.getCurrentPosition((position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        output.innerText = `Lat: ${lat}, Lng: ${lng}`;
        const url = `https://www.google.com/maps?q=${lat},${lng}`;
        window.open(url, "_blank");
    }, error, options);
});

function success(position){
    const lat = position.coords.latitude;
    const lng = position.coords.longitude;
    output.innerText = `Latitude: ${lat} \nLongitude: ${lng}`;
}

function error(err){
    output.innerText = `ERROR: ${err.message}`;
}