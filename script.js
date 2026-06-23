function makeList() {

    let destination = document.getElementById("destination").value
    let days = document.getElementById("days").value
    let weather = document.getElementById("weather").value
    let activity = document.getElementById("activity").value

    days = Number(days)

    if (destination == "" || days == 0 || isNaN(days)) {
        alert("Please fill in destination and number of days")
        return
    }

    let list = ""

    if (days > 10) {
        list += "<p>This is a long trip so pack extra!</p>"
    }

    list += "<h3>Trip to " + destination + "</h3>"

    let shirts = days
    let pants = Math.ceil(days / 3)

    list += "<b>Clothes</b><br>"
    list += "- " + shirts + " shirts<br>"
    list += "- " + pants + " pants<br>"
    list += "- " + days + " pairs of socks<br>"

    if (weather == "Cold") {
        list += "- jacket<br>"
        list += "- gloves<br>"
    }

    if (weather == "Hot") {
        list += "- cap<br>"
        list += "- sunglasses<br>"
    }

    if (weather == "Rainy") {
        list += "- umbrella<br>"
        list += "- raincoat<br>"
    }

    list += "<br><b>Documents</b><br>"
    list += "- passport<br>"
    list += "- tickets<br>"
    list += "- hotel booking<br>"

    list += "<br><b>Gadgets</b><br>"
    list += "- phone<br>"
    list += "- charger<br>"
    list += "- power bank<br>"

    if (days > 7) {
        list += "- extra charger cable<br>"
    }

    list += "<br><b>Emergency</b><br>"
    list += "- medicine<br>"
    list += "- first aid kit<br>"
    list += "- backup cash<br>"

    list += "<br><b>Activity Items</b><br>"

    if (activity == "Beach") {
        list += "- sunscreen<br>"
        list += "- sunglasses<br>"
        list += "- beach towel<br>"
        list += "- swimwear<br>"
    }

    if (activity == "Hiking") {
        list += "- water bottle<br>"
        list += "- torch<br>"
        list += "- hiking shoes<br>"
        list += "- energy snacks<br>"
    }

    if (activity == "Photography") {
        list += "- camera<br>"
        list += "- memory card<br>"
        list += "- extra batteries<br>"
        list += "- camera bag<br>"
    }

    if (activity == "Normal") {
        list += "- no special items needed<br>"
    }

    let foundCountry = null

    for (let i = 0; i < travelDatabase.length; i++) {
        if (destination.toLowerCase() == travelDatabase[i].country.toLowerCase()) {
            foundCountry = travelDatabase[i]
        }
    }

    if (foundCountry != null) {

        list += "<br><b>Country Info</b><br>"
        list += "- Capital: " + foundCountry.capital + "<br>"
        list += "- Currency: " + foundCountry.currency + "<br>"
        list += "- Language: " + foundCountry.language + "<br>"
        list += "- Power Adapter: " + foundCountry.adapter + "<br>"

        list += "<br><b>Recommended Clothes for " + foundCountry.country + "</b><br>"
        for (let i = 0; i < foundCountry.clothes.length; i++) {
            list += "- " + foundCountry.clothes[i] + "<br>"
        }

        list += "<br><b>Useful Gadgets</b><br>"
        for (let i = 0; i < foundCountry.gadgets.length; i++) {
            list += "- " + foundCountry.gadgets[i] + "<br>"
        }

        list += "<br><b>Travel Tips for " + foundCountry.country + "</b><br>"
        for (let i = 0; i < foundCountry.tips.length; i++) {
            list += "- " + foundCountry.tips[i] + "<br>"
        }

    } else {
        list += "<br><i>No country data found for " + destination + "</i><br>"
    }

    list += "<br><b>Airport Checklist</b><br>"
    for (let i = 0; i < airportChecklist.length; i++) {
        list += "- " + airportChecklist[i] + "<br>"
    }

    list += "<br><b>General Travel Tips</b><br>"
    for (let i = 0; i < commonTravelTips.length; i++) {
        list += "- " + commonTravelTips[i] + "<br>"
    }

    if (weather == "Hot") {
        list += "<br><b>Hot Weather Extras</b><br>"
        for (let i = 0; i < weatherExtras.hot.length; i++) {
            list += "- " + weatherExtras.hot[i] + "<br>"
        }
    }

    if (weather == "Cold") {
        list += "<br><b>Cold Weather Extras</b><br>"
        for (let i = 0; i < weatherExtras.cold.length; i++) {
            list += "- " + weatherExtras.cold[i] + "<br>"
        }
    }

    if (weather == "Rainy") {
        list += "<br><b>Rainy Weather Extras</b><br>"
        for (let i = 0; i < weatherExtras.rainy.length; i++) {
            list += "- " + weatherExtras.rainy[i] + "<br>"
        }
    }

    document.getElementById("result").innerHTML = list
    document.getElementById("saveArea").style.display = "block"

}

function saveTrip() {

    let currentResult = document.getElementById("result").innerHTML

    if (currentResult == "") {
        alert("Generate a packing list first")
        return
    }

    let oldTrips = localStorage.getItem("myTrips")

    if (oldTrips == null) {
        oldTrips = []
    } else {
        oldTrips = JSON.parse(oldTrips)
    }

    let newTrip = {
        date: new Date().toLocaleDateString(),
        packing: currentResult
    }

    oldTrips.push(newTrip)

    localStorage.setItem("myTrips", JSON.stringify(oldTrips))

    showSavedTrips()

    alert("Trip saved!")

}

function showSavedTrips() {

    let savedArea = document.getElementById("savedTrips")
    let trips = localStorage.getItem("myTrips")

    if (trips == null) {
        savedArea.innerHTML = "No saved trips yet"
        return
    }

    trips = JSON.parse(trips)

    let text = ""

    for (let i = 0; i < trips.length; i++) {
        text += "<div class='tripBox'>"
        text += "<h3>Trip " + (i + 1) + "</h3>"
        text += "Saved on: " + trips[i].date + "<br><br>"
        text += trips[i].packing
        text += "<br>"
        text += "<button onclick='deleteTrip(" + i + ")'>Delete</button>"
        text += "</div>"
    }

    savedArea.innerHTML = text

}

function deleteTrip(number) {

    let trips = localStorage.getItem("myTrips")
    trips = JSON.parse(trips)
    trips.splice(number, 1)
    localStorage.setItem("myTrips", JSON.stringify(trips))
    showSavedTrips()

}

showSavedTrips()
