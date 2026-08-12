const body =
    document.body;

const opening =
    document.getElementById("opening");

const openGift =
    document.getElementById("openGift");

const music =
    document.getElementById("backgroundMusic");

const musicButton =
    document.getElementById("musicButton");

const openingPetals =
    document.getElementById("openingPetals");

const surpriseButton =
    document.getElementById("surpriseButton");

const surpriseModal =
    document.getElementById("surpriseModal");

const closeModal =
    document.getElementById("closeModal");

const confettiContainer =
    document.getElementById("confettiContainer");

const loveRain =
    document.getElementById("loveRain");


let musicPlaying = false;

let loveRainStarted = false;

let loveRainInterval = null;


/* =========================================================
LOCK PAGE SAAT OPENING
========================================================= */

if (opening) {

    body.classList.add("locked");

}


/* =========================================================
OPEN WEBSITE
========================================================= */

if (openGift) {

    openGift.addEventListener("click", () => {

        opening.classList.add(
            "hide-opening"
        );


        body.classList.remove(
            "locked"
        );


        /*
        mulai love berjatuhan
        */

        startLoveRain();


        /*
        mulai musik
        */

        if (music) {

            music.play()
                .then(() => {

                    musicPlaying = true;

                    if (musicButton) {

                        musicButton.classList.add(
                            "playing"
                        );

                    }

                })
                .catch(() => {

                    musicPlaying = false;

                });

        }


        /*
        pastikan halaman mulai dari atas
        */

        window.scrollTo({

            top: 0,

            left: 0,

            behavior: "instant"

        });


        /*
        hilangkan opening dari DOM visual
        setelah transisi selesai
        */

        setTimeout(() => {

            if (opening) {

                opening.style.display =
                    "none";

            }

        }, 1050);

    });

}


/* =========================================================
MUSIC CONTROL
========================================================= */

if (
    musicButton &&
    music
) {

    musicButton.addEventListener(
        "click",
        () => {

            if (musicPlaying) {

                music.pause();

                musicPlaying = false;

                musicButton.classList.remove(
                    "playing"
                );

                return;

            }


            music.play()
                .then(() => {

                    musicPlaying = true;

                    musicButton.classList.add(
                        "playing"
                    );

                })
                .catch(() => {

                    musicPlaying = false;

                });

        }
    );


    music.addEventListener(
        "play",
        () => {

            musicPlaying = true;

            musicButton.classList.add(
                "playing"
            );

        }
    );


    music.addEventListener(
        "pause",
        () => {

            musicPlaying = false;

            musicButton.classList.remove(
                "playing"
            );

        }
    );

}


/* =========================================================
SMOOTH REVEAL
========================================================= */

const revealItems =
    document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right, .stagger"
    );


const revealObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (
                    !entry.isIntersecting
                ) {
                    return;
                }


                requestAnimationFrame(() => {

                    entry.target.classList.add(
                        "active"
                    );

                });


                revealObserver.unobserve(
                    entry.target
                );

            });

        },

        {

            threshold: 0.12,

            rootMargin:
                "0px 0px -8% 0px"

        }

    );


revealItems.forEach(item => {

    revealObserver.observe(item);

});


/* =========================================================
STAGGER OTOMATIS
========================================================= */

const wishGrid =
    document.querySelector(
        ".wish-grid"
    );

const galleryGrid =
    document.querySelector(
        ".gallery-grid"
    );

const relationshipCard =
    document.querySelector(
        ".relationship-card"
    );


if (wishGrid) {

    wishGrid.classList.add(
        "stagger"
    );

    revealObserver.observe(
        wishGrid
    );

}


if (galleryGrid) {

    galleryGrid.classList.add(
        "stagger"
    );

    revealObserver.observe(
        galleryGrid
    );

}


if (relationshipCard) {

    relationshipCard.classList.add(
        "stagger"
    );

    revealObserver.observe(
        relationshipCard
    );

}


/* =========================================================
SUBTLE PARALLAX
========================================================= */

const parallaxItems =
    document.querySelectorAll(
        ".hero-flower, .photo-flower, .surprise-flower, .relationship-flower"
    );


let ticking =
    false;


function updateParallax() {

    const scrollY =
        window.scrollY;


    parallaxItems.forEach(
        (item, index) => {

            const speed =
                index % 2 === 0
                    ? 0.018
                    : -0.014;


            item.style.transform =
                `translate3d(
                    0,
                    ${scrollY * speed}px,
                    0
                )`;

        }
    );


    ticking = false;

}


window.addEventListener(

    "scroll",

    () => {

        if (!ticking) {

            requestAnimationFrame(
                updateParallax
            );

            ticking = true;

        }

    },

    {
        passive: true
    }

);


/* =========================================================
OPENING PETALS
========================================================= */

const flowerCharacters = [
    "🌸",
    "🌷",
    "♡"
];


function createOpeningPetal() {

    if (
        !opening ||
        !openingPetals ||
        opening.classList.contains(
            "hide-opening"
        )
    ) {

        return;

    }


    const petal =
        document.createElement(
            "span"
        );


    petal.className =
        "opening-petal";


    petal.textContent =
        flowerCharacters[
            Math.floor(
                Math.random() *
                flowerCharacters.length
            )
        ];


    petal.style.left =
        Math.random() * 100 + "%";


    petal.style.fontSize =
        Math.random() * 8 +
        9 +
        "px";


    petal.style.animationDuration =
        Math.random() * 4 +
        7 +
        "s";


    petal.style.animationDelay =
        Math.random() +
        "s";


    openingPetals.appendChild(
        petal
    );


    setTimeout(() => {

        petal.remove();

    }, 12500);

}


const openingPetalInterval =
    setInterval(
        createOpeningPetal,
        900
    );


