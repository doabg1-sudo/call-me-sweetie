// =====================================
// PASSWORD SYSTEM
// =====================================

const correctPassword = "1912";
let enteredPassword = "";
let checkingPassword = false;

const passwordScreen = document.getElementById("passwordScreen");
const passwordDisplay = document.getElementById("passwordDisplay");
const passwordMessage = document.getElementById("passwordMessage");
const deleteNumber = document.getElementById("deleteNumber");

const numberButtons = document.querySelectorAll(".key[data-number]");

const passwordDots = passwordDisplay
    ? passwordDisplay.querySelectorAll(".password-dot")
    : [];

// Display entered numbers
function updatePasswordDisplay() {
    passwordDots.forEach((dot, index) => {
        const number = enteredPassword[index] || "";

        dot.textContent = number;
        dot.classList.toggle("filled", Boolean(number));
    });
}

// Reset password
function resetPassword() {
    enteredPassword = "";
    updatePasswordDisplay();
    checkingPassword = false;
}

// Check password
function checkPassword() {
    if (enteredPassword.length !== 4 || checkingPassword) return;

    checkingPassword = true;

    if (enteredPassword === correctPassword) {

        passwordMessage.textContent = "♡ WELCOME ♡";
        passwordMessage.style.color = "#d63384";

        document.body.classList.add("unlocked");

        setTimeout(() => {
            if (passwordScreen) {
                passwordScreen.style.display = "none";
            }
        }, 500);

    } else {

        passwordMessage.textContent = "WRONG CODE, TRY AGAIN ♡";
        passwordMessage.style.color = "#d63384";

        passwordDots.forEach(dot => {
            dot.style.background = "#f3b5b5";
            dot.style.borderColor = "#e58b8b";
        });

        setTimeout(() => {

            passwordDots.forEach(dot => {
                dot.style.background = "";
                dot.style.borderColor = "";
            });

            resetPassword();

            passwordMessage.textContent = "♡ ONLY FOR YOU ♡";
            passwordMessage.style.color = "#c46b91";

        }, 800);
    }
}

// Number buttons
numberButtons.forEach(button => {

    button.type = "button";

    button.addEventListener("click", () => {

        if (checkingPassword || enteredPassword.length >= 4) return;

        enteredPassword += button.dataset.number;

        updatePasswordDisplay();

        if (enteredPassword.length === 4) {
            checkPassword();
        }
    });
});

// Delete button
if (deleteNumber) {

    deleteNumber.type = "button";

    deleteNumber.addEventListener("click", () => {

        if (checkingPassword) return;

        enteredPassword = enteredPassword.slice(0, -1);

        updatePasswordDisplay();

        passwordMessage.textContent = "♡ ONLY FOR YOU ♡";
        passwordMessage.style.color = "#c46b91";
    });
}


// =====================================
// ORIGINAL GAME
// =====================================

const girl = document.getElementById("girl");
const boy = document.getElementById("boy");
const characters = document.getElementById("characters");
const speaker = document.getElementById("speaker");
const dialogue = document.getElementById("dialogue");
const nextButton = document.getElementById("nextButton");

// Background Music
const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

if (backgroundMusic) {
    backgroundMusic.volume = 0.35;
}

// Music ON / OFF button
if (musicButton && backgroundMusic) {

    musicButton.textContent = "♫ MUSIC OFF";

    musicButton.addEventListener("click", async () => {

        if (backgroundMusic.paused) {

            try {
                await backgroundMusic.play();
                musicButton.textContent = "♫ MUSIC ON ♡";

            } catch (error) {
                console.log("Music playback error:", error);
            }

        } else {

            backgroundMusic.pause();
            musicButton.textContent = "♫ MUSIC OFF";
        }
    });
}

const A = "assets/";

const pictures = {

    girlStanding: A + "1_girl_standing_black_dress_red_shoes_transparent.png",
    shyGirl: A + "1_shy_girl_black_dress_red_shoes_hearts_transparent.png",
    girl: A + "girl_character (1).png",

    boyStanding: A + "1_boy_standing_black_hoodie_trousers_transparent.png",
    boy: A + "boy_character (1).png",

    hoodieLifted: A + "1_boy_lifting_black_hoodie_black_trousers_transparent.png",
    shirtRaised: A + "1_boy_raising_black_shirt_showing_abs_transparent.png",
    noHoodie: A + "1_boy_shirtless_injured_black_trousers_transparent.png",

    chest: A + "1_girl_treating_injured_boy_chest_transparent.png",
    hand: A + "hand_treatment_transparent.png",
    kiss: A + "1_boy_kissing_girl_injured_chibi_couple_transparent.png"
};


// =====================================
// STORY SCENES
// =====================================

