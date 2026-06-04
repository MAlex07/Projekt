const apiUrl = "https://retoolapi.dev/whM1ca/data";

const searchButton = document.querySelector(".btn-search");
const carList = document.getElementById("car-list");

// KERESÉS
searchButton.addEventListener("click", async () => {

    carList.innerHTML = `
        <div class="text-center text-white fs-4 mt-5">
            Betöltés...
        </div>
    `;

    try {

        // API BETÖLTÉS
        const response = await fetch(apiUrl);
        const cars = await response.json();

        // INPUTOK
        const helyszin = document
            .getElementById("helyszin")
            .value
            .trim();

        const marka = document
            .getElementById("marka")
            .value;

        const tipus = document
            .getElementById("tipus")
            .value;

        const motor = document
            .getElementById("motor")
            .value;

        const uzemanyag = document
            .getElementById("uzemanyag")
            .value;

        const hajtas = document
            .getElementById("hajtas")
            .value;

        const valto = document
            .getElementById("valto")
            .value;

        const klima = document
            .getElementById("ac")
            .checked;

        const vonohorog = document
            .getElementById("towbar")
            .checked;

        // SZŰRÉS
        const filteredCars = cars.filter(car => {

            let helyszinMatch = true;
            let markaMatch = true;
            let tipusMatch = true;
            let motorMatch = true;
            let uzemanyagMatch = true;
            let hajtasMatch = true;
            let valtoMatch = true;
            let klimaMatch = true;
            let vonohorogMatch = true;

            // HELYSZÍN
            if (helyszin !== "") {

                helyszinMatch = car["Város"]
                    .toLowerCase()
                    .includes(helyszin.toLowerCase());

            }

            // MÁRKA
            if (marka !== "Márka választás") {

                markaMatch = car["Márka"]
                    .toLowerCase()
                    .includes(marka.toLowerCase());

            }

            // TÍPUS
            if (tipus !== "Típus választás") {

                tipusMatch = car["Típus"] === tipus;

            }

            // MOTOR
            if (motor !== "Bármilyen") {

                motorMatch = car["Motor"].toString() === motor;

            }

            // ÜZEMANYAG
            if (uzemanyag !== "Bármilyen") {

                uzemanyagMatch =
                    car["Üzemanyag"] === uzemanyag;

            }

            // HAJTÁS
            if (hajtas !== "Bármilyen") {

                hajtasMatch =
                    car["Hajtás"] === hajtas;

            }

            // VÁLTÓ
            if (valto !== "Bármilyen") {

                valtoMatch =
                    car["Váltó"] === valto;

            }

            // KLÍMA
            if (klima) {

                klimaMatch =
                    car["Klima"] === true;

            }

            // VONÓHOROG
            if (vonohorog) {

                vonohorogMatch =
                    car["Vonohorog"] === true;

            }

            return (

                helyszinMatch &&
                markaMatch &&
                tipusMatch &&
                motorMatch &&
                uzemanyagMatch &&
                hajtasMatch &&
                valtoMatch &&
                klimaMatch &&
                vonohorogMatch

            );

        });

        // MEGJELENÍTÉS
        displayCars(filteredCars);

    } catch (error) {

        console.error(error);

        carList.innerHTML = `
            <div class="alert alert-danger text-center">
                Hiba történt az API betöltésekor.
            </div>
        `;
    }

});


// AUTÓK MEGJELENÍTÉSE
function displayCars(cars) {

    // NINCS TALÁLAT
    if (cars.length === 0) {

        carList.innerHTML = `
            <div class="text-center text-white fs-2 mt-5">
                Nincs találat 😢
            </div>
        `;

        return;
    }

    let html = "";

    // KÁRTYÁK
    cars.forEach(car => {

        // ELÉRHETŐSÉG
        const availableBadge = car["Elérhető"]

            ? `
                <span class="badge bg-success fs-6">
                    Elérhető
                </span>
            `

            : `
                <span class="badge bg-danger fs-6">
                    Nem elérhető
                </span>
            `;

        html += `

        <div class="col-lg-4 col-md-6 mb-4">

            <div class="card bg-dark text-white border-secondary shadow-lg h-100 rounded-4 overflow-hidden">

                <img
                    src="Pictures/auto${car.id}.png"
                    class="card-img-top"
                    style="height:240px; object-fit:cover;"
                    onerror="this.src='Pictures/default.png'"
                >

                <div class="card-body">

                    <div class="d-flex justify-content-between align-items-center mb-3">

                        <h3 class="card-title m-0">
                            ${car["Márka"]}
                        </h3>

                        <span class="badge bg-warning text-dark">
                            ${car["Típus"]}
                        </span>

                    </div>

                    <div class="mb-3">
                        ${availableBadge}
                    </div>

                    <div class="mb-2">
                        <i class="bi bi-geo-alt-fill text-danger"></i>
                        ${car["Város"]}
                    </div>

                    <div class="mb-2">
                        <i class="bi bi-fuel-pump-fill text-warning"></i>
                        ${car["Üzemanyag"]}
                    </div>

                    <div class="mb-2">
                        <i class="bi bi-speedometer2 text-info"></i>
                        ${car["Motor"]}.0L
                    </div>

                    <div class="mb-2">
                        <i class="bi bi-car-front-fill text-light"></i>
                        ${car["Hajtás"]}
                    </div>

                    <div class="mb-3">
                        <i class="bi bi-gear-fill text-secondary"></i>
                        ${car["Váltó"]}
                    </div>

                    <div class="d-flex flex-wrap gap-2">

                        ${car["Klima"] ? `
                            <span class="badge bg-info">
                                Klíma
                            </span>
                        ` : ""}

                        ${car["Vonohorog"] ? `
                            <span class="badge bg-warning text-dark">
                                Vonóhorog
                            </span>
                        ` : ""}

                    </div>

                    <div class="mt-3">
                        ${
                            car["Elérhető"]
                            ? `
                                <button
                                    class="btn btn-success w-100"
                                    onclick="reserveCar(${car.id}, '${car["Márka"]}')"
                                >
                                    Foglalás
                                </button>
                            `
                            : `
                                <button
                                    class="btn btn-secondary w-100"
                                    disabled
                                >
                                    Nem foglalható
                                </button>
                            `
                        }
                    </div>

                </div>

            </div>

        </div>

        `;
    });

    carList.innerHTML = html;
}

async function reserveCar(id, marka) {

    const confirmReservation = confirm(
        `Biztosan lefoglalod ezt az autót?\n${marka}`
    );

    if (!confirmReservation) return;

    try {

        await fetch(`${apiUrl}/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "Elérhető": false
            })
        });

        alert("Foglalás sikeres!");

        searchButton.click();

    } catch (error) {

        alert("Hiba történt a foglalás során.");
        console.error(error);

    }
}




