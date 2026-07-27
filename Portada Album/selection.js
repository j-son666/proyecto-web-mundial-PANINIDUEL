import {Player, totalCards} from '../Base de datos/cartas.js'

var seleccionCartas=[]


//Creacion de elementos del buscador
totalCards.forEach (function(value, key) {
    const listContainer=document.querySelector("#selection-list")
    const li = document.createElement("li");
    li.classList.add("selection-item");
    li.id=value.id
    li.innerHTML = 

        `<div class="selection-item__info">
            <h2>${value.name}</h2>
            <h3>${value.equipo}</h3>
        </div>
        <span class="selection-item__pos">${value.pos}</span>
        <div class="selection-item__stats">
            <div class="stat"><span class="stat__value">${value.vel}</span><span class="stat__label">VEL</span></div>
            <div class="stat"><span class="stat__value">${value.tir}</span><span class="stat__label">TIR</span></div>
            <div class="stat"><span class="stat__value">${value.pas}</span><span class="stat__label">PAS</span></div>
            <div class="stat"><span class="stat__value">${value.reg}</span><span class="stat__label">REG</span></div>
        </div>`;
    listContainer.appendChild(li);
});




function actualizarSeleccion(array){

    const contenedores=document.querySelectorAll('.selected-card');
    contenedores.forEach(card => card.style.backgroundImage="");
    console.log(array)
    for(let i=0; i<array.length;i++){
        const contenedorActual=contenedores[i];
        if(contenedorActual){
            contenedorActual.style.backgroundImage=`url(${array[i].img})`;
        }
    }
};

//Buscador//
document.addEventListener('keyup', e=>{
    if(e.target.matches('#buscador')){
        document.querySelectorAll('.selection-item').forEach( jugador=>{
            jugador.textContent.toLocaleLowerCase().includes(e.target.value)
            ? jugador.classList.remove('filtro') : jugador.classList.add('filtro')
        }
        )
    }
})

//Seleccionar cartas
document.querySelectorAll(".selection-item").forEach(el => {
    el.addEventListener("click", e => {
        const ide = e.currentTarget.getAttribute("id");
        console.log("Se ha clickeado el id "+ide+ typeof ide);

        if (seleccionCartas.includes(totalCards.get(ide))){
            alert("No se pueden repetir cartas")
        }else if(seleccionCartas.length==5){
            alert("Solo se admiten un máximo de 5 cartas")
        }else{
            seleccionCartas.push(totalCards.get(ide));
        };


        const cartaSeleccionada=totalCards.get(ide).name;
        console.log(cartaSeleccionada);
        console.log(seleccionCartas)

        actualizarSeleccion(seleccionCartas);
    
    });
});

//Deseleccionar cartas 
document.querySelectorAll(".selected-card").forEach(el => {
    el.addEventListener("click", e => {
        const ide = e.currentTarget.getAttribute("id");
        const numeroContenedor = parseInt(ide.replace("card", ""));
        const indiceAEliminar = numeroContenedor - 1;
        let newSelecCartas=seleccionCartas.filter((card, index)=> {
            return index!==indiceAEliminar
        })
        console.log(newSelecCartas)

        seleccionCartas=newSelecCartas;
        actualizarSeleccion(seleccionCartas);
    
    });
});

//Botones de acción
document.querySelectorAll(".sel-btn").forEach(btn=>{
    btn.addEventListener("click", e=>{
        const playerSelection=document.querySelector(".player-selection");
        const id=e.currentTarget.getAttribute("id");
        if(id=="enter-selector"){
            playerSelection.classList.remove("filtro");
        } else if(id=="exit-selector"){
            playerSelection.classList.add("filtro");
        } else if(id=="mode-1"){
            if(seleccionCartas.length==5){
                localStorage.setItem("listCards", JSON.stringify(seleccionCartas));
                window.location.href ="../Cancha/cancha.html"
            }else{
                alert(`Ha seleccionado ${seleccionCartas.length}/5 cartas, complete la baraja`)
            }
        } else if(id=="mode-2" || id=="mode-3"){
            alert("Próximamente");
        }

    })
})