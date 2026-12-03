//const API_URL = "http://localhost:3000";
const API_URL = "";

async function pokreni() {
    let netocno = document.getElementById("netocno");
    let tocno = document.getElementById("tocno");
    let prozor = document.getElementById("prozor");
    let naziv = document.getElementById("naziv");
    let prikaz = document.getElementById("prikaz");
    let sljedeci = document.getElementById("sljedeci");
    let randomac;
    const response = await fetch(`${API_URL}/filmovi`);
    const filmovi = await response.json();

    
    function mjenjanjeFilma() {
        let postoji = filmovi.some(film => film.znam == 0);
        randomac = Math.floor(Math.random() * filmovi.length);
        if(filmovi[randomac].znam == 1 && postoji){
            mjenjanjeFilma();
        }else{
            prozor.src = filmovi[randomac].link + "?autoplay=1&controls=1&rel=0&mute=1&playsinline=1";            
            naziv.innerHTML = filmovi[randomac].ime;
        }
    }
    mjenjanjeFilma();
    

    prikaz.addEventListener("click", function() {
        naziv.style.visibility = "visible";
        prikaz.style.display = "none";
        sljedeci.style.display = "block";
    });

    function sljedeciFilm() {
        naziv.style.visibility = "hidden";
        mjenjanjeFilma();
        sljedeci.style.display = "none";
        prikaz.style.display = "block";
    }
    
    tocno.addEventListener("click", async function() {
        let ProsliRandomac = randomac;
        await fetch(`${API_URL}/ocjeni/${filmovi[ProsliRandomac].ime}/1`, {method: "POST"});
        sljedeciFilm();
    });
    netocno.addEventListener("click", function() {
        sljedeciFilm();
    });
}

pokreni();