const scenes = [

    {
        who: "WELCOME",
        text: "A little story made just for you...",
        girl: pictures.girlStanding,
        boy: pictures.boyStanding,
        button: "START ♡"
    },

    {
        who: "Kemal",
        text: "Hye babe!",
        girl: pictures.girlStanding,
        boy: pictures.boyStanding
    },

    {
        who: "Duaa",
        text: "Call me sweetie.",
        girl: pictures.girlStanding,
        boy: pictures.boyStanding
    },

    {
        who: "Kemal",
        text: "Hi sweetie.",
        girl: pictures.shyGirl,
        boy: pictures.boyStanding,
        shy: true
    },

    {
        who: "Duaa",
        text: "Tell me what's happened?",
        girl: pictures.girlStanding,
        boy: pictures.boyStanding
    },

    {
        who: "Kemal",
        text: "Nothing.",
        girl: pictures.girlStanding,
        boy: pictures.boyStanding
    },

    {
        who: "Duaa",
        text: "Kemal asm dert !!wela matzidch thder meay",
        girl: pictures.girlStanding,
        boy: pictures.boyStanding
    },

    {
        who: "Kemal",
        text: "Okay, let me take off my hoodie.",
        girl: pictures.girlStanding,
        boy: pictures.hoodieLifted
    },

    {
        who: "Kemal",
        text: "Okay, let me take off my hoodie.",
        girl: pictures.girlStanding,
        boy: pictures.shirtRaised
    },

    {
        who: "Kemal",
        text: "Okay, let me take off my hoodie.",
        girl: pictures.girlStanding,
        boy: pictures.noHoodie
    },

    {
        who: "Duaa",
        text: "Let me help you, please.",
        single: pictures.chest,
        treatment: true
    },

    {
        who: "Duaa",
        text: "Okay, one minute.",
        single: pictures.hand
    },

    {
        who: "Duaa",
        text: "We'll be done in a little while.",
        single: pictures.chest
    },

    {
        who: "Kemal",
        text: "I miss you.",
        single: pictures.chest
    },

    {
        who: "Duaa",
        text: "Miss you too.",
        single: pictures.chest
    },

    {
        who: "Kemal",
        text: "I love you.",
        single: pictures.chest
    },

    {
        who: "Duaa",
        text: "I love you too.",
        single: pictures.kiss
    },

    {
        who: "Duaa",
        text: "Stop!",
        single: pictures.kiss
    },

    {
        who: "Duaa",
        text: "Don't do this to yourself again, okay?",
        girl: pictures.girlStanding,
        boy: pictures.noHoodie
    },

    {
        who: "Duaa",
        text: "Please take care of yourself.",
        girl: pictures.girlStanding,
        boy: pictures.noHoodie
    },

    {
        who: "",
        text: "",
        single: pictures.noHoodie,
        leaving: true
    },

    {
        who: "THE END",
        text: "♡",
        girl: pictures.girlStanding,
        boy: pictures.noHoodie,
        ending: true
    }

];


// =====================================
// SCENE SYSTEM
// =====================================

let currentScene = 0;
let sceneTransitionTimer = null;

// Smooth scene transitions
characters.style.transition = "opacity 0.3s ease";
characters.style.opacity = "1";


function showScene() {

    clearTimeout(sceneTransitionTimer);

    characters.style.opacity = "0";

    sceneTransitionTimer = setTimeout(() => {

        const scene = scenes[currentScene];

        speaker.textContent = scene.who;
        dialogue.textContent = scene.text;

        characters.classList.remove("single", "leaving", "treatment");

        girl.classList.remove("enter", "talking", "shy");
        boy.classList.remove("enter", "talking");


        // Single image scenes
        if (scene.single) {

            characters.classList.add("single");

            if (scene.treatment) {
                characters.classList.add("treatment");
            }

            girl.style.display = "none";
            boy.style.display = "block";

            boy.src = scene.single;

        } else {

            girl.style.display = "block";
            boy.style.display = "block";

            girl.src = scene.girl;
            boy.src = scene.boy;

            if (scene.shy) {
                girl.classList.add("shy");
            }
        }


        // Leaving scene
        if (scene.leaving) {
            characters.classList.add("leaving");
        }


        // Button text
        nextButton.textContent = scene.ending
            ? "PLAY AGAIN ♡"
            : "NEXT ♡";


        void characters.offsetWidth;


        // Character animations
        if (!scene.single) {

            girl.classList.add("enter");
            boy.classList.add("enter");

            if (scene.who === "Duaa") {
                girl.classList.add("talking");
            } else {
                boy.classList.add("talking");
            }
        }


        requestAnimationFrame(() => {
            characters.style.opacity = "1";
        });


        if (scene.ending) {
            currentScene = -1;
        }

    }, 180);
}


// =====================================
// NEXT BUTTON
// =====================================

nextButton.addEventListener("click", () => {

    // Start background music
    if (backgroundMusic && backgroundMusic.paused) {

        backgroundMusic.play()
            .then(() => {

                if (musicButton) {
                    musicButton.textContent = "♫ MUSIC ON ♡";
                }

            })
            .catch(error => {
                console.log("Music playback error:", error);
            });
    }


    currentScene++;

    if (currentScene >= scenes.length) {
        currentScene = 0;
    }

    showScene();

});


// Show first scene
showScene();


// =====================================
// FALLING PINK HEARTS
// =====================================

const sparkleArea = document.querySelector(".sparkles");

if (sparkleArea) {

    sparkleArea.innerHTML = "";

    for (let i = 0; i < 24; i++) {

        const heart = document.createElement("span");

        heart.className = "falling-heart";
        heart.textContent = "♥";

        heart.style.left = Math.random() * 100 + "%";
        heart.style.animationDelay = Math.random() * 12 + "s";
        heart.style.animationDuration = (8 + Math.random() * 9) + "s";
        heart.style.fontSize = (10 + Math.random() * 15) + "px";

        sparkleArea.appendChild(heart);
    }
}
