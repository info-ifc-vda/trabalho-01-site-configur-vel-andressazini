const navbar = document.getElementById("navbar");
navbar.classList.add("claro");

const sinopse = document.getElementById("sinopse");
sinopse.classList.add("claro");

const elenco = document.getElementById("elenco");
elenco.classList.add("claro");

const curiosidades = document.getElementById("curiosidades");
curiosidades.classList.add("claro");

const textoCuriosidades = document.getElementById("textoCuriosidades");

const textoSinopse = document.getElementById("textoSinopse");

const textoMenu = document.getElementById("textoMenu");

const textoMenu2 = document.getElementById("textoMenu2");

const textoMenu3 = document.getElementById("textoMenu3");

const titulo = document.getElementById("titulo");





function MudarTema(){
    if(navbar.classList.contains('claro')){
        textoMenu.classList.add('text-white');
        textoMenu2.classList.add('text-white');
        textoMenu3.classList.add('text-white');
        titulo.classList.add('text-white');
        navbar.classList.add('bg-dark');
        navbar.classList.remove('btn-light');
        navbar.classList.add('btn-dark');
        navbar.classList.remove('claro');
        navbar.classList.add('escuro');

        sinopse.classList.remove('text-dark');
        sinopse.classList.add('bg-dark');
        sinopse.classList.add('text-white');
        sinopse.classList.remove('claro');
        sinopse.classList.add('escuro');

        elenco.classList.remove('text-dark');
        elenco.classList.add('bg-dark');
        elenco.classList.add('text-white');
        elenco.classList.remove('claro');
        elenco.classList.add('escuro');

        curiosidades.classList.remove('text-dark');
        curiosidades.classList.add('bg-dark');
        curiosidades.classList.add('text-white');
        curiosidades.classList.remove('claro');
        curiosidades.classList.add('escuro');

    } else if(navbar.classList.contains('escuro')){
        textoMenu.classList.remove('text-white');
        textoMenu2.classList.remove('text-white');
        textoMenu3.classList.remove('text-white');
        titulo.classList.remove('text-white');
        navbar.classList.remove('bg-dark');
        navbar.classList.add('bg-light');
        navbar.classList.add('text-dark');
        navbar.classList.remove('btn-dark');
        navbar.classList.add('btn-light');
        navbar.classList.remove('escuro');
        navbar.classList.add('claro');

        sinopse.classList.remove('bg-dark');
        sinopse.classList.remove('text-white');
        sinopse.classList.add('bg-light');
        sinopse.classList.add('text-dark');
        sinopse.classList.remove('escuro');
        sinopse.classList.add('claro');

        elenco.classList.remove('bg-dark');
        elenco.classList.remove('text-white');
        elenco.classList.add('bg-light');
        elenco.classList.add('text-dark');
        elenco.classList.remove('escuro');
        elenco.classList.add('claro');

        curiosidades.classList.remove('bg-dark');
        curiosidades.classList.remove('text-white');
        curiosidades.classList.add('bg-light');
        curiosidades.classList.add('text-dark');
        curiosidades.classList.remove('escuro');
        curiosidades.classList.add('claro');
        }
}

function MudarFotoImpala() {
    const imagemGrande = document.querySelector('.curiosidades-1 img');
    imagemGrande.src = 'img/curiosidades-carro.jpg';
    textoCuriosidades.textContent = "Impala 67: O carro de Dean, carinhosamente chamado de 'Baby', é considerado um dos personagens principais."
}

function MudarFotoFinal() {
    const imagemGrande = document.querySelector('.curiosidades-1 img');
    imagemGrande.src = 'img/curiosidades-final.jpg';
    textoCuriosidades.textContent = "A série encerrou sua jornada em 19 de novembro de 2020. O final de Supernatural (episódio 15x20, 'Carry On') foi projetado para ser um encerramento emocional e definitivo para os irmãos Winchester, focado no tema de aceitação e legado."
}

function MudarFotoCriador() {
    const imagemGrande = document.querySelector('.curiosidades-1 img');
    imagemGrande.src = 'img/criador-trabalho.png';
    textoCuriosidades.textContent = " Eric Kripke, que também criou The Boys, planejou originalmente a série para cinco temporadas"
}

function MudarFotoLongevidade() {
    const imagemGrande = document.querySelector('.curiosidades-1 img');
    imagemGrande.src = 'img/temporadas-trabalho.png';
    textoCuriosidades.textContent = " Tornou-se a série de fantasia mais longa da TV americana, com 327 episódios."
}

function AdicionarSinopse() {
    // textoSinopse.textContent = "Supernatural é uma série que acompanha os irmãos Sam e Dean Winchester, dois caçadores de criaturas sobrenaturais que percorrem os Estados Unidos em um Chevrolet Impala preto investigando casos paranormais e enfrentando seres como fantasmas, demônios, vampiros, lobisomens, bruxas e anjos caídos. Após a misteriosa morte da mãe deles, ainda na infância, o pai dos irmãos dedica a vida a caçar forças malignas e treina os filhos para seguirem o mesmo caminho. Anos depois, Sam tenta abandonar essa vida para viver normalmente, mas retorna à estrada quando Dean aparece pedindo ajuda para encontrar o pai desaparecido. A partir daí, os dois embarcam em uma jornada marcada por perdas, segredos familiares e batalhas cada vez mais perigosas, descobrindo que possuem um papel central em uma guerra entre Céu, Inferno e forças antigas capazes de destruir o mundo. Ao longo de 15 temporadas, a série mistura terror, suspense, ação, drama e humor, desenvolvendo profundamente a relação entre os irmãos e mostrando como amizade, lealdade e sacrifício se tornam essenciais diante de ameaças apocalípticas. Além dos monstros e batalhas épicas, a trama também explora temas emocionais como culpa, livre-arbítrio, redenção e o peso das escolhas, tornando a história muito mais do que apenas uma caça a criaturas sobrenaturais."
    textoSinopse.style.display = "block";
}

function EsconderSinopse() {
    //textoSinopse.textContent = " "
    textoSinopse.style.display = "none";
}
