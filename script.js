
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

        updateColourLabels();
        updateResistor();
        calculateResistance();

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

const multiplierValues = {
    1: 10,
    2: 100,
    3: 1000,
    4: 10000,
    5: 100000,
    6: 1000000,
    7: 10000000,
    8: 100000000,
    9: 1000000000,
    10: 0.1,
    11: 0.01
};

const toleranceValues = {
    1: 1,
    2: 2,
    3: 0.5,
    4: 0.25,
    5: 0.1,
    6: 0.05,
    7: 5,
    8: 10
};

const colourOptions = document.querySelectorAll('.colour-options input[type="radio"]');

function updateColourLabels() {
    
    const digitSections = document.querySelectorAll(".digit-section > div");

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
        calculateResistance();
    });
}

updateColourLabels();
updateResistor();

function formatResistance(value) {

    if (value >= 1000000) {
        return `${Number((value / 1000000).toFixed(3))} MΩ`;
    }

    if (value >= 1000) {
        return `${Number((value / 1000).toFixed(3))} kΩ`;
    }

    return `${Number(value.toFixed(3))} Ω`;
}

function selectColour(inputName, value) {

    const option = document.querySelector(
        `input[name="${inputName}"][value="${value}"]`
    );

    if (!option) {
        return false;
    }

    option.checked = true;
    return true;
}

const lookupInput = document.getElementById("reverse-lookup");
const applyButton = document.getElementById("apply-button");

function parseResistance(value) {

    value = value.trim().toLowerCase();

    let multiplier = 1;

    if (value.endsWith("k")) {
        multiplier = 1000;
        value = value.slice(0, -1);
    }
    else if (value.endsWith("m")) {
        multiplier = 1000000;
        value = value.slice(0, -1);
    }

    if (value === "") {
        return null;
    }

    const resistance = Number(value) * multiplier;

    if (!Number.isFinite(resistance) || resistance <= 0) {
        return null;
    }

    return resistance;
}

function resistanceToBands(resistance) {

    const bandType = document.querySelector('input[name="band"]:checked').value;
    const digitCount = bandType === "4" ? 2 : 3;

    const digitNames = [
        "first-digit",
        "second-digit",
        "third-digit"
    ];

    for (const [key, multiplier] of Object.entries(multiplierValues)) {

        const digits = resistance / multiplier;

        if (!Number.isInteger(digits)) continue;

        const digitString = digits.toString();

        if (digitString.length !== digitCount) continue;

        if (digitString[0] === "0") continue;

        let valid = true;

        for (let i = 0; i < digitCount; i++) {
            if (!selectColour(digitNames[i], Number(digitString[i]))) {
                valid = false;
                break;
            }
        }

        if (!valid) continue;

        if (!selectColour("multiplyer-digit", key)) {
            continue;
        }

        return true;
    }

    return false;
}

applyButton.addEventListener("click", function() {

    const resistance = parseResistance(lookupInput.value);

    if (resistance === null) {
        alert("Enter a valid resistance value!");
        return;
    }

    let success = false;

    document.getElementById("four-band").checked = true;

    thirdDigitSection.style.display = "none";
    thirdBand.style.display = "none";

    success = resistanceToBands(resistance);

    if (!success) {

        document.getElementById("five-band").checked = true;

        thirdDigitSection.style.display = "block";
        thirdBand.style.display = "block";

        success = resistanceToBands(resistance);
    }

    if (!success) {
        alert("This resistance cannot be represented!");
        return;
    }

    updateColourLabels();
    updateResistor();
    calculateResistance();

});

function calculateResistance() {
    const bandType = document.querySelector('input[name="band"]:checked').value;

    const firstDigit = document.querySelector('input[name="first-digit"]:checked').value;
    const secondDigit = document.querySelector('input[name="second-digit"]:checked').value;
    const thirdDigit = document.querySelector('input[name="third-digit"]:checked').value;
    const multiplier = document.querySelector('input[name="multiplyer-digit"]:checked').value;
    const tolerance = document.querySelector('input[name="tolerance-digit"]:checked').value;

    let digits;

    if (bandType === "4") {
        digits = firstDigit + secondDigit;
    } 
    else {
        digits = firstDigit + secondDigit + thirdDigit;
    }

    const resistance = Number(digits) * multiplierValues[multiplier];
    const tolerancePercentage = toleranceValues[tolerance];

    const minimum = resistance - (resistance * tolerancePercentage / 100);
    const maximum = resistance + (resistance * tolerancePercentage / 100);

    document.getElementById("resistance-value").textContent = formatResistance(resistance);
    document.getElementById("tolerance-value").textContent = `± ${tolerancePercentage}%`;
    document.getElementById("min-value").textContent = formatResistance(minimum);
    document.getElementById("max-value").textContent = formatResistance(maximum);
}

calculateResistance();