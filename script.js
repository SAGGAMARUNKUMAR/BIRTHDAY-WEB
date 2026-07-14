/* ==========================================
   HAPPY BIRTHDAY AKHILA ❤️
   Script Part 1
========================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");
    const loaderHeading = document.getElementById("loaderHeading");
    const hero = document.getElementById("hero");
    const loaderText = "preparing something special to my mine ❤️";
    let loaderIndex = 0;

    function typeLoaderText(){
        if(loaderIndex < loaderText.length){
            loaderHeading.textContent += loaderText.charAt(loaderIndex);
            loaderIndex++;
            setTimeout(typeLoaderText, 60);
        } else {
            setTimeout(() => {
                loader.style.opacity = "0";
                setTimeout(() => {
                    loader.style.display = "none";
                    hero.classList.remove("hidden");
                    hero.classList.add("fade-in");
                }, 800);
            }, 900);
        }
    }

    typeLoaderText();

});

/* ==========================================
   Elements
========================================== */

const startBtn = document.getElementById("startBtn");

const hero = document.getElementById("hero");

const giftSection = document.getElementById("giftSection");

const giftBox = document.getElementById("giftBox");

const giftGallery = document.getElementById("giftGallery");

const envelopeSection = document.getElementById("envelopeSection");

const envelope = document.getElementById("envelope");

const typingText = document.getElementById("typingText");

const letterBody = document.querySelector('.letter-body');

const readAgainBtn = document.getElementById("readAgainBtn");

let letterCompleted = false;
let scrollRevealTriggered = false;

/* ==========================================
   Birthday Letter
========================================== */

const birthdayMessage =

`My Love Akhila ❤️,

Happy Birthday to the most wonderful person in my life.

Every moment spent with you becomes a beautiful memory that I will always cherish.

Your smile brightens my darkest days,
your kindness inspires me,
and your presence makes my world complete.

On this special day,
I pray that your life is filled with happiness,
good health,
success,
peace,
and endless laughter.

May all your dreams come true,
and may every new year bring you even more reasons to smile.

Thank you for being such an amazing person in my life.

You are truly precious to me.
You are my everything, and I am grateful for every moment we share together.
you are the most beautiful person I have ever met, both inside and out.
You are the One i want to spend the rest of my life with.
You are the one i never see before and i never want to see after you.

Happy Birthday once again, Akhila.

Forever Yours,

❤️ Arun ❤️`;

/* ==========================================
   Start Surprise
========================================== */

startBtn.addEventListener("click", () => {

    hero.classList.add("hidden");

    giftSection.classList.remove("hidden");

    giftSection.classList.add("fade-in");

    startBackgroundMusic();

});

/* ==========================================
   Open Gift
========================================== */

giftBox.addEventListener("click", () => {

    giftBox.classList.add("open");

    if (giftGallery) {
        giftGallery.classList.remove("hidden");
        giftGallery.classList.add("fade-in");
    }

    setTimeout(() => {
        giftSection.classList.add("hidden");
        envelopeSection.classList.remove("hidden");
        envelopeSection.classList.add("fade-in");
    },6000);

});

/* ==========================================
   SCRIPT PART 2
   Envelope + Typewriter + Music
========================================== */

const bgMusic = document.getElementById("bgMusic");

let musicStarted = false;

function startBackgroundMusic(){
    if(musicStarted) return;

    const playPromise = bgMusic.play();
    if(playPromise !== undefined){
        playPromise.then(() => {
            musicStarted = true;
        }).catch((error) => {
            console.warn("Play blocked after interaction:", error);
        });
    }
}

function finishEnvelopeSequence(){
    letterCompleted = true;
    if (letterBody) {
        letterBody.addEventListener('scroll', checkLetterScrollEnd);
        checkLetterScrollEnd();
    }
}

function checkLetterScrollEnd(){
    if (!letterCompleted || scrollRevealTriggered || !letterBody) return;

    if (letterBody.scrollTop + letterBody.clientHeight >= letterBody.scrollHeight - 4) {
        scrollRevealTriggered = true;
        letterBody.removeEventListener('scroll', checkLetterScrollEnd);
        startPostLetterSequence();
    }
}

function startPostLetterSequence(){
    setTimeout(() => {
        revealGallery();
    },500);

    setTimeout(() => {
        revealCake();
        watchForFinalMessageScroll();
    },4500);

    setTimeout(() => {
        launchFireworks();
    },9000);
}

let finalMessageScrollListenerAdded = false;

function watchForFinalMessageScroll(){
    if (finalMessageScrollListenerAdded) return;
    finalMessageScrollListenerAdded = true;
    window.addEventListener('scroll', checkFinalMessageScroll);
    checkFinalMessageScroll();
}

function checkFinalMessageScroll(){
    const scrollBottom = window.innerHeight + window.scrollY;
    const pageHeight = document.documentElement.scrollHeight;
    if (scrollBottom >= pageHeight - 2) {
        window.removeEventListener('scroll', checkFinalMessageScroll);
        showFinalMessage();
    }
}
/* ==========================================
   Envelope Animation
========================================== */

