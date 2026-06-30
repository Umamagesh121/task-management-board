const cards = document.querySelectorAll(".card");
const lists = document.querySelectorAll(".list");

// Cards
cards.forEach(card => {
    card.addEventListener("dragstart", dragStart);
    card.addEventListener("dragend", dragEnd);
});

// Lists
lists.forEach(list => {
    list.addEventListener("dragover", dragOver);
    list.addEventListener("dragenter", dragEnter);
    list.addEventListener("dragleave", dragLeave);
    list.addEventListener("drop", dragDrop);
});

// Drag starts
function dragStart(e) {
    e.dataTransfer.setData("text/plain", e.target.id);
}

// Drag ends
function dragEnd(e) {
    console.log("Drag End");
}

// Allow dropping
function dragOver(e) {
    e.preventDefault();
}

// Highlight list
function dragEnter(e) {
    e.preventDefault();
    this.classList.add("over");
}

// Remove highlight
function dragLeave() {
    this.classList.remove("over");
}

// Drop card
function dragDrop(e) {
    e.preventDefault();

    const id = e.dataTransfer.getData("text/plain");
    const card = document.getElementById(id);

    this.appendChild(card);
    this.classList.remove("over");
}