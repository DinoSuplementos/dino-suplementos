const botones = document.querySelectorAll(".filtros button");
const tarjetas = document.querySelectorAll(".card");

botones.forEach((boton) => {

    boton.addEventListener("click", () => {

        const categoria = boton.dataset.cat;

        tarjetas.forEach((card) => {

            if (categoria === "todos") {
                card.style.display = "block";
                return;
            }

            if (card.classList.contains(categoria)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});
