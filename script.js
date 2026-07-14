/*=========================================================
        A LITTLE CORNER FOR GUNGUN 🌸
        SCRIPT.JS
        PART 1
=========================================================*/

/*==================================
        ELEMENTS
===================================*/

// Pages

const loadingScreen = document.getElementById("loadingScreen");
const welcomePage = document.getElementById("welcomePage");
const passwordPage = document.getElementById("passwordPage");

const card1 = document.getElementById("card1");
const card2 = document.getElementById("card2");
const card3 = document.getElementById("card3");
const card4 = document.getElementById("card4");
const card5 = document.getElementById("card5");
const card6 = document.getElementById("card6");

const memoryPage = document.getElementById("memoryPage");
const endingPage = document.getElementById("endingPage");

// Buttons

const welcomeBtn = document.getElementById("welcomeBtn");

const card1Btn = document.getElementById("card1Btn");
const card2Btn = document.getElementById("card2Btn");
const card3Btn = document.getElementById("card3Btn");
const card4Btn = document.getElementById("card4Btn");
const card5Btn = document.getElementById("card5Btn");
const memoryBtn = document.getElementById("memoryBtn");

const replayBtn = document.getElementById("replayBtn");

const musicBtn = document.getElementById("musicBtn");

// Music

const bgMusic = document.getElementById("bgMusic");

/*==================================
        PAGE ARRAY
===================================*/

const pages = [

welcomePage,
passwordPage,

card1,
card2,
card3,
card4,
card5,
card6,

memoryPage,
endingPage

];

/*==================================
        APP STATE
===================================*/

const app = {

password:"143",

musicPlaying:false,

currentMemory:0,

totalMemories:16

};

/*==================================
        HIDE ALL PAGES
===================================*/

function hideAllPages(){

pages.forEach(page=>{

page.classList.add("hidden");

});

}

/*==================================
        SHOW PAGE
===================================*/

function showPage(page){

hideAllPages();

page.classList.remove("hidden");

page.classList.add("fadeIn");

}

/*==================================
        CHANGE PAGE
===================================*/

function changePage(current,next){

current.classList.add("fadeOut");

setTimeout(()=>{

current.classList.add("hidden");

current.classList.remove("fadeOut");

showPage(next);

},450);

}

/*==================================
        LOADING SCREEN
===================================*/

window.addEventListener("load",()=>{

hideAllPages();

setTimeout(()=>{

loadingScreen.classList.add("fadeOut");

setTimeout(()=>{

loadingScreen.style.display="none";

showPage(welcomePage);

},500);

},2500);

});

/*==================================
        MUSIC
===================================*/

function playMusic(){

bgMusic.volume=.35;

bgMusic.play();

app.musicPlaying=true;

musicBtn.innerHTML="🔊";

}

function pauseMusic(){

bgMusic.pause();

app.musicPlaying=false;

musicBtn.innerHTML="🔇";

}

musicBtn.addEventListener("click",()=>{

if(app.musicPlaying){

pauseMusic();

}

else{

playMusic();

}

});

/*==================================
        WELCOME
===================================*/

welcomeBtn.addEventListener("click",()=>{

changePage(

welcomePage,

passwordPage

);

});

/*==================================
        PARTS
===================================*/

/*

PART 2

Password System

*/

/*

PART 3

Cards Navigation

*/

/*

PART 4

Memory Slider
Ending
Replay
Petals
Confetti

*/
/*=========================================================
        SCRIPT.JS
        PART 2
        PASSWORD SYSTEM
=========================================================*/

/*==================================
        PASSWORD ELEMENTS
===================================*/

const passwordInput =
document.getElementById("passwordInput");

const passwordDots =
document.querySelectorAll(".dot");

const keypadButtons =
document.querySelectorAll(".key");

const clearKey =
document.getElementById("clearKey");

const enterKey =
document.getElementById("enterKey");

const passwordMessage =
document.getElementById("passwordMessage");

/*==================================
        UPDATE DOTS
===================================*/

