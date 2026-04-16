document.addEventListener("DOMContentLoaded", function () {

    // TIMELINE DATA
    const timelineData = {
        2013: {
            img: "/images/2013.png",
            title: "2013",
            text: "CocoPure Solutions, a corporation that started business selling loose chemical products. The business grew by leaps and bounds trading all sortts of process chemicals to a wide spectrum of industries in the Philippines."
        },
        2015: {
            img: "/images/2015.png",
            title: "2015",
            text: "CocoPure Solutions, a corporation that started business selling loose chemical products. The business grew by leaps and bounds trading all sortts of process chemicals to a wide spectrum of industries in the Philippines."
        },
        2016: {
            img: "/images/2016.png",
            title: "2016",
            text: "CocoPure Solutions, a corporation that started business selling loose chemical products. The business grew by leaps and bounds trading all sortts of process chemicals to a wide spectrum of industries in the Philippines."
        },
        2018: {
            img: "/images/2018.png",
            title: "2018",
            text: "CocoPure Solutions, a corporation that started business selling loose chemical products. The business grew by leaps and bounds trading all sortts of process chemicals to a wide spectrum of industries in the Philippines."
        },
        2021: {
            img: "/images/2021.png",
            title: "2021",
            text: "CocoPure Solutions, a corporation that started business selling loose chemical products. The business grew by leaps and bounds trading all sortts of process chemicals to a wide spectrum of industries in the Philippines."
        }
    };

    const years = Object.keys(timelineData);
    let index = 0;
    let interval;
    let aboutMode = false;

    // ELEMENTS
    const imgEl = document.getElementById("timeline-img");
    const titleEl = document.getElementById("timeline-title");
    const textEl = document.getElementById("timeline-description");
    const buttons = document.querySelectorAll(".year-buttons button");

    const left = document.querySelector(".timeline-left");
    const right = document.querySelector(".timeline-right");

    // FADE UPDATE

    function fadeUpdate(data, useFade = true) {

        if (!useFade) {
            imgEl.src = data.img;
            titleEl.textContent = data.title;
            textEl.textContent = data.text;
            return;
        }

        left.classList.add("fade-out");
        right.classList.add("fade-out");

        setTimeout(() => {

            imgEl.src = data.img;
            titleEl.textContent = data.title;
            textEl.textContent = data.text;

            left.classList.remove("fade-out");
            right.classList.remove("fade-out");

        }, 500);
    }

    // UPDATE FUNCTION
    function updateTimeline(year, useFade = true) {
        const data = timelineData[year];

        fadeUpdate(data, useFade);

        buttons.forEach(btn => {
            btn.classList.remove("active");
            if (btn.dataset.year === year) {
                btn.classList.add("active");
            }
        });
    }

    // AUTO PLAY
    function startAutoPlay() {
        clearInterval(interval);

        interval = setInterval(() => {
            index = (index + 1) % years.length;
            updateTimeline(years[index], true);
        }, 5000);
    }

    // RESET AUTO PLAY
    function resetAutoPlay() {
        clearInterval(interval);
        startAutoPlay();
    }

    // BUTTON CLICK EVENTS
    buttons.forEach((btn) => {
        btn.addEventListener("click", function () {
            const year = this.dataset.year;
            index = years.indexOf(year);

            updateTimeline(year, true);
            resetAutoPlay();
        });
    });

    // ABOUT MODE
    const aboutLink = document.querySelector("#aboutLink");

    if (aboutLink) {
        aboutLink.addEventListener("click", function () {

            aboutMode = true;

            index = 0;

            updateTimeline(years[index], false);

            clearInterval(interval);

            setTimeout(() => {

                startAutoPlay();

            }, 10000);
        });
    }

    updateTimeline(years[0], false);
    startAutoPlay();

});