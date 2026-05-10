// INTRO

const intro = document.getElementById("intro");
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {
  intro.classList.add("hide");
});


// TYPING EFFECT

const text = "My Smartest Person.";
const typingElement = document.getElementById("typing");

let index = 0;

function typeText(){

  if(index < text.length){

    typingElement.innerHTML += text.charAt(index);

    index++;

    setTimeout(typeText, 90);
  }

}

typeText();


// MESSAGE BUTTON

const btn = document.getElementById("btn");
const hiddenBox = document.getElementById("hiddenBox");

btn.addEventListener("click", () => {

  hiddenBox.classList.toggle("show");

  if(hiddenBox.classList.contains("show")){

    btn.innerHTML = "I Believe In You ✨";

    // auto scroll smooth
    setTimeout(() => {

      hiddenBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

    }, 200);

  }else{

    btn.innerHTML = "Open Message";

  }

});


// FLOATING LIGHTS

function createLight(){

  const light = document.createElement("div");

  light.style.position = "fixed";

  light.style.width = Math.random() * 5 + 2 + "px";

  light.style.height = light.style.width;

  light.style.background = "rgba(255,255,255,0.7)";

  light.style.borderRadius = "50%";

  light.style.left = Math.random() * window.innerWidth + "px";

  light.style.top = window.innerHeight + "px";

  light.style.opacity = Math.random();

  light.style.pointerEvents = "none";

  document.body.appendChild(light);

  let duration = Math.random() * 4000 + 3000;

  light.animate(
    [
      {
        transform:"translateY(0px)",
        opacity:0
      },

      {
        opacity:1
      },

      {
        transform:`translateY(-${window.innerHeight + 200}px)`,
        opacity:0
      }
    ],

    {
      duration:duration,
      easing:"linear"
    }

  );

  setTimeout(() => {
    light.remove();
  }, duration);

}

// lebih smooth & ga berat
setInterval(createLight, 400);