function updateDots(){

    passwordDots.forEach(dot=>{

        dot.classList.remove("active");

    });

    for(let i=0;i<passwordInput.value.length;i++){

        passwordDots[i].classList.add("active");

    }

}

/*==================================
        KEYPAD NUMBERS
===================================*/

keypadButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        if(passwordInput.value.length>=3){

            return;

        }

        passwordInput.value+=button.textContent.trim();

        updateDots();

    });

});

/*==================================
        CLEAR BUTTON
===================================*/

clearKey.addEventListener("click",()=>{

    passwordInput.value=
    passwordInput.value.slice(0,-1);

    updateDots();

});

/*==================================
        SHAKE EFFECT
===================================*/

function shakePassword(){

    const card=document.querySelector(".passwordCard");

    card.classList.add("passwordError");

    setTimeout(()=>{

        card.classList.remove("passwordError");

    },450);

}

/*==================================
        RESET PASSWORD
===================================*/

function resetPassword(){

    passwordInput.value="";

    updateDots();

}

/*==================================
        SUCCESS
===================================*/

function unlockWebsite(){

    passwordMessage.style.color="#4CAF50";

    passwordMessage.innerHTML="❤️ Welcome Gungun";

    playMusic();

    setTimeout(()=>{

        changePage(

            passwordPage,

            card1

        );

    },900);

}

/*==================================
        FAILURE
===================================*/

function wrongPassword(){

    passwordMessage.style.color="#ff4f87";

    passwordMessage.innerHTML="❌ Wrong Password";

    shakePassword();

    resetPassword();

}

/*==================================
        VERIFY
===================================*/

function verifyPassword(){

    if(passwordInput.value===app.password){

        unlockWebsite();

    }

    else{

        wrongPassword();

    }

}

/*==================================
        ENTER BUTTON
===================================*/

enterKey.addEventListener("click",()=>{

    verifyPassword();

});

/*==================================
        KEYBOARD SUPPORT
===================================*/

document.addEventListener("keydown",(e)=>{

    if(passwordPage.classList.contains("hidden")){

        return;

    }

    if(e.key>="0" && e.key<="9"){

        if(passwordInput.value.length<3){

            passwordInput.value+=e.key;

            updateDots();

        }

    }

    if(e.key==="Backspace"){

        passwordInput.value=
        passwordInput.value.slice(0,-1);

        updateDots();

    }

    if(e.key==="Enter"){

        verifyPassword();

    }

});

/*==================================
        CLEAR MESSAGE
===================================*/

passwordInput.addEventListener("input",()=>{

    if(passwordMessage.innerHTML!==""){

        passwordMessage.innerHTML="";

    }

});
/*=========================================================
        SCRIPT.JS
        PART 3
        MESSAGE CARD FLOW
=========================================================*/

/*==================================
        CARD 1
===================================*/

card1Btn.addEventListener("click",()=>{

    changePage(
        card1,
        card2
    );

});

/*==================================
        CARD 2
===================================*/

card2Btn.addEventListener("click",()=>{

    changePage(
        card2,
        card3
    );

});

/*==================================
        CARD 3
===================================*/

card3Btn.addEventListener("click",()=>{

    changePage(
        card3,
        card4
    );

});

/*==================================
        CARD 4
===================================*/

card4Btn.addEventListener("click",()=>{

    changePage(
        card4,
        card5
    );

});

/*==================================
        CARD 5
===================================*/

card5Btn.addEventListener("click",()=>{

    changePage(
        card5,
        card6
    );

});

/*==================================
        CARD 6
===================================*/

memoryBtn.addEventListener("click",()=>{

    changePage(
        card6,
        memoryPage
    );

    initializeMemory();

});

/*==================================
        AUTO FADE
===================================*/

const messageCards=[

card1,
card2,
card3,
card4,
card5,
card6

];

messageCards.forEach(card=>{

    card.classList.add("fadeIn");

});

/*==================================
        MEMORY INITIALIZATION
===================================*/

function initializeMemory(){

    app.currentMemory=0;

    if(typeof showMemory==="function"){

        showMemory(app.currentMemory);

    }

}
/*=========================================================
        SCRIPT.JS
        PART 4
        MEMORY + ENDING + REPLAY
=========================================================*/

