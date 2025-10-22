function showAlert() {
    alert("Hello, World!");
}

function makeTextBigger() {
    document.getElementById("inputText").style.fontSize = "24pt";
}

function changeTextStyle() {
    const textArea = document.getElementById("inputText");

    if (document.getElementById("fancyShmancy").checked) {
        textArea.style.fontWeight = "bold";
        textArea.style.color = "blue";
        textArea.style.textDecoration = "underline";  
    } else {
        textArea.style.fontWeight = "normal";
        textArea.style.color = "black";
        textArea.style.textDecoration = "none";
    }
}

function mooText() {
    const textArea = document.getElementById("inputText");
    
    textArea.value = textArea.value.toUpperCase();

    const sentences = textArea.value.split(".");
    for (let i = 0; i < sentences.length; i++) {
        sentences[i] = sentences[i].trim();
        if (sentences[i].length > 0) {
            sentences[i] += "-Moo";
        }
    }
    textArea.value = sentences.join(". ");
}

document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("bigButton").addEventListener("click", makeTextBigger);
    document.getElementById("fancyShmancy").addEventListener("change", changeTextStyle);
    document.getElementById("boringBetty").addEventListener("change", changeTextStyle);
    document.getElementById("mooButton").addEventListener("click", mooText);
});