envelope.addEventListener("click", () => {

    if (envelope.classList.contains("opened")) return;

    envelope.classList.add("opened");
    envelope.classList.add("open");

    startBackgroundMusic();

    // Open envelope flap
    gsap.to(".envelope-front",{
        rotateX:-180,
        duration:1,
        ease:"power2.inOut"
    });

    // Pull out letter
    gsap.to(".letter",{
        y:-180,
        duration:1.2,
        delay:0.4,
        ease:"back.out(1.5)",
        onComplete:()=>{

            startTyping();

        }

    });

});

/* ==========================================
   Typewriter Effect
========================================== */

let currentIndex = 0;

function startTyping(){

    typingText.innerHTML="";

    currentIndex=0;

    letterCompleted = false;
    scrollRevealTriggered = false;

    typeCharacter();

}

function typeCharacter(){

    if(currentIndex < birthdayMessage.length){

        typingText.innerHTML += birthdayMessage.charAt(currentIndex);

        currentIndex++;

        const letterBody = typingText.closest('.letter-body');
        if (letterBody) {
            letterBody.scrollTop = letterBody.scrollHeight;
        }

        setTimeout(typeCharacter,28);

    } else {
        const letterFooter = document.querySelector('.letter-footer');
        if (letterFooter) {
            letterFooter.classList.add('visible');
        }
        if (readAgainBtn) {
            readAgainBtn.classList.remove('hidden');
        }
        speakText(birthdayMessage);
        finishEnvelopeSequence();
    }

}

function speakText(text){
    if (!('speechSynthesis' in window)) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
}

function initSliderButtons(){
    document.querySelectorAll(".slider-btn").forEach(button=>{
        button.addEventListener("click",()=>{
            const gallery=document.getElementById(button.dataset.target);
            const amount=250;
            if(button.classList.contains("slider-next")){
                gallery.scrollBy({
                    left:amount,
                    behavior:"smooth"
                });
            }else{
                gallery.scrollBy({
                    left:-amount,
                    behavior:"smooth"
                });
            }
        });
    });
}

if (document.readyState !== 'loading') {
    initSliderButtons();
} else {
    document.addEventListener('DOMContentLoaded', initSliderButtons);
}

if (readAgainBtn) {
    readAgainBtn.addEventListener('click', () => {
        typingText.innerHTML = '';
        currentIndex = 0;
        readAgainBtn.classList.add('hidden');
        const letterFooter = document.querySelector('.letter-footer');
        if (letterFooter) {
            letterFooter.classList.remove('visible');
        }
        typeCharacter();
    });
}

/* ==========================================
   Script Part 2 continue
========================================== */

/* ==========================================
   Show Music After Letter Opens
========================================== */

/* ==========================================
   SCRIPT PART 3
   Hearts • Roses • Gallery • Cake
========================================== */

const gallery = document.getElementById("gallery");
const cakeSection = document.getElementById("cakeSection");
const giftGalleryGrid = document.getElementById("giftGalleryGrid");
const memoryGalleryGrid = document.getElementById("memoryGalleryGrid");

/* ==========================================
   Floating Hearts
========================================== */

function createHeart(){

    const heart=document.createElement("div");

    heart.innerHTML="❤";

    heart.className="floating-heart";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(18+Math.random()*22)+"px";

    heart.style.animationDuration=(6+Math.random()*5)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },11000);

}

setInterval(createHeart,450);

/* ==========================================
   Falling Roses
========================================== */

const roses=["🌹","🥀","🌺"];

function createRose(){

    const rose=document.createElement("div");

    rose.className="rose";

    rose.innerHTML=roses[Math.floor(Math.random()*roses.length)];

    rose.style.left=Math.random()*100+"vw";

    rose.style.fontSize=(24+Math.random()*18)+"px";

    rose.style.animationDuration=(8+Math.random()*4)+"s";

    document.body.appendChild(rose);

    setTimeout(()=>{

        rose.remove();

    },12000);

}

setInterval(createRose,1400);

/* ==========================================
   Sparkles
========================================== */

function sparkle(){

    const star=document.createElement("div");

    star.className="sparkle";

    star.innerHTML="✨";

    star.style.left=Math.random()*100+"vw";

    star.style.top=Math.random()*100+"vh";

    star.style.fontSize=(10+Math.random()*18)+"px";

    document.body.appendChild(star);

    setTimeout(()=>{

        star.remove();

    },2200);

}

setInterval(sparkle,300);

/* ==========================================
   Show Gallery
========================================== */

function revealGallery(){

    gallery.classList.remove("hidden");

    gallery.classList.add("fade-in");

    gsap.from(".photo-card",{

        opacity:0,

        y:80,

        duration:1,

        stagger:.25,

        ease:"power3.out"

    });

}

/* ==========================================
   Show Cake
========================================== */

