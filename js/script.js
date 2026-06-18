let fotos = [];

let atual = 0;

let intervaloFoto;

let intervaloMiniatura;



document.addEventListener("DOMContentLoaded", ()=>{


    let miniaturas = document.querySelectorAll(".carrossel img");


    miniaturas.forEach(img => {


        fotos.push({

            imagem: img.src,

            data: img.dataset.data,

            legenda: img.dataset.legenda

        });


    });



    mostrarFoto(0);


    iniciarFotos();


    iniciarMiniaturas();



});






function mostrarFoto(numero){


    atual = numero;


    animacao();


    // move a miniatura ativa para o centro

    moverMiniatura();



}







function animacao(){


    let foto = document.getElementById("fotoPrincipal");


    foto.style.transform="rotateY(90deg)";



    setTimeout(()=>{


        foto.src = fotos[atual].imagem;


        document.getElementById("dataFoto").innerHTML =
        fotos[atual].data;



        document.getElementById("legenda").innerHTML =
        fotos[atual].legenda;



        foto.style.transform="rotateY(0deg)";



    },300);



}







function proximaFoto(){


    atual++;


    if(atual >= fotos.length){

        atual = 0;

    }


    mostrarFoto(atual);



}







function fotoAnterior(){


    atual--;


    if(atual < 0){

        atual = fotos.length - 1;

    }


    mostrarFoto(atual);


}








// FOTO PRINCIPAL AUTOMÁTICA


function iniciarFotos(){


    intervaloFoto = setInterval(()=>{


        proximaFoto();


    },4000);


}








// MINIATURAS ANDANDO


function iniciarMiniaturas(){


    intervaloMiniatura = setInterval(()=>{


        let carrossel = document.querySelector(".carrossel");


        carrossel.scrollLeft += 2;



        if(carrossel.scrollLeft + carrossel.clientWidth 
        >= carrossel.scrollWidth){


            carrossel.scrollLeft = 0;


        }


    },30);



}







// Centraliza miniatura clicada


function moverMiniatura(){


    let miniaturas =
    document.querySelectorAll(".carrossel img");


    if(miniaturas[atual]){


        miniaturas[atual].scrollIntoView({

            behavior:"smooth",

            inline:"center"

        });


    }


}