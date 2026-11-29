const img = document.querySelector(".grid-img");

img.onclick = () => {
    img.src = img.src.includes("eu-mei-azul")? "Assets/eu-mei-edit.png": "Assets/eu-mei-azul.jpg";
};
    