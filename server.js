const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.static(__dirname));
app.use(express.json());

const db = new Pool({
    host: "dpg-dc8m6dmc6qcc73feqfe0-a.frankfurt-postgres.render.com",
    user: "root",
    password: "UlcuUKnASYz6k0xxiFOgSnt7W6pkuoIm",
    database: "filmovi_yvam",
    port: 5432,
    ssl: {
        rejectUnauthorized: false
    }
});

app.get("/filmovi", (req, res) => {
    db.query("SELECT * FROM film ORDER BY id", (err, rezultat) => {
        res.json(rezultat.rows);
    });
});

app.get("/pregledi", (req, res) =>{
   db.query("SELECT * FROM korisnik ORDER BY id ASC", (err, rezultat) =>{
      res.json(rezultat.rows); 
   });
});

app.post("/dodavanjePregleda/:korisnik", (req, res) =>{
    let korisnik = req.params.korisnik;
    db.query("UPDATE korisnik SET brojpregleda = brojpregleda + 1 WHERE ime = $1", [korisnik]);
    res.send("Pregledano");
});

app.post("/ocjeni/:ime/:ocjena/:korisnik", (req, res) => {
    const ime = req.params.ime;
    const ocjena = req.params.ocjena;
    const korisnik = req.params.korisnik;
    db.query(`UPDATE film SET ${korisnik} = $1 WHERE ime = $2`,[ocjena, ime]);
    res.send("Ocjena spremljena!");
});

app.listen(3000, () => {
    console.log("Server radi na portu 3000");
});