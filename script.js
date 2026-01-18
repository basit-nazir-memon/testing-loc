let locationSaved = false;
let savedLocation = null;

function getLocation() {

    if (!navigator.geolocation) {
        alert("Geolocation not supported.");
        return;
    }

    document.getElementById("locationStatus").innerText =
        "Requesting location permission...";

    navigator.geolocation.getCurrentPosition(
        (position) => {
            savedLocation = {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                accuracy: position.coords.accuracy,
                time: new Date().toLocaleString()
            };

            localStorage.setItem("winnerLocation", JSON.stringify(savedLocation));

            locationSaved = true;

            document.getElementById("locationStatus").innerText =
                "✅ Location recorded successfully.";

            document.getElementById("userForm").style.display = "block";
            document.getElementById("locationBtn").disabled = true;
        },
        () => {
            alert("Please allow location access to continue.");
        }
    );
}

function submitForm(event) {
    event.preventDefault();

    if (!locationSaved) {
        alert("Please allow location access first.");
        return;
    }

    const city = document.getElementById("city").value;
    const phone = document.getElementById("phone").value;

    const userData = {
        city,
        phone,
        location: savedLocation
    };

    localStorage.setItem("winnerFormData", JSON.stringify(userData));

    document.getElementById("finalMessage").innerText =
        "✅ Your data has been entered successfully. You will be notified once data is analyzed.";

    document.getElementById("userForm").reset();
}