/*==================================
        MEMORY ELEMENTS
===================================*/

const memoryImage = document.getElementById("memoryImage");
const memoryCaption = document.getElementById("memoryCaption");
const memoryCounter = document.getElementById("memoryCounter");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

/*==================================
        MEMORY DATA
===================================*/

const memories = [

{image:"photo1.jpg",caption:"The beginning of our beautiful friendship. ❤️"},
{image:"photo2.jpg",caption:"One smile, countless memories. 🌸"},
{image:"photo3.jpg",caption:"A day worth remembering."},
{image:"photo4.jpg",caption:"Moments like these are priceless."},
{image:"photo5.jpg",caption:"Thank you for always being there."},
{image:"photo6.jpg",caption:"Every picture has a story."},
{image:"photo7.jpg",caption:"A memory I'll always treasure."},
{image:"photo8.jpg",caption:"Happiness captured forever."},
{image:"photo9.jpg",caption:"Another unforgettable moment."},
{image:"photo10.jpg",caption:"Friendship makes everything brighter."},
{image:"photo11.jpg",caption:"A beautiful chapter of our journey."},
{image:"photo12.jpg",caption:"Some memories never fade."},
{image:"photo13.jpg",caption:"Every laugh was worth it."},
{image:"photo14.jpg",caption:"One more page in our story."},
{image:"photo15.jpg",caption:"Grateful for every moment."},
{image:"photo16.jpg",caption:"The story continues... ❤️"}

];

/*==================================
        SHOW MEMORY
===================================*/

function showMemory(index){

    app.currentMemory=index;

    memoryImage.style.opacity="0";

    setTimeout(()=>{

        memoryImage.src=memories[index].image;

        memoryCaption.textContent=memories[index].caption;

        memoryCounter.textContent=
        `${index+1} / ${memories.length}`;

        memoryImage.style.opacity="1";

    },250);

}

/*==================================
        NEXT
===================================*/

nextBtn.addEventListener("click",()=>{

    if(app.currentMemory<memories.length-1){

        showMemory(app.currentMemory+1);

    }

    else{

        changePage(

            memoryPage,

            endingPage

        );

    }

});

/*==================================
        PREVIOUS
===================================*/

prevBtn.addEventListener("click",()=>{

    if(app.currentMemory>0){

        showMemory(app.currentMemory-1);

    }

});

/*==================================
        REPLAY
===================================*/

replayBtn.addEventListener("click",()=>{

    app.currentMemory=0;

    showMemory(0);

    changePage(

        endingPage,

        welcomePage

    );

});

/*==================================
        PETALS
===================================*/

function createPetal(){

    const petal=document.createElement("div");

    petal.className="petal";

    petal.innerHTML="🌸";

    petal.style.left=Math.random()*100+"vw";

    petal.style.fontSize=

    (18+Math.random()*18)+"px";

    petal.style.animationDuration=

    (6+Math.random()*5)+"s";

    document.body.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },11000);

}

setInterval(createPetal,700);

/*==================================
        IMAGE PRELOAD
===================================*/

memories.forEach(memory=>{

    const img=new Image();

    img.src=memory.image;

});

/*==================================
        KEYBOARD
===================================*/

document.addEventListener("keydown",(e)=>{

    if(memoryPage.classList.contains("hidden")) return;

    if(e.key==="ArrowRight"){

        nextBtn.click();

    }

    if(e.key==="ArrowLeft"){

        prevBtn.click();

    }

});

/*==================================
        MOBILE SWIPE
===================================*/

let startX=0;

memoryImage.addEventListener("touchstart",(e)=>{

    startX=e.touches[0].clientX;

});

memoryImage.addEventListener("touchend",(e)=>{

    let endX=e.changedTouches[0].clientX;

    if(startX-endX>60){

        nextBtn.click();

    }

    if(endX-startX>60){

        prevBtn.click();

    }

});

console.log("❤️ Website Loaded Successfully ❤️");