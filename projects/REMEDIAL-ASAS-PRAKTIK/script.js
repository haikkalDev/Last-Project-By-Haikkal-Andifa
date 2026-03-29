var textareaEl = document.getElementById('textarea');
var totalCounterEl = document.getElementById('total-counter');
var remainingCounterEl = document.getElementById('remaining-counter');

textareaEl.addEventListener("keyup", () => {
    updateCounter()
});

updateCounter();

function updateCounter() {
    totalCounterEl.innerText = textareaEl.value.length;
    remainingCounterEl.innerText =
    textareaEl.getAttribute("max-width") - textareaEl.value.length;
}