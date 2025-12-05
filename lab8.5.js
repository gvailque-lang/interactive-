let creature = document.getElementById("creature");
let size = 1;
/*
AI Usage:
Prompt: Can you just check my code
Responce: Yes, it looks good let me just change the creature.addEventListener
My Changes: I didnt really change anything except the wheel part because the rest was mine chatgpt just freshed it up
Resoning: I wanted to see if it looked good
What code is AI: What I said in responce is codeded with AI
*/
creature.addEventListener("wheel", function(event) {
    event.preventDefault();

    if (event.deltaY < 0) {
        size += 0.1; // scroll up = grow
    } else {
        size -= 0.1; // scroll down = shrink
        if (size < 0.3) size = 0.3;
    }

    creature.style.transform = `scale(${size})`;
});