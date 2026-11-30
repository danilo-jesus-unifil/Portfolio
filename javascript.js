const img = document.querySelector(".grid-img");

img.onclick = () => {
    const mostrandoRetratoAzul = img.src.includes("eu-mei-azul");
    img.src = mostrandoRetratoAzul ? "Assets/eu-mei-edit.webp" : "Assets/eu-mei-azul.webp";
    img.alt = mostrandoRetratoAzul
        ? "Selfie do Danilo Jesus em tons de rosa, uma pessoa de 19 anos com camisa branca"
        : "Selfie do Danilo Jesus em fundo branco com camisa azul e blusa preta";
};
    
document.querySelectorAll(".arandu").forEach(botao => {
    botao.addEventListener("click", () => {
        window.location.href = "projetos.html#arandu";
    });
});
    
document.querySelectorAll(".natan").forEach(botao => {
    botao.addEventListener("click", () => {
        window.location.href = "projetos.html#natan";
    });
});
    
document.querySelectorAll(".web").forEach(botao => {
    botao.addEventListener("click", () => {
        window.location.href = "projetos.html#web";
    });
});
    
document.querySelectorAll(".mini").forEach(botao => {
    botao.addEventListener("click", () => {
        window.location.href = "projetos.html#mini";
    });
});
    
document.querySelectorAll(".lua").forEach(botao => {
    botao.addEventListener("click", () => {
        window.location.href = "projetos.html#lua";
    });
});
    
document.querySelectorAll(".perfil").forEach(botao => {
    botao.addEventListener("click", () => {
        window.location.href = "projetos.html#perfil";
    });
});
