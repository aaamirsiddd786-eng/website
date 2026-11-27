
const form = document.getElementById("donorForm");

// Register donor in MySQL database
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const donor = {
        name: document.getElementById("name").value.trim(),
        city: document.getElementById("city").value.trim(),
        bloodGroup: document.getElementById("bloodGroup").value,
        phone: document.getElementById("phone").value.trim()
    };

    const message = document.getElementById("message");

    try {
        const response = await fetch("api/register.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(donor)
        });

        const text = await response.text();

        console.log("PHP response:", text);

        let result;

        try {
            result = JSON.parse(text);
        } catch {
            throw new Error("PHP error: " + text);
        }

        if (!response.ok) {
            throw new Error(result.message || "Registration failed");
        }

        message.textContent = result.message;

        if (result.success) {
            form.reset();
            searchDonors();
        }

    } catch (error) {
        message.textContent = error.message;
        console.error(error);
    }
});


// Search donors from database
async function searchDonors() {
    const group = document.getElementById("searchGroup").value;

    let url = "api/search.php";

    if (group !== "") {
        url += "?group=" + encodeURIComponent(group);
    }

    const donorList = document.getElementById("donorList");

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Search request failed");
        }

        const donors = await response.json();

        donorList.innerHTML = "";

        if (donors.length === 0) {
            donorList.textContent = "No donors found!";
            return;
        }

        donors.forEach(function(donor) {
            const card = document.createElement("div");
            card.className = "donor-card";

            const name = document.createElement("h3");
            name.textContent = donor.name;

            const city = document.createElement("p");
            city.textContent = "City: " + donor.city;

            const blood = document.createElement("p");
            blood.textContent = "Blood Group: " + donor.blood_group;

            const phone = document.createElement("p");
            phone.textContent = "Phone: " + donor.phone;

            card.append(name, city, blood, phone);
            donorList.appendChild(card);
        });

    } catch (error) {
        donorList.textContent = error.message;
        console.error(error);
    }
}


// Load donors when page opens
document.addEventListener("DOMContentLoaded", function() {
    searchDonors();
});
