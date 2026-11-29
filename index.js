let themeButton = document.getElementById("theme-button");

const toggleDarkMode = () => {
    document.body.classList.toggle("dark-mode");
}

themeButton.addEventListener("click", toggleDarkMode);

let rsvpButton = document.getElementById("rsvp-button");

const addParticipant = (person) => {

    let newParticipant = document.createElement("p");

    newParticipant.textContent = `🎟️ ${person.name} from ${person.state} has RSVP'd.`;

    let participants = document.querySelector(".rsvp-participants");

    participants.appendChild(newParticipant);

}

const validateForm = (event) => {

    event.preventDefault();

    let containsErrors = false;
    var rsvpInputs = document.getElementById("rsvp-form").elements;

    let person = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    state: document.getElementById("state").value
    };

    for (let i = 0; i < rsvpInputs.length; i++) {
        if (rsvpInputs[i].value.length < 2) {
            containsErrors = true;
            rsvpInputs[i].classList.add("error");
        } else {
            rsvpInputs[i].classList.remove("error");
        }
    }

    let emailInput = document.getElementById("email");
    
    if (!person.email.includes("@")) {
        containsErrors = true;
        emailInput.classList.add("error");
    } else {
    emailInput.classList.remove("error");
    }
    
    if (containsErrors == false) {
        addParticipant(person);
        toggleModal(person);

        for (let i = 0; i < rsvpInputs.length; i++) {
            rsvpInputs[i].value = "";
        }
    }
}

rsvpButton.addEventListener("click", validateForm);

let revealableContainers = document.querySelectorAll(".revealable");

const reveal = () => {
    for (let i = 0; i < revealableContainers.length; i++) {
        let current = revealableContainers[i];

        let windowHeight = window.innerHeight;
        let topOfRevealableContainer = current.getBoundingClientRect().top;
        let revealDistance = parseInt(getComputedStyle(current).getPropertyValue('--reveal-distance'), 10);

        if (topOfRevealableContainer < windowHeight - revealDistance) {
            current.classList.add("active");
        }
        
        else { 
            current.classList.remove("active");
        }
    }
}

window.addEventListener("scroll", reveal);
reveal();

const toggleModal = (person) => {
    let modal = document.getElementById("success-modal");
    let modalContent = document.getElementById("modal-text");
    
    modal.style.display = "flex";

    let intervalId = setInterval(animateImage, 500);

    modalContent.textContent = `Thank you for your RSVP, ${person.name}! We look forward to seeing you at Waves of Wonder!`;

    setTimeout(() => {
        modal.style.display = "none";
        clearInterval(intervalId);
    }, 5000);
}

let rotateFactor = 0;

let modalImage = document.querySelector("#success-modal img");

const animateImage = () => {
    if (rotateFactor === 0) {
        rotateFactor = -10;
    } else {
        rotateFactor = 0;
    }

    modalImage.style.transform = `rotate(${rotateFactor}deg)`;
}
