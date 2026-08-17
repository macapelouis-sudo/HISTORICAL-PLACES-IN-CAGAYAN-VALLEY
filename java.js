/* =====================================================
   CAGAYAN HERITAGE - JAVASCRIPT
   ADDITIONAL HISTORICAL PLACES
===================================================== */


/* =====================================================
   MOBILE MENU
===================================================== */

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if (menuBtn && nav) {

    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("open");
    });

    document.querySelectorAll("nav a").forEach(link => {

        link.addEventListener("click", () => {
            nav.classList.remove("open");
        });

    });
}


/* =====================================================
   DARK MODE
===================================================== */

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            themeBtn.textContent = "☀";

            localStorage.setItem(
                "cagayanTheme",
                "dark"
            );

        } else {

            themeBtn.textContent = "☾";

            localStorage.setItem(
                "cagayanTheme",
                "light"
            );

        }

    });


    if (
        localStorage.getItem("cagayanTheme") === "dark"
    ) {

        document.body.classList.add("dark-mode");

        themeBtn.textContent = "☀";

    }

}


/* =====================================================
   SEARCH
===================================================== */

const searchInput =
    document.getElementById("searchInput");

const searchBtn =
    document.getElementById("searchBtn");

const cards =
    document.querySelectorAll(".place-card");

const noResults =
    document.getElementById("noResults");


function performSearch() {

    if (!searchInput) return;

    const query =
        searchInput.value
            .toLowerCase()
            .trim();

    let found = 0;

    cards.forEach(card => {

        const searchableText =
            (
                card.innerText +
                " " +
                (card.dataset.search || "")
            ).toLowerCase();

        if (
            query === "" ||
            searchableText.includes(query)
        ) {

            card.classList.remove("hidden");

            found++;

        } else {

            card.classList.add("hidden");

        }

    });

    if (noResults) {

        noResults.style.display =
            found === 0
                ? "block"
                : "none";

    }

}


if (searchBtn) {

    searchBtn.addEventListener(
        "click",
        performSearch
    );

}


if (searchInput) {

    searchInput.addEventListener(
        "input",
        performSearch
    );


    searchInput.addEventListener(
        "keydown",
        event => {

            if (event.key === "Enter") {

                performSearch();

            }

        }
    );

}


/* =====================================================
   FILTER BUTTONS
===================================================== */

const filterButtons =
    document.querySelectorAll(".filter-btn");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const filter =
            button.dataset.filter;

        let found = 0;

        cards.forEach(card => {

            const categories =
                card.dataset.category || "";

            if (
                filter === "all" ||
                categories.includes(filter)
            ) {

                card.classList.remove("hidden");

                found++;

            } else {

                card.classList.add("hidden");

            }

        });

        if (noResults) {

            noResults.style.display =
                found === 0
                    ? "block"
                    : "none";

        }

        if (searchInput) {

            searchInput.value = "";

        }

    });

});


/* =====================================================
   HISTORY DATA
   EXISTING + ADDITIONAL CAGAYAN PLACES
===================================================== */

