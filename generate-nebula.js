const fs = require("fs");

const TARGET_LINES = 50000;

let css = "";
let lines = 0;
let i = 0;

function add(line){
css += line + "\n";
lines++;
}

/* BASE ANIMATION STYLES */

add(".nebula-animate{animation-duration:1s;animation-fill-mode:both}");
add(".nebula-infinite{animation-iteration-count:infinite}");
add(".nebula-linear{animation-timing-function:linear}");
add(".nebula-ease{animation-timing-function:ease}");
add(".nebula-ease-in{animation-timing-function:ease-in}");
add(".nebula-ease-out{animation-timing-function:ease-out}");

/* GENERATE MANY ANIMATIONS */

while(lines < TARGET_LINES){

/* SLIDE UP */

add(`@keyframes slide-up-${i}{`);
add(`0%{transform:translateY(${i}px);opacity:0}`);
add(`100%{transform:translateY(0);opacity:1}`);
add(`}`);

add(`.slide-up-${i}{animation:slide-up-${i} 0.8s ease both}`);

/* SCALE */

add(`@keyframes scale-in-${i}{`);
add(`0%{transform:scale(${1 - i/5000});opacity:0}`);
add(`100%{transform:scale(1);opacity:1}`);
add(`}`);

add(`.scale-in-${i}{animation:scale-in-${i} 0.7s ease both}`);

/* ROTATE */

add(`@keyframes rotate-${i}{`);
add(`0%{transform:rotate(0deg)}`);
add(`100%{transform:rotate(${i}deg)}`);
add(`}`);

add(`.rotate-${i}{animation:rotate-${i} 1s linear both}`);

/* BOUNCE */

add(`@keyframes bounce-${i}{`);
add(`0%,100%{transform:translateY(0)}`);
add(`50%{transform:translateY(-${i/2}px)}`);
add(`}`);

add(`.bounce-${i}{animation:bounce-${i} 1s ease}`);

/* FADE */

add(`@keyframes fade-${i}{`);
add(`0%{opacity:0}`);
add(`100%{opacity:1}`);
add(`}`);

add(`.fade-${i}{animation:fade-${i} 0.8s ease}`);

i++;

}

fs.writeFileSync("nebula.css", css);

console.log("Nebula animation CSS generated");
console.log("Lines:", lines);