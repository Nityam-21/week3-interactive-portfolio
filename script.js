function toggleMode() {
    document.body.classList.toggle("dark-mode");
    console.log("Dark mode toggled");
}
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;
    let error = document.getElementById("error");

    if (name === "" || email === "" || message === "") {
        error.textContent = "⚠️ All fields are required!";
    } else {
        error.textContent = "✅ Form submitted successfully!";
        error.style.color = "green";
    }
});
function toggleAbout() {
    const about = document.getElementById("about");
    const btn = document.getElementById("aboutToggleBtn");

    if (about.style.display === "none") {
        // SHOW
        about.style.display = "block";
        btn.textContent = "Hide About Section";
    } else {
        // HIDE
        about.style.display = "none";
        btn.textContent = "Show About Section";
    }
}



function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");
    li.style.display = "flex";
    li.style.alignItems = "center";
    li.style.gap = "10px";
    li.style.margin = "6px 0";

    // Bullet
    let bullet = document.createElement("span");
    bullet.textContent = "•";
    bullet.style.fontSize = "20px";

    // Task text
    let span = document.createElement("span");
    span.textContent = taskText;

    // Remove button
    let removeBtn = document.createElement("button");
    removeBtn.textContent = "❌";
    removeBtn.style.fontSize = "14px";
    removeBtn.style.background = "transparent";
    removeBtn.style.border = "none";
    removeBtn.style.cursor = "pointer";

    removeBtn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(bullet);
    li.appendChild(span);
    li.appendChild(removeBtn);

    document.getElementById("taskList").appendChild(li);
    taskInput.value = "";
}



// IMAGE SLIDER CODE (FINAL & CLEAN)

let sliderImages = [
    "./images/profile.jpg",
    "./images/bg.jpg",
    "./images/slide1.jpg",
    "./images/slide2.jpg",
    "./images/slide3.jpg"
];

let sliderIndex = 0;

function nextImage() {
    sliderIndex = (sliderIndex + 1) % sliderImages.length;
    document.getElementById("sliderImage").src = sliderImages[sliderIndex];
}

function prevImage() {
    sliderIndex = (sliderIndex - 1 + sliderImages.length) % sliderImages.length;
    document.getElementById("sliderImage").src = sliderImages[sliderIndex];
}
