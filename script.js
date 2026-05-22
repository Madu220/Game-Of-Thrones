// PERSONAGENS

let nomes = [
    "Jon Snow",
    "Daenerys Targaryen",
    "Tyrion Lannister"
];

let textos = [
    "Guardião do Norte.",
    "Mãe dos Dragões.",
    "O mais inteligente dos Lannister."
];

let fotos = [
    "img/jon.jpg",
    "img/daenerys.jpg",
    "img/tyrion.jpg"
];

let i = 0;

// PEGAR ELEMENTOS

let nome = document.getElementById("nome");
let texto = document.getElementById("texto");
let foto = document.getElementById("foto");

let trocar = document.getElementById("trocar");
let tema = document.getElementById("tema");

let campo = document.getElementById("campo");
let mensagem = document.getElementById("mensagem");

let casaImg =
document.getElementById("casaImg");

// CLICK
// addEventListener()

trocar.addEventListener("click", function(){

    i++;

    if(i > 2){
        i = 0;
    }

    nome.innerHTML = nomes[i];
    texto.innerHTML = textos[i];
    foto.src = fotos[i];

    foto.classList.add("animacao");

});

// MOUSEOVER

foto.addEventListener("mouseover", function(){

    foto.style.transform = "scale(1.05)";

});

// MOUSEOUT

foto.addEventListener("mouseout", function(){

    foto.style.transform = "scale(1)";

});

// MODO ESCURO

tema.addEventListener("click", function(){

    document.body.classList.toggle("dark");

});

// FOCUS

campo.addEventListener("focus", function(){

    campo.classList.add("foco");

});

// BLUR

campo.addEventListener("blur", function(){

    campo.classList.remove("foco");

    let casa =
    campo.value.toLowerCase();

    if(casa == "stark"){

        mensagem.innerHTML =
        "O Norte se lembra!";

        casaImg.src =
        "img/stark.jpg";
    }

    else if(casa == "lannister"){

        mensagem.innerHTML =
        "Ouça-me rugir!";

        casaImg.src =
        "img/lannister.jpg";
    }

    else if(casa == "targaryen"){

        mensagem.innerHTML =
        "Fogo e Sangue!";

        casaImg.src =
        "img/targaryen.jpg";
    }

    else{

        mensagem.innerHTML =
        "Casa desconhecida.";

    }

});

// RELÓGIO
// setInterval()
// Uso de Date()

setInterval(function(){

    let data = new Date();

    relogio.innerHTML =
    data.toLocaleTimeString();

},1000);