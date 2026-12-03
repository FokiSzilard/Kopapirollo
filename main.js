document.getElementById('ujrakezdes').style.visibility = 'hidden' 

let felhasznalok = [
    {
        felhasznalonev: "szuperadmin",
        email: "szuperadmin@turr.hu",
        nyeresSzam: 0
    },
];

function felhasznaloGyar(felhaszalonev,email)
{
    return{
        felhasznalonev: felhaszalonev,
        email:email,
        nyeresSzam:0
    }
}


let userPoint = 0;
let computerPoint = 0;

let gyoztek=0;
let Nev
let bejelentkezettPont; 

function adatMentes(){
    let playerName = document.forms["adatok"]["playerName"].value 
    let playerEmail = document.forms["adatok"]["email"].value
    try {
        if (!nevEllenorzes(playerName)) throw new Error()
        if (!emailEllenorzes(playerEmail)) throw new Error()
    } catch (error) {
        return false
    }
    const felhaszAdat = felhasznaloGyar(playerName,playerEmail)
    felhasznalok.push(felhaszAdat)
    document.getElementById("hibaUzenet").innerHTML = "Sikeres regisztráció"
    console.log("Sikeres", felhasznalok)
    bejelentkezettPont = felhasznalok.find(felhasznalok => felhasznalok.felhasznalonev == Nev).nyeresSzam
    document.getElementById('pontszam').innerHTML = `pontszámod: ${bejelentkezettPont}` 
}


function nevEllenorzes(nev){
    const pattern = /^[a-zA-Z]+$/
    try {
        if(nev.length < 7) throw "Túl rövid a név"
        if(nev.length > 21) throw "Túl hosszú a név"
        if(!pattern.test(nev)) throw "Ne tartalmazzon számot"
        if(letezoNev(nev)) throw "Egy felhasználónévre csak egy fiókot lehet regisztrálni"
    } catch (error) {
        document.getElementById("hibaUzenet").innerHTML = error
        return false
    }
    Nev = nev
    return true
}

function letezoNev(nev){
    for (i = 0; i < felhasznalok.length; i++){
        if (felhasznalok[i].felhasznalonev == nev)
        {
            return true
        }
    }
    return false
}

function emailEllenorzes(email){
    try {
        if(!email.includes('@')) throw "tartalmaznia kell @ karaktert"
        const name = email.split('@')[0]
        const domain = email.split('@')[1]

        if(!name) throw "Nincs előtagja az emailnak"

        if(!domain) throw "Add meg a domain részét az emailnek"

        if(!domain.includes('.')) throw "A domainnek tartalmaznia kell pontot"

        const pontjobb = domain.split('.')[1]

        if(!pontjobb) throw "A pont után nincs végződés"

        if(/[\s@]/.test(name)) throw "Nem tartalmazhat szóközt az email"

        if(letezoEmail(email)) throw "Egy email-címre csak egy fiókot lehet regisztrálni"

    } catch (error) {
        document.getElementById("hibaUzenet").innerHTML = error
        return false
    }
    return true
}

function letezoEmail(email)
{
    for (i = 0; i < felhasznalok.length; i++){
        if (felhasznalok[i].email == email)
        {
            return true
        }
    }
    return false
}


function jatek(userChoice){
    if(userPoint == 10 || computerPoint == 10){
        gyoztek=1
        document.getElementById("regisztraciogomb").removeAttribute('disabled')
        document.getElementById("bejelentkezesgomb").removeAttribute('disabled')
        if (userPoint == 10){
            document.getElementById('vegeredmeny').innerHTML = `Végeredmény: ${Nev} győzött`
            bejelentkezettPont++;
            document.getElementById('pontszam').innerHTML = `pontszámod: ${bejelentkezettPont}` 
        }
        else{
            document.getElementById('vegeredmeny').innerHTML = `Végeredmény: gép győzött`
        }
    }
    if (gyoztek==1){
    document.getElementById('ujrakezdes').style.visibility = 'visible' 
        return
    }
    if (Nev == null || Nev == ""){
        document.getElementById("jatekHiba").innerHTML = "előbb töltsd ki az ürlapot"
        return
    }
    document.getElementById('hibaUzenet').innerHTML = ""
    document.getElementById("jatekHiba").innerHTML = ""
    document.getElementById("regisztraciogomb").setAttribute('disabled','true')
    document.getElementById("bejelentkezesgomb").setAttribute('disabled','true')
    let choice = ["ko","papir","ollo"]
    let random = Math.floor(Math.random()*3)
    
    let computerChoice = choice[random]

    for (let i = 0; i < choice.length; i++){
        document.getElementById(`${choice[i]}`).classList.remove('kivalasztott')
    }
    document.getElementById(`${userChoice}`).className += 'kivalasztott'
    document.getElementById('vegeredmeny').innerHTML = ""



    document.getElementById("gepkep").src = `img/${computerChoice}.png`

    if (userChoice == computerChoice)
        {
            //dontetlen
            console.log("dontetlen"+ computerChoice)
            document.getElementById('vegeredmeny').innerHTML = "Döntetlen"
        }
    else if((userChoice == "ko" & computerChoice == "papir")
        || (userChoice == "papir" & computerChoice == "ollo")
        || (userChoice == "ollo" & computerChoice == "ko")
        )
        {
            //gep gyoz
            computerPoint++;
            console.log("vesztes"+ computerChoice)
            document.getElementById('vegeredmeny').innerHTML = `${Nev} Vesztett` 
            document.getElementById('computerPoints').innerHTML = computerPoint
        }
    else if((userChoice == "papir" & computerChoice == "ko")
        || (userChoice=="ollo" & computerChoice == "papir")
        || (userChoice=="ko" & computerChoice == "ollo")
    )
        {
            userPoint++;
            console.log("gyoztes"+ computerChoice)
            document.getElementById('vegeredmeny').innerHTML = `${Nev} Győzött` 
            document.getElementById('playerPoints').innerHTML = userPoint
        }
}

function ujrakezdes(){
    document.getElementById('ujrakezdes').style.visibility = 'hidden' 
    userPoint = 0
    document.getElementById('playerPoints').innerHTML = userPoint
    computerPoint = 0
    document.getElementById('computerPoints').innerHTML = computerPoint
    gyoztek = 0
    document.getElementById("gepkep").src = ""
}

function adatEgyeztetes(){
    let playerName = document.forms["adatok"]["playerName"].value 
    let playerEmail = document.forms["adatok"]["email"].value 

    let emailletezik;
    let nevletezik;
    for (i=0; i < felhasznalok.length; i++)
    {
        if (felhasznalok[i].felhasznalonev == playerName)
        {
            nevletezik = true
        }
        if (felhasznalok[i].email == playerEmail)
        {
            emailletezik = true
        }
    }

    if(emailletezik & nevletezik)
    {
        Nev = playerName
        document.getElementById('hibaUzenet').innerHTML = "Sikeres Bejelentkezés!"
        bejelentkezettPont = felhasznalok.find(felhasznalok => felhasznalok.felhasznalonev == playerName).nyeresSzam
        document.getElementById('pontszam').innerHTML = `pontszámod: ${bejelentkezettPont}`     
    }
    else if(emailletezik & !nevletezik)
    {
        document.getElementById('hibaUzenet').innerHTML = "Hibás felhasználó név"
    }
    else if(!emailletezik & nevletezik)
    {
        document.getElementById('hibaUzenet').innerHTML = "Hibás email cím"
    }
    else{
        document.getElementById('hibaUzenet').innerHTML = "Nem létező felhasználó!" 
    }
}