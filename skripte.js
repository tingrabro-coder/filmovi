//const API_URL = "http://localhost:3000";
const API_URL = "";

async function pokreni() {
    let netocno = document.getElementById("netocno");
    let tocno = document.getElementById("tocno");
    let prozor = document.getElementById("prozor");
    let naziv = document.getElementById("naziv");
    let prikaz = document.getElementById("prikaz");
    let sljedeci = document.getElementById("sljedeci");
    let nikola = document.getElementById("nikola");
    let helena = document.getElementById("helena");
    let karlo = document.getElementById("karlo");
    let tin = document.getElementById("tin");
    let pocetniOdabir = document.getElementById("pocetniOdabir");
    let container = document.getElementById("container");
    let home = document.getElementById("home");
    let navTekst = document.getElementById("navTekst");
    let randomac;
    const response = await fetch(`${API_URL}/filmovi`);
    const filmovi = await response.json();
    let korisnik;
    let osobe = [nikola, helena, karlo, tin];
    let brojacFilmova;
    

    osobe.forEach(osoba => {
        osoba.addEventListener("click", function() {
            korisnik = osoba.id;
            navTekst.innerHTML = osoba.id.toUpperCase();
            pocetniOdabir.style.display = "none";
            container.style.display = "flex";
            mjenjanjeFilma();
        });
    });
    
    function pokazivanjePostotkaOdradensti() {
        osobe.forEach((osoba, index) => {
            let brojacFilmova = 0;
            let broj = Math.ceil(filmovi.length / 4);
            let pocetak = index * broj;
            let kraj = Math.min(pocetak + broj, filmovi.length);

            for (let i = pocetak; i < kraj; i++) {
                if (filmovi[i][osoba.id] === true) {
                    brojacFilmova++;
                }
            }

            osoba.children[2].innerHTML = brojacFilmova + "/" + (kraj - pocetak);
            osoba.children[1].style.height = ((brojacFilmova / (kraj - pocetak)) * 100) + "%";
        });
    }
    pokazivanjePostotkaOdradensti();
    
    function mjenjanjeFilma() {
        if(korisnik == "nikola"){
                randomac = Math.floor(Math.random() * (filmovi.length * 0.25));
                let postoji = filmovi.slice(0, Math.ceil(filmovi.length * 0.25)).some(film => film.nikola === false);
            if(filmovi[randomac].nikola == true && postoji){
                    mjenjanjeFilma();
                }else if(!postoji){
                    return;
                }else{
                    prozor.src = filmovi[randomac].link + "?autoplay=1&controls=1&rel=0&mute=1&playsinline=1";            
                    naziv.innerHTML = filmovi[randomac].ime;
            }
            }
        
            if(korisnik == "helena"){    
                randomac = Math.floor(filmovi.length * 0.25) + Math.floor(Math.random() * Math.ceil(filmovi.length * 0.25));
                let postoji = filmovi.slice(Math.floor(filmovi.length * 0.25), Math.ceil(filmovi.length * 0.50)).some(film => film.helena === false);
                if(filmovi[randomac].helena == true && postoji){
                    mjenjanjeFilma();
                }else if(!postoji){
                    return;
                }else{
                    prozor.src = filmovi[randomac].link + "?autoplay=1&controls=1&rel=0&mute=1&playsinline=1";            
                    naziv.innerHTML = filmovi[randomac].ime;
            }
            }
        
            if(korisnik == "karlo"){    
                randomac = Math.floor(filmovi.length * 0.50) + Math.floor(Math.random() * Math.ceil(filmovi.length * 0.25));
                let postoji = filmovi.slice(Math.floor(filmovi.length * 0.50), Math.ceil(filmovi.length * 0.75)).some(film => film.karlo === false);
                if(filmovi[randomac].karlo == true && postoji){
                    mjenjanjeFilma();
                }else if(!postoji){
                    return;
                }else{
                    prozor.src = filmovi[randomac].link + "?autoplay=1&controls=1&rel=0&mute=1&playsinline=1";            
                    naziv.innerHTML = filmovi[randomac].ime;
            }
            }
        
            if(korisnik == "tin"){    
                randomac = Math.floor(filmovi.length * 0.75) + Math.floor(Math.random() * (filmovi.length - Math.floor(filmovi.length * 0.75)));
                let postoji = filmovi.slice(Math.floor(filmovi.length * 0.75)).some(film => film.tin === false);
                if(filmovi[randomac].tin == true && postoji){
                    mjenjanjeFilma();
                }else if(!postoji){
                    return;
                }
                else{
                    prozor.src = filmovi[randomac].link + "?autoplay=1&controls=1&rel=0&mute=1&playsinline=1";            
                    naziv.innerHTML = filmovi[randomac].ime;
            }
        }
    }
    
    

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
        await fetch(`${API_URL}/ocjeni/${filmovi[ProsliRandomac].ime}/1/${korisnik}`, {method: "POST"});
        sljedeciFilm();
    });
    
    netocno.addEventListener("click", function() {
        sljedeciFilm();
    });
    
    //---------------------footer-------------------------
    home.addEventListener("click", function(){
        container.style.display = "none";
        sljedeciFilm();
        pokazivanjePostotkaOdradensti();
        navTekst.innerHTML = "";
        pocetniOdabir.style.display = "flex"; 
    });
}

pokreni();