const historyData = {


    /* =================================================
       01 - CALLAO CAVE
    ================================================= */

    callao: {

        content: `

            <h2>Callao Cave</h2>

            <p>
                <strong>📍 Peñablanca, Cagayan</strong>
            </p>

            <p>
                Callao Cave is one of the most important
                archaeological and natural heritage sites
                in Cagayan. It forms part of a large limestone
                cave system in Peñablanca.
            </p>

            <h3>Geological Formation</h3>

            <p>
                The cave developed through natural geological
                processes involving limestone, water,
                erosion, and the formation of underground
                chambers and passages.
            </p>

            <h3>Ancient Human Presence</h3>

            <p>
                Archaeological discoveries in Callao Cave
                provided important evidence of ancient human
                activity in the Philippines.
            </p>

            <h3>Homo luzonensis</h3>

            <p>
                Human remains discovered in the cave became
                important evidence in the recognition of
                <em>Homo luzonensis</em>, an ancient human
                species associated with Luzon.
            </p>

            <h3>National Park</h3>

            <p>
                Callao Cave was declared a national park in
                1935 through Proclamation No. 827.
            </p>

            <h3>Religious Heritage</h3>

            <p>
                One of the chambers contains a small chapel,
                where natural light enters through an opening
                in the limestone roof.
            </p>

        `

    },


    /* =================================================
       02 - DUBA CAVE
    ================================================= */

    duba: {

        content: `

            <h2>Duba Cave</h2>

            <p>
                <strong>
                    📍 Barangay San Miguel, Baggao, Cagayan
                </strong>
            </p>

            <p>
                Duba Cave is a wet cave and underground
                river system known for its limestone
                formations, water passages, and natural
                underground features.
            </p>

            <h3>Exploration</h3>

            <p>
                The cave became more widely documented
                through organized cave exploration and
                guide training activities in Baggao.
            </p>

            <h3>Skylight Falls</h3>

            <p>
                One of the notable features associated
                with Duba Cave is Skylight Falls, where
                sunlight and flowing water create a
                distinctive underground environment.
            </p>

            <h3>Natural Environment</h3>

            <p>
                The cave provides habitat for organisms
                adapted to underground environments,
                including bats.
            </p>

            <h3>Conservation</h3>

            <p>
                Responsible tourism and environmental
                conservation are important for protecting
                the cave's natural formations and water
                resources.
            </p>

        `

    },


    /* =================================================
       03 - IGUIG CALVARY HILLS
    ================================================= */

    iguig: {

        content: `

            <h2>Iguig Calvary Hills</h2>

            <p>
                <strong>
                    📍 Iguig, Cagayan
                </strong>
            </p>

            <p>
                Iguig Calvary Hills is an approximately
                11-hectare pilgrimage destination known
                for its life-size representations of the
                Stations of the Cross.
            </p>

            <h3>Origins</h3>

            <p>
                The modern Calvary Hills project was
                developed in 1982 under the leadership
                of parish priest Fr. Rogelio Cortez.
            </p>

            <h3>Stations of the Cross</h3>

            <p>
                The site contains representations of the
                traditional 14 Stations of the Cross and
                attracts pilgrims particularly during Lent
                and Holy Week.
            </p>

            <h3>Historic Church</h3>

            <p>
                The pilgrimage site is located near the
                historic St. James the Apostle Parish Church,
                one of Cagayan's notable Spanish-period
                brick churches.
            </p>

            <h3>Cagayan River</h3>

            <p>
                The elevated area provides views toward
                the Cagayan River and surrounding countryside.
            </p>

        `

    },


    /* =================================================
       04 - SAINT PHILOMENE
    ================================================= */

    philomene: {

        content: `

            <h2>Saint Philomene Parish Church</h2>

            <p>
                <strong>
                    📍 Alcala, Cagayan
                </strong>
            </p>

            <p>
                Saint Philomene Parish Church is a historic
                red-brick church that represents the
                architectural heritage of Cagayan during
                the Spanish colonial period.
            </p>

            <h3>Establishment of Alcala</h3>

            <p>
                Alcala was established as a town and parish
                in the nineteenth century.
            </p>

            <h3>Brick Construction</h3>

            <p>
                Major construction of the present church
                began in 1881 under Fr. Casimiro Gonzalez,
                O.P.
            </p>

            <h3>Local Brickmaking</h3>

            <p>
                The construction required locally produced
                bricks. Traditional kilns known as
                <em>hornos</em> were used in the production
                of construction materials.
            </p>

            <h3>Revolutionary Period</h3>

            <p>
                The church complex became connected with
                events during the Philippine Revolution
                of 1898.
            </p>

            <h3>Architectural Importance</h3>

            <p>
                Its red-brick construction makes the church
                an important example of the historic
                architectural traditions of Cagayan.
            </p>

        `

    },


    /* =================================================
       05 - BASILICA OF PIAT
    ================================================= */

    piat: {

        content: `

            <h2>
                Basilica Minore of Our Lady of Piat
            </h2>

            <p>
                <strong>
                    📍 Piat, Cagayan
                </strong>
            </p>

            <p>
                The Basilica Minore of Our Lady of Piat
                is one of the most important Marian
                pilgrimage destinations in Cagayan.
            </p>

            <h3>Arrival of the Image</h3>

            <p>
                Tradition records that the Marian image
                was brought from Macau by Dominican
                missionaries in 1604.
            </p>

            <h3>Transfer to Piat</h3>

            <p>
                The image was later transferred from
                Lal-lo to Piat in 1622.
            </p>

            <h3>Apo Baket</h3>

            <p>
                Devotees commonly refer to the image as
                <strong>Apo Baket</strong>, a title expressing
                deep local devotion.
            </p>

            <h3>Canonical Coronation</h3>

            <p>
                The image was canonically crowned in 1954.
            </p>

            <h3>Minor Basilica</h3>

            <p>
                The shrine was elevated to the rank of
                minor basilica in 1997 during the papacy
                of Pope John Paul II.
            </p>

            <h3>Pilgrimage</h3>

            <p>
                The basilica continues to attract pilgrims
                from Cagayan and neighboring provinces.
            </p>

        `

    },


    /* =================================================
       06 - ST. JAMES THE APOSTLE CHURCH
    ================================================= */

    stjames: {

        content: `

            <h2>
                St. James the Apostle Parish Church
            </h2>

            <p>
                <strong>
                    📍 Iguig, Cagayan
                </strong>
            </p>

            <p>
                St. James the Apostle Parish Church is
                one of the most recognizable historic
                brick churches in Cagayan.
            </p>

            <h3>Spanish Colonial Heritage</h3>

            <p>
                The church was constructed during the
                Spanish colonial period and reflects
                traditional brick-building techniques
                used in Northern Luzon.
            </p>

            <h3>Construction</h3>

            <p>
                Historical accounts traditionally place
                the major construction period of the
                church in the eighteenth century.
            </p>

            <h3>Flying Buttresses</h3>

            <p>
                One of its most distinctive architectural
                features is the unusual system of
                buttresses supporting the church.
            </p>

            <h3>Cagayan River</h3>

            <p>
                The church stands near the Cagayan River,
                an important historical transportation
                route for communities in the province.
            </p>

            <h3>Cultural Importance</h3>

            <p>
                The church remains an important religious
                and architectural landmark in Iguig.
            </p>

        `

    },


    /* =================================================
       07 - ST. PETER METROPOLITAN CATHEDRAL
    ================================================= */

    stpeter: {

        content: `

            <h2>
                St. Peter Metropolitan Cathedral
            </h2>

            <p>
                <strong>
                    📍 Tuguegarao City, Cagayan
                </strong>
            </p>

            <p>
                St. Peter Metropolitan Cathedral is one
                of the principal Catholic landmarks of
                Tuguegarao City and an important part of
                the religious history of Cagayan.
            </p>

            <h3>Spanish-Era Heritage</h3>

            <p>
                The cathedral is associated with the
                Spanish colonial development of the
                Cagayan Valley and the growth of Catholic
                missions in the region.
            </p>

            <h3>Brick Architecture</h3>

            <p>
                Like several historic churches in Cagayan,
                the cathedral reflects the traditional use
                of locally produced brick in colonial-era
                architecture.
            </p>

            <h3>Diocesan History</h3>

            <p>
                Tuguegarao became an important center of
                Catholic administration and religious
                activity in the valley.
            </p>

            <h3>Modern Importance</h3>

            <p>
                Today, the cathedral continues to serve
                as an important place of worship and a
                landmark in Tuguegarao City.
            </p>

        `

    },


    /* =================================================
       08 - SAN JACINTO DE POLONIA CHURCH
    ================================================= */

    sanjacinto: {

        content: `

            <h2>
                San Jacinto de Polonia Church
            </h2>

            <p>
                <strong>
                    📍 Camalaniugan, Cagayan
                </strong>
            </p>

            <p>
                San Jacinto de Polonia Church is among
                the historic Catholic churches connected
                with the early Spanish missionary history
                of Cagayan.
            </p>

            <h3>Early Missionary History</h3>

            <p>
                Camalaniugan became an important location
                during the development of Catholic missions
                along the Cagayan River.
            </p>

            <h3>Cagayan River</h3>

            <p>
                Its location near the river reflects the
                importance of waterways in the movement of
                missionaries, residents, and goods during
                the colonial period.
            </p>

            <h3>Heritage Value</h3>

            <p>
                The church forms part of the religious and
                architectural heritage of the lower
                Cagayan Valley.
            </p>

        `

    },


    /* =================================================
       09 - LAL-LO HISTORIC CHURCHES
    ================================================= */

    lallo: {

        content: `

            <h2>
                Historic Churches of Lal-lo
            </h2>

            <p>
                <strong>
                    📍 Lal-lo, Cagayan
                </strong>
            </p>

            <p>
                Lal-lo is one of the historically important
                settlements in Cagayan and was once known
                as Nueva Segovia.
            </p>

            <h3>Colonial History</h3>

            <p>
                During the Spanish period, Lal-lo became
                an important center of Catholic administration
                in Northern Luzon.
            </p>

            <h3>Former Nueva Segovia</h3>

            <p>
                The settlement became associated with the
                Diocese of Nueva Segovia before the seat
                of ecclesiastical administration was later
                transferred to Vigan.
            </p>

            <h3>Historic Churches</h3>

            <p>
                Remains and historic structures in Lal-lo
                provide evidence of the area's long religious
                and colonial history.
            </p>

            <h3>Cagayan River</h3>

            <p>
                Lal-lo's location along the Cagayan River
                contributed to its importance as a historic
                settlement and transportation center.
            </p>

        `

    },


    /* =================================================
       10 - CAPE ENGAÑO LIGHTHOUSE
    ================================================= */

    capeengano: {

        content: `

            <h2>
                Cape Engaño Lighthouse
            </h2>

            <p>
                <strong>
                    📍 Palaui Island, Santa Ana, Cagayan
                </strong>
            </p>

            <p>
                Cape Engaño Lighthouse is a historic
                Spanish-period lighthouse located on
                Palaui Island at the northeastern edge
                of Cagayan.
            </p>

            <h3>Construction</h3>

            <p>
                The lighthouse was constructed during
                the Spanish colonial period as part of
                a network of navigational stations.
            </p>

            <h3>Navigation</h3>

            <p>
                Its position overlooking the sea made it
                useful for vessels navigating the waters
                surrounding northern Luzon.
            </p>

            <h3>Architectural Heritage</h3>

            <p>
                The lighthouse complex demonstrates
                nineteenth-century engineering and
                architectural practices.
            </p>

            <h3>Scenic Location</h3>

            <p>
                Cape Engaño provides views of the Pacific
                Ocean, nearby islands, and the coastline
                of northeastern Cagayan.
            </p>

            <h3>Heritage Significance</h3>

            <p>
                Today, the lighthouse is recognized as an
                important historical and cultural landmark
                of Palaui Island.
            </p>

        `

    },


    /* =================================================
       11 - BUNKER / HISTORIC WORLD WAR II SITES
    ================================================= */

    wartime: {

        content: `

            <h2>
                World War II Heritage of Cagayan
            </h2>

            <p>
                <strong>
                    📍 Various locations in Cagayan
                </strong>
            </p>

            <p>
                Cagayan played a role in the history of
                the Second World War because of its
                strategic location in northern Luzon.
            </p>

            <h3>Strategic Location</h3>

            <p>
                The Cagayan Valley and surrounding coastal
                areas were strategically important because
                of their access to the Pacific and their
                connections with other parts of northern
                Luzon.
            </p>

            <h3>Wartime Communities</h3>

            <p>
                Local communities experienced military
                occupation, displacement, resistance, and
                major changes during the war years.
            </p>

            <h3>Historical Memory</h3>

            <p>
                Wartime sites and memorials provide
                opportunities to study the experiences of
                Cagayan communities during the twentieth
                century.
            </p>

        `

    },


    /* =================================================
       12 - PALAOUI ISLAND HERITAGE
    ================================================= */

    palaui: {

        content: `

            <h2>
                Palaui Island Heritage
            </h2>

            <p>
                <strong>
                    📍 Santa Ana, Cagayan
                </strong>
            </p>

            <p>
                Palaui Island is known for its natural
                landscape and historical importance along
                the northeastern coast of Cagayan.
            </p>

            <h3>Maritime History</h3>

            <p>
                The island's location near important
                maritime routes contributed to the need
                for navigational landmarks such as the
                Cape Engaño Lighthouse.
            </p>

            <h3>Spanish Colonial Heritage</h3>

            <p>
                The lighthouse and related structures
                reflect the Spanish colonial effort to
                improve navigation around the Philippine
                coastline.
            </p>

            <h3>Natural Heritage</h3>

            <p>
                Palaui also contains coastal forests,
                grasslands, beaches, and other natural
                environments that complement its cultural
                heritage.
            </p>

        `

    },


    /* =================================================
       13 - BASILICA / PIAT HERITAGE
    ================================================= */

    piatshrine: {

        content: `

            <h2>
                Piat Religious Heritage
            </h2>

            <p>
                <strong>
                    📍 Piat, Cagayan
                </strong>
            </p>

            <p>
                Piat developed into one of the most
                important Catholic pilgrimage centers
                in the Cagayan Valley because of devotion
                to Our Lady of Piat.
            </p>

            <h3>Marian Devotion</h3>

            <p>
                Generations of devotees have traveled
                to Piat to pray before the historic image
                of Our Lady of Piat.
            </p>

            <h3>Apo Baket</h3>

            <p>
                The affectionate title Apo Baket reflects
                the strong relationship between the
                Marian devotion and local Cagayan culture.
            </p>

            <h3>Annual Pilgrimage</h3>

            <p>
                Religious celebrations continue to bring
                together pilgrims from different towns
                and provinces.
            </p>

        `

    },


    /* =================================================
       14 - BAGGAO HERITAGE
    ================================================= */

    baggao: {

        content: `

            <h2>
                Baggao Heritage
            </h2>

            <p>
                <strong>
                    📍 Baggao, Cagayan
                </strong>
            </p>

            <p>
                Baggao contains a combination of cultural,
                historical, and natural heritage resources.
            </p>

            <h3>Cave Heritage</h3>

            <p>
                The municipality is known for cave systems
                including Duba Cave and other limestone
                formations.
            </p>

            <h3>Indigenous and Local Culture</h3>

            <p>
                The history of Baggao is connected with
                local communities and the wider cultural
                history of northeastern Cagayan.
            </p>

            <h3>Environmental Heritage</h3>

            <p>
                Forests, rivers, limestone formations, and
                caves form an important part of the
                municipality's natural heritage.
            </p>

        `

    }

};


