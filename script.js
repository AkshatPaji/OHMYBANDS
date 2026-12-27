const bandOptions = document.querySelectorAll('input[name="band"]');
const thirdDigitSection = document.querySelector('.third-digit-section');

for (const option of bandOptions) {
    option.addEventListener("change", function() {

        if (this.value === "4") {
            thirdDigitSection.style.display = "none";
        } 
        else {
            thirdDigitSection.style.display = "block";
        }

    });
}

thirdDigitSection.style.display = "none";
