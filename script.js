// é um objeto pronto javascript

// todo objeto tem métodos

// o método é uma função

// função é uma ação



// TIPOS DE DADOS EM JAVASCRIPT
//1 -> String = texto
//2 -> Number = numeros


// Sempre mapear os elementos que serão ulilizados



// Eventos -> clique, passar o rato

// Variável -> caixinha onde armazenamos algo

let Botaoprimario = document.querySelector(".Botaoprimario")

console.log(document.querySelector("img.ativo").classList)

Botaoprimario.onclick = function entrar(){
    document.querySelector("img.ativo").classList.remove("ativo")
}

const botaoPrimario = document.querySelector(".Botaoprimario");

if (botaoPrimario) {
    botaoPrimario.addEventListener("click", () => {
        document.querySelector("#servicos")?.scrollIntoView({ behavior: "smooth" });
    });
}
