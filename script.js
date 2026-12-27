
const bandOptions = document.querySelectorAll('input[name="band"]');
const thirdDigitSection = document.querySelector('.third-digit-section');

const thirdBand = document.getElementById("band-three");


thirdDigitSection.style.display = "none";
thirdBand.style.display = "none";

for (const option of bandOptions) {
    option.addEventListener("change", function() {

        if (this.value === "4") {
            thirdDigitSection.style.display = "none";
            thirdBand.style.display = "none";
        } 
        else {
            thirdDigitSection.style.display = "block";
            thirdBand.style.display = "block";
        }

    });
}

thirdDigitSection.style.display = "none";

const colourNames = {
    0: "Black",
    1: "Brown",
    2: "Red",
    3: "Orange",
    4: "Yellow",
    5: "Green",
    6: "Blue",
    7: "Violet",
    8: "Gray",
    9: "White",
    10: "Gold",
    11: "Silver"
};

const resistorBands = [
    ["first-digit", "band-one"],
    ["second-digit", "band-two"],
    ["third-digit", "band-three"],
    ["multiplyer-digit", "band-four"],
    ["tolerance-digit", "band-five"]
];

const colourOptions = document.querySelectorAll('.colour-options input[type="radio"]');

function updateColourLabels() {
    const digitSections = document.querySelectorAll(".digit-section > div");

    const multiplierValues = {
        1: "x10",
        2: "x100",
        3: "x1,000",
        4: "x10,000",
        5: "x100,000",
        6: "x1,000,000",
        7: "x10,000,000",
        8: "x100,000,000",
        9: "x1,000,000,000",
        10: "x0.1",
        11: "x0.01"
    };

    const toleranceValues = {
        1: "1%",
        2: "2%",
        3: "0.5%",
        4: "0.25%",
        5: "0.1%",
        6: "0.05%",
        7: "5%",
        8: "10%"
    };

    for (const section of digitSections) {
        const selectedInput = section.querySelector('input[type="radio"]:checked');
        const colourLabel = section.querySelector(".selected-colour");

        if (!selectedInput || !colourLabel) continue;

        const colour = colourNames[selectedInput.value];

        if (section.classList.contains("multiplyer-section")) {
            colourLabel.textContent = `${colour} (${multiplierValues[selectedInput.value]})`;
        }
        else if (section.classList.contains("tolerance-section")) {
            colourLabel.textContent = `${colour} (${toleranceValues[selectedInput.value]})`;
        }
        else {
            colourLabel.textContent = `${colour} (${selectedInput.value})`;
        }
    }
}

function updateResistor() {
    for (const [inputName, bandId] of resistorBands) {
        const selectedInput = document.querySelector(`input[name="${inputName}"]:checked`);
        const resistorBand = document.getElementById(bandId);

        if (!selectedInput || !resistorBand) continue;

        const colour = colourNames[selectedInput.value].toLowerCase();

        const colourCodes = {
            black: "#000000",
            brown: "#79502e",
            red: "#ff0000",
            orange: "#ff8c00",
            yellow: "#ffff00",
            green: "#008000",
            blue: "#0000ff",
            violet: "#8f00ff",
            gray: "#808080",
            white: "#ffffff",
            gold: "#d4af37",
            silver: "#c0c0c0"
        };

        resistorBand.style.fill = colourCodes[colour];
    }
}

for (const option of colourOptions) {
    option.addEventListener("change", function() {
        updateColourLabels();
        updateResistor();
    });
}

updateColourLabels();
updateResistor();
