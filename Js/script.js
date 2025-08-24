const plusBTN = document.querySelectorAll(".fa-plus-circle")
const minusBTN = document.querySelectorAll(".fa-minus-circle")
const trashBTN = document.querySelectorAll(".fa-trash-alt")
const heartBTN = document.querySelectorAll(".fa-heart")

const totalVAR = document.querySelector(".total")
const upriceVAR = document.querySelectorAll(".unit-price")
const qttVARs = document.querySelectorAll(".quantity")

const cardBOX = document.querySelectorAll(".card")

let total = 0

plusBTN.forEach((btn, index) => {
    // increase qty
    btn.addEventListener("click", () => {
        // update total
        let currentQty = parseInt(qttVARs[index].textContent);
        let unitPrice = parseFloat(upriceVAR[index].textContent);
        qttVARs[index].textContent = currentQty + 1;
        total += unitPrice;
        totalVAR.textContent = total.toFixed(2);
    });
});

minusBTN.forEach((btn, index) => {
    // decrease qty
    btn.addEventListener("click", () => {
        // update total
        let currentQty = parseInt(qttVARs[index].textContent);
        let unitPrice = parseFloat(upriceVAR[index].textContent);
        if (currentQty > 0) {
            qttVARs[index].textContent = currentQty - 1;
            total -= unitPrice;
            totalVAR.textContent = total.toFixed(2);
        }
    });
});

trashBTN.forEach((btn, index) => {
    // remove card
    btn.addEventListener("click", () => {
        // delete item
        const card = btn.closest(".card");
        if (card) {
            card.remove()
        }
    });
});

function toggleHeartColor(el) {
    // change style
    el.classList.toggle("liked");
    el.style.color = el.classList.contains("liked") ? "darkred" : "";
}

heartBTN.forEach((btn) => {
    // like item
    btn.addEventListener("click", () => {
        // toggle like
        toggleHeartColor(btn);
    });
});
