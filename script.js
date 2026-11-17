var language = "de";
function changeLanguage() {
    if (language == "de") {
        english = document.querySelectorAll(".en");
        for (const element of english) {
            console.log({ element });
            element.style.display = "block";
        }
        deutsch = document.querySelectorAll(".de");
        for (const element of deutsch) {
            console.log({ element });
            element.style.display = "none";
        }
        language = "en";
    } else {
        english = document.querySelectorAll(".en");
        for (const element of english) {
            console.log({ element });
            element.style.display = "none";
        }
        deutsch = document.querySelectorAll(".de");
        for (const element of deutsch) {
            console.log({ element });
            element.style.display = "block";
        }
        language = "de";
    }
}