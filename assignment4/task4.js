
// Get HTML elements
let text = document.getElementById("text-container");

let colorbox = document.getElementById("colorbox");
let colorchange = document.getElementById("colorchange");

let fontsize = document.getElementById("fontsize");

let italic = document.getElementById("italic");
let underline = document.getElementById("underline");
let bold = document.getElementById("bold");

let list = document.getElementById("list");

let getstyle = document.getElementById("getstyle");
let cssProps = document.getElementById("css-props");


// Change text color
colorchange.addEventListener("click", function () {
    if (colorbox.value.trim() !== "") {
        text.style.color = colorbox.value.trim();
    }
});


// Change font size
fontsize.addEventListener("input", function () {
    text.style.fontSize = fontsize.value + "px";
});


// Italic button
italic.addEventListener("click", function () {
    if (text.style.fontStyle === "italic") {
        text.style.fontStyle = "normal";
    } else {
        text.style.fontStyle = "italic";
    }
});


// Underline button
underline.addEventListener("click", function () {
    if (text.style.textDecoration === "underline") {
        text.style.textDecoration = "none";
    } else {
        text.style.textDecoration = "underline";
    }
});


// Bold button
bold.addEventListener("click", function () {
    if (text.style.fontWeight === "bold") {
        text.style.fontWeight = "normal";
    } else {
        text.style.fontWeight = "bold";
    }
});


// Change font family
list.addEventListener("change", function () {
    text.style.fontFamily = list.value;
});


// Get CSS properties
getstyle.addEventListener("click", function () {

    let style = window.getComputedStyle(text);

    let css = "color: " + style.color + "; ";

    css += "font-size: " + style.fontSize + "; ";

    css += "font-family: " + style.fontFamily + "; ";

    css += "text-decoration: " + style.textDecoration + "; ";

    css += "font-style: " + style.fontStyle + "; ";

    css += "font-weight: " + style.fontWeight + "; ";

    css += "line-height: " + style.lineHeight + "; ";

    css += "text-align: " + style.textAlign + "; ";

    css += "letter-spacing: " + style.letterSpacing + "; ";

    css += "word-spacing: " + style.wordSpacing + ";";

    cssProps.textContent = css;
});
