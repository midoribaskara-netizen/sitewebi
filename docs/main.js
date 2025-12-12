
// fonction changement de mode
function changemode(){
    const body=document.body;
    const btn=document.getElementById("mode-btn"); 

    body.classList.toggle("dark-mode"); // ajout enleve la classe dark mode

// changement de texte selon les boutons
    if(body.classList.contains("dark-mode")){
        btn.textContent="Mode Family";
    } else {
        btn.textContent="Mode Espion";
    }
}

// attente de chargement de tous les pages
document.addEventListener("DOMContentLoaded", ()=>{

    const cartes = document.querySelectorAll(".tab-card"); // recuperations des cartes
//pour chaque carte (bonus tabs)
    cartes.forEach(carte => {
        carte.addEventListener("click", ()=>{
            const isOnlyOneVisible = Array.from(cartes).every(crte => crte.classList.contains("hidden") || crte === carte); // verification de si la carte est visible seule

            if(isOnlyOneVisible){
                // Si la carte cliquée est seule visible, on réaffiche toutes
                cartes.forEach(crte => crte.classList.remove("hidden"));
            } else {
                // Sinon on cache les autres
                cartes.forEach(crte => {
                    if(crte !== carte){
                        crte.classList.add("hidden");
                    } else {
                        crte.classList.remove("hidden"); // on montre celle cliqué
                    }
                });
            }
        });
    });

// Menu burger
    const burgerBtn = document.getElementById("burger-btn");
    const burgerMenu = document.getElementById("burger-menu");// menu caché

//ouverture et fermeture du menu
    burgerBtn.addEventListener("click", ()=>{
        burgerMenu.classList.toggle("open");
    });


// ferme quand on clique ailleurs
    document.addEventListener("click", function(event){
        if(!burgerMenu.contains(event.target) && event.target !== burgerBtn){
            burgerMenu.classList.remove("open");
        }
    });
// empeche la femeture immédiate
    burgerBtn.addEventListener("click", function(event){
        event.stopPropagation(); 
    });

});


