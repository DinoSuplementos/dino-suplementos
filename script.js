const botones = document.querySelectorAll(".filtros button");
const tarjetas = document.querySelectorAll(".card");

botones.forEach(boton => {

    boton.addEventListener("click", () => {

        const categoria = boton.textContent.toLowerCase();

        tarjetas.forEach(card => {

            const texto = card.innerText.toLowerCase();

            if (
                categoria.includes("creatinas") &&
                texto.includes("creatina")
            ) {
                card.style.display = "block";
            }

            else if (
                categoria.includes("proteínas") &&
                (
                    texto.includes("whey") ||
                    texto.includes("proteína") ||
                    texto.includes("truemade")
                )
            ) {
                card.style.display = "block";
            }

            else if (
                categoria.includes("pre workout") &&
                (
                    texto.includes("v8") ||
                    texto.includes("óxido") ||
                    texto.includes("cafeína")
                )
            ) {
                card.style.display = "