function revealCake(){

    cakeSection.classList.remove("hidden");

    cakeSection.classList.add("fade-in");

    gsap.from(".cake",{

        scale:.3,

        rotation:360,

        duration:1.5,

        ease:"elastic.out(1,0.4)"

    });

    const cakeKnife = document.querySelector(".cake-knife");
    if (cakeKnife) {
        gsap.fromTo(cakeKnife,{
            y:-100,
            opacity:0
        },{
            y:20,
            opacity:1,
            duration:1.2,
            delay:0.8,
            ease:"power2.out"
        });
    }

    const cakeSlice = document.querySelector('.cake-slice');
    if (cakeSlice) {
        gsap.set(cakeSlice, {opacity: 0, x: 0, rotation: -6});
    }

    const cake = document.querySelector('.cake');
    if (cake) {
        cake.addEventListener('click', triggerCakeCut);
    }
}

let cakeCut = false;

function triggerCakeCut() {
    if (cakeCut) return;
    cakeCut = true;

    const cakeKnife = document.querySelector('.cake-knife');
    const cakeSlice = document.querySelector('.cake-slice');
    const cake = document.querySelector('.cake');

    if (!cakeKnife || !cakeSlice || !cake) return;

    const tl = gsap.timeline();
    tl.to(cakeKnife, {
        rotation: -10,
        x: -15,
        y: 10,
        duration: 0.35,
        ease: 'power2.out'
    })
    .to(cakeKnife, {
        x: 10,
        y: 60,
        rotation: 40,
        duration: 0.55,
        ease: 'power3.in'
    }, '>-0.05')
    .to(cakeSlice, {
        opacity: 1,
        x: 160,
        rotation: -18,
        duration: 0.8,
        ease: 'power2.out'
    }, '<0.1')
    .to(cake, {
        x: -12,
        duration: 0.5,
        ease: 'power1.out'
    }, '<0.15');
}

/* ==========================================
   Trigger Sequence
========================================== */

/* Removed duplicate envelope click sequence here.
   The reveal flow is now driven only after the letter typing completes. */

/* ==========================================
   Floating Text Animation
========================================== */

gsap.to(".hero h1",{

    y:15,

    duration:2,

    repeat:-1,

    yoyo:true,

    ease:"sine.inOut"

});

gsap.to(".gift-box",{

    y:-20,

    duration:2,

    repeat:-1,

    yoyo:true,

    ease:"power1.inOut"

});/* ==========================================
   SCRIPT PART 4
   Fireworks • Finale • Balloons
========================================== */

const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

let fireworks = [];

function resizeCanvas(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

/* ===========================
   Firework Class
=========================== */

class Firework{

    constructor(){

        this.x = Math.random()*canvas.width;
        this.y = Math.random()*canvas.height*0.5;

        this.particles=[];

        for(let i=0;i<80;i++){

            this.particles.push({

                x:this.x,
                y:this.y,

                dx:(Math.random()-0.5)*8,

                dy:(Math.random()-0.5)*8,

                life:100,

                color:`hsl(${Math.random()*360},100%,60%)`

            });

        }

    }

    update(){

        this.particles.forEach(p=>{

            p.x+=p.dx;

            p.y+=p.dy;

            p.dy+=0.03;

            p.life--;

        });

    }

    draw(){

        this.particles.forEach(p=>{

            ctx.beginPath();

            ctx.arc(p.x,p.y,2,0,Math.PI*2);

            ctx.fillStyle=p.color;

            ctx.fill();

        });

    }

}

/* ===========================
   Animation Loop
=========================== */

function animateFireworks(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    fireworks.forEach((fw,index)=>{

        fw.update();

        fw.draw();

        if(fw.particles[0].life<=0){

            fireworks.splice(index,1);

        }

    });

    requestAnimationFrame(animateFireworks);

}

animateFireworks();

/* ===========================
   Launch Fireworks
=========================== */

function launchFireworks(){

    let count=0;

    const interval=setInterval(()=>{

        fireworks.push(new Firework());

        count++;

        if(count>=18){

            clearInterval(interval);

        }

    },350);

}

/* ===========================
   Balloons
=========================== */

function createBalloon(){

    const balloon=document.createElement("div");

    balloon.className="balloon";

    balloon.innerHTML="🎈";

    balloon.style.left=Math.random()*100+"vw";

    balloon.style.fontSize=(35+Math.random()*25)+"px";

    balloon.style.animationDuration=(8+Math.random()*4)+"s";

    document.body.appendChild(balloon);

    setTimeout(()=>{

        balloon.remove();

    },12000);

}

setInterval(createBalloon,1200);

/* ===========================
   Finale Screen
=========================== */

function showFinalMessage(){

    const final=document.createElement("div");

    final.className="final-screen";

    final.innerHTML=`

        <h1>🎉 Happy Birthday Akhila ❤️</h1>

        <p>

        May every dream you have come true,

        and may happiness stay with you forever.

        </p>

        <h2>Forever Yours ❤️</h2>

        <h3>Arun</h3>

    `;

    document.body.appendChild(final);

    gsap.from(final,{

        opacity:0,

        scale:.5,

        duration:1.5,

        ease:"back.out(1.7)"

    });

}

/* ===========================
   Start Finale
=========================== */