/* =====================================================
   MODAL
===================================================== */

const modal =
    document.getElementById("historyModal");

const modalBody =
    document.getElementById("modalBody");

const closeModal =
    document.getElementById("closeModal");


function openModal(place) {

    const data =
        historyData[place];

    if (!data) {

        console.warn(
            "History data not found:",
            place
        );

        return;

    }

    modalBody.innerHTML =
        data.content;

    modal.classList.add("show");

    document.body.style.overflow =
        "hidden";

}


function closeHistoryModal() {

    modal.classList.remove("show");

    document.body.style.overflow =
        "";

}


if (closeModal) {

    closeModal.addEventListener(
        "click",
        closeHistoryModal
    );

}


if (modal) {

    modal.addEventListener(
        "click",
        event => {

            if (event.target === modal) {

                closeHistoryModal();

            }

        }
    );

}


/* =====================================================
   ESCAPE KEY - CLOSE MODAL
===================================================== */

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            closeHistoryModal();

        }

    }
);


/* =====================================================
   BACK TO TOP
===================================================== */

const topBtn =
    document.getElementById("topBtn");


if (topBtn) {

    window.addEventListener(
        "scroll",
        () => {

            if (window.scrollY > 500) {

                topBtn.classList.add("show");

            } else {

                topBtn.classList.remove("show");

            }

        }
    );


    topBtn.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}


/* =====================================================
   ACTIVE NAVIGATION
===================================================== */

const sections =
    document.querySelectorAll(
        "section[id]"
    );

const navLinks =
    document.querySelectorAll(
        "nav a"
    );


window.addEventListener(
    "scroll",
    () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 130;

            if (
                window.scrollY >= sectionTop
            ) {

                current =
                    section.getAttribute("id");

            }

        });


        navLinks.forEach(link => {

            link.classList.remove(
                "active"
            );


            if (
                link.getAttribute("href")
                === "#" + current
            ) {

                link.classList.add(
                    "active"
                );

            }

        });

    }
);


/* =====================================================
   PAGE LOAD
===================================================== */

window.addEventListener(
    "load",
    () => {

        /* Make sure the page starts at the top */
        window.scrollTo(0, 0);

        /* Start with all places visible */
        cards.forEach(card => {

            card.classList.remove("hidden");

        });

    }
);


/* =====================================================
   GLOBAL FUNCTION
   Allows HTML buttons to use:

   onclick="openModal('stjames')"

===================================================== */

window.openModal = openModal;


/* =====================================================
   END OF JAVASCRIPT
===================================================== */