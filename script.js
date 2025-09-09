function ajouter(valeur){
    document.getElementById("ecran").value += valeur
}
function calculer() {
    try {
        document.getElementById("ecran").value = eval(document.getElementById("ecran").value);
    }
     catch (e){
        document.getElementById("ecran").value ="erreur";
     } 
}
function effacer() {
    document.getElementById("ecran").value ="";
}