// ===================================
// VocaNexa AI - Main JavaScript
// Connecting Worlds Through Voice
// ===================================

// Get HTML elements
const sourceLanguage = document.getElementById("sourceLanguage");
const targetLanguage = document.getElementById("targetLanguage");

const sourceText = document.getElementById("sourceText");
const translatedText = document.getElementById("translatedText");

const translateButton = document.getElementById("translateButton");
const clearButton = document.getElementById("clearButton");
const copyButton = document.getElementById("copyButton");

const translationStatus = document.getElementById("translationStatus");

// Translate button
translateButton.addEventListener("click", function () {

    const text = sourceText.value.trim();

    if (text === "") {
        translationStatus.textContent =
            "Please enter text to translate.";
        return;
    }

    if (sourceLanguage.value === targetLanguage.value) {
        translationStatus.textContent =
            "Please select two different languages.";
        return;
    }

    translationStatus.textContent =
        "The AI translation service has not been connected yet.";

    translatedText.value = "";

});

// Clear button
clearButton.addEventListener("click", function () {

    sourceText.value = "";
    translatedText.value = "";

    translationStatus.textContent = "Text cleared.";

});

// Copy button
copyButton.addEventListener("click", async function () {

    const text = translatedText.value.trim();

    if (text === "") {
        translationStatus.textContent =
            "There is no translation to copy.";
        return;
    }

    try {
        await navigator.clipboard.writeText(text);

        translationStatus.textContent =
            "Translation copied successfully!";

    } catch (error) {
        translationStatus.textContent =
            "Unable to copy. Please copy the text manually.";
    }

});

// Swap languages
sourceLanguage.addEventListener("change", function () {

    if (sourceLanguage.value === targetLanguage.value) {
        translationStatus.textContent =
            "Choose a different target language.";
    }

});

console.log("VocaNexa AI is running!");