/* =========================================================
LOVE RAIN
========================================================= */

const loveSymbols = [
    "♥",
    "♡",
    "❤",
    "💕"
];


const loveColors = [
    "#ef5b85",
    "#f472b6",
    "#fb7185",
    "#e84f7a",
    "#f9a8d4"
];


function createLove() {

    if (!loveRain) {
        return;
    }


    const love =
        document.createElement(
            "span"
        );


    love.classList.add(
        "falling-love"
    );


    /*
    ukuran love
    */

    const size =
        Math.random() * 13 +
        10;


    love.style.fontSize =
        size +
        "px";


    /*
    simbol love random
    */

    love.textContent =
        loveSymbols[
            Math.floor(
                Math.random() *
                loveSymbols.length
            )
        ];


    /*
    posisi horizontal
    */

    love.style.left =
        Math.random() * 100 +
        "%";


    /*
    durasi jatuh
    */

    const duration =
        Math.random() * 6 +
        8;


    love.style.animationDuration =
        duration +
        "s";


    /*
    delay kecil
    */

    love.style.animationDelay =
        Math.random() *
        0.8 +
        "s";


    /*
    warna
    */

    love.style.color =
        loveColors[
            Math.floor(
                Math.random() *
                loveColors.length
            )
        ];


    /*
    variasi kelas
    */

    if (size < 15) {

        love.classList.add(
            "small"
        );

    } else if (
        size > 20
    ) {

        love.classList.add(
            "big"
        );

    }


    loveRain.appendChild(
        love
    );


    /*
    hapus setelah selesai
    */

    setTimeout(() => {

        love.remove();

    }, (duration + 2) * 1000);

}


/* =========================================================
START LOVE RAIN
========================================================= */

function startLoveRain() {

    if (
        loveRainStarted ||
        !loveRain
    ) {

        return;

    }


    loveRainStarted =
        true;


    /*
    love pertama langsung muncul
    */

    for (
        let i = 0;
        i < 7;
        i++
    ) {

        setTimeout(() => {

            createLove();

        }, i * 220);

    }


    /*
    lanjut terus menerus
    */

    loveRainInterval =
        setInterval(
            createLove,
            950
        );

}


/* =========================================================
OPTIONAL STOP LOVE RAIN
========================================================= */

function stopLoveRain() {

    if (
        loveRainInterval
    ) {

        clearInterval(
            loveRainInterval
        );

        loveRainInterval =
            null;

    }


    loveRainStarted =
        false;

}


/* =========================================================
SURPRISE MODAL
========================================================= */

if (
    surpriseButton &&
    surpriseModal
) {

    surpriseButton.addEventListener(
        "click",
        () => {

            surpriseModal.classList.add(
                "show"
            );


            body.classList.add(
                "locked"
            );


            createConfetti();


            /*
            tambah sedikit love saat surprise
            */

            for (
                let i = 0;
                i < 12;
                i++
            ) {

                setTimeout(() => {

                    createLove();

                }, i * 100);

            }

        }
    );

}


/* =========================================================
CLOSE SURPRISE
========================================================= */

if (closeModal) {

    closeModal.addEventListener(
        "click",
        closeSurprise
    );

}


if (surpriseModal) {

    surpriseModal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                surpriseModal
            ) {

                closeSurprise();

            }

        }
    );

}


document.addEventListener(
    "keydown",
    event => {

        if (
            event.key ===
            "Escape" &&
            surpriseModal &&
            surpriseModal.classList.contains(
                "show"
            )
        ) {

            closeSurprise();

        }

    }
);


function closeSurprise() {

    if (!surpriseModal) {
        return;
    }


    surpriseModal.classList.remove(
        "show"
    );


    body.classList.remove(
        "locked"
    );

}


/* =========================================================
CONFETTI
========================================================= */

function createConfetti() {

    if (
        !confettiContainer
    ) {

        return;

    }


    const colors = [
        "#ef527d",
        "#f78da7",
        "#f7bdcb",
        "#ffd6df",
        "#ffffff",
        "#f5d878"
    ];


    for (
        let i = 0;
        i < 90;
        i++
    ) {

        const confetti =
            document.createElement(
                "span"
            );


        confetti.className =
            "confetti";


        confetti.style.left =
            Math.random() *
            100 +
            "%";


        confetti.style.backgroundColor =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];


        confetti.style.animationDuration =
            Math.random() *
            2.5 +
            3 +
            "s";


        confetti.style.animationDelay =
            Math.random() *
            1.2 +
            "s";


        confetti.style.transform =
            `rotate(
                ${
                    Math.random() *
                    360
                }deg
            )`;


        confettiContainer.appendChild(
            confetti
        );


        setTimeout(() => {

            confetti.remove();

        }, 6500);

    }

}


/* =========================================================
PHOTO SOFT PARALLAX
========================================================= */

const galleryImages =
    document.querySelectorAll(
        ".gallery-item img"
    );


galleryImages.forEach(image => {

    image.addEventListener(
        "load",
        () => {

            image.classList.add(
                "loaded"
            );

        }
    );

});


/* =========================================================
PAGE VISIBILITY
========================================================= */

document.addEventListener(
    "visibilitychange",
    () => {

        /*
        jika user pindah tab
        musik dipause untuk hemat resource
        */

        if (
            document.hidden &&
            music &&
            musicPlaying
        ) {

            music.pause();

        }

    }
);


/* =========================================================
PREVENT MULTIPLE CLICK OPENING
========================================================= */

let openingClicked =
    false;


if (openGift) {

    openGift.addEventListener(
        "click",
        () => {

            if (
                openingClicked
            ) {
                return;
            }


            openingClicked =
                true;


            openGift.disabled =
                true;

        },

        {
            once: true
        }

    );

}
