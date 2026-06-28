// NAVIAGTION
const links = document.querySelectorAll(".menu a");
const ink = document.querySelector(".ink ")

links.forEach(link => {
    link.addEventListener("click", (e) => {

        ink.style.left = e.clientX + "px";
        ink.style.top = e.clientY + "px";

        ink.animate([
            { transform: "scale(0)", opacity: 0.5 },
            { transform: "scale(60)", opacity: 0 }
        ], {
            duration: 600,
            easing: "ease-out"
        });

    });
});


function toggleMenu(){
    document.getElementById("menu").classList.toggle("active");
}




// SLIDE :01 HERO SECTION
const text = "Driven By Creativity, Powered By Code. Passionate about crafting modern digital experiences through clean code, creative design, and innovative solutions";
        let index = 0;
        const speed = 50; 

        function typeWriter() {
            if (index < text.length) {
                document.getElementById("typewriter").innerHTML += text.charAt(index);
                index++;
                setTimeout(typeWriter, speed);
            }
        }

        window.onload = typeWriter;
      


        // SLIDE : 02 ABOUT 
     document.addEventListener("DOMContentLoaded", function () {
     const observerOptions = {
        root: null,
        threshold: 0.10 // 10% dikhte hi run karega bina wait kiye
    };

    const observer = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Sabhi active elements ko loop system me attach karein
    document.querySelectorAll('.visual-load-item').forEach(el => {
        observer.observe(el);
    });
});


// SLIDE :03 SKILLS
    // Dedicated Scroll Animation for My Skills Heading
window.addEventListener('scroll', function() {
    const skillsHeading = document.querySelector('#skills-slide .cursive-section-title');
    if (skillsHeading) {
        const speedTrigger = window.innerHeight / 1.15; // Triggers when element enters viewport on scroll
        const elementTop = skillsHeading.getBoundingClientRect().top;
        
        if (elementTop < speedTrigger) {
            skillsHeading.classList.add('active');
        }
    }
});
// Run once on load just in case the user is already on that section
window.addEventListener('load', function() {
    window.dispatchEvent(new Event('scroll'));
});



// SLIDE:04 PROJECTS
// --- TABS CONTROLLER Micro Animation Engine ---
document.addEventListener("DOMContentLoaded", function () {
    const filterButtons = document.querySelectorAll(".dynamic-diamond-btn");
    const tabContents = document.querySelectorAll("#projects-collection-slide .tab-content");

    const activeTab = document.querySelector(".tab-content.active");
    if(activeTab) {
        activeTab.style.opacity = "1";
        activeTab.style.transform = "translateY(0)";
    }

    filterButtons.forEach(button => {
        button.addEventListener("click", function () {
            const targetTab = this.getAttribute("data-tab");

            filterButtons.forEach(btn => btn.classList.remove("active"));
            this.classList.add("active");

            tabContents.forEach(content => {
                content.style.opacity = "0";
                content.style.transform = "translateY(12px)";
                
                setTimeout(() => {
                    content.classList.remove("active");
                    if (content.getAttribute("id") === targetTab) {
                        content.classList.add("active");
                        setTimeout(() => {
                            content.style.opacity = "1";
                            content.style.transform = "translateY(0)";
                        }, 50);
                    }
                }, 350); 
            });
        });
    });
});

// --- WEATHER APP FETCH ENGINE ---
async function getWeather() {
    const city = document.getElementById("city").value.trim();
    if (!city) { alert("Please enter a city name"); return; }
    const apiKey = "b2594f85e0678e6fe6d6aecf02dbb7a6";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    try {
        const response = await fetch(url);
        const data = await response.json();
        if (data.cod != 200) {
            document.getElementById("weather").innerHTML = `<p style="color: #ff5c5c;">${data.message}</p>`;
            return;
        }
        document.getElementById("weather").innerHTML = `
            <h2 style="font-size: 22px; font-weight:700;">${data.name}</h2>
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
            <h3 style="font-size: 26px; color:#ecca86;">${data.main.temp} °C</h3>
            <p style="text-transform: capitalize; margin-top:5px; opacity:0.9;">${data.weather[0].description}</p>
            <div style="margin-top: 12px; font-size: 14px; opacity:0.8; text-align:left; padding-left:20px;">
                <p>💧 Humidity: ${data.main.humidity}%</p>
                <p>💨 Wind: ${data.wind.speed} km/h</p>
            </div>`;
    } catch (error) {
        document.getElementById("weather").innerHTML = `<p>Something went wrong.</p>`;
    }
}
function openWeatherModal() { document.getElementById('weather-popup-modal')?.classList.add('active'); }
function closeWeatherModal() {
    document.getElementById('weather-popup-modal')?.classList.remove('active');
    document.getElementById("city").value = "";
    document.getElementById("weather").innerHTML = "";
}
function closeWeatherModalOnOutsideClick(event) { if (event.target.id === 'weather-popup-modal') closeWeatherModal(); }

// --- CALCULATOR ENGINE ---
let display = document.getElementById("display");
function appendValue(v){ if(!display) display = document.getElementById("display"); display.value += v; }
function clearDisplay(){ if(!display) display = document.getElementById("display"); display.value = ""; }
function deleteLast(){ if(!display) display = document.getElementById("display"); display.value = display.value.slice(0,-1); }
function calculate(){ if(!display) display = document.getElementById("display"); try{ display.value = eval(display.value); }catch{ display.value = "Error"; } }
function openCalculatorModal() { document.getElementById('calculator-popup-modal')?.classList.add('active'); }
function closeCalculatorModal() { document.getElementById('calculator-popup-modal')?.classList.remove('active'); clearDisplay(); }
function closeCalculatorModalOnOutsideClick(event) { if (event.target.id === 'calculator-popup-modal') closeCalculatorModal(); }

// --- TODO ENGINE ---
function addTask(){
    let input = document.getElementById("taskInput");
    let value = input.value.trim();
    if(value === "") return;
    let list = document.getElementById("taskList");
    let div = document.createElement("div");
    div.className = "todo";
    div.innerHTML = `<span style="color:#1e293b; font-weight:600;">${value}</span><div class="actions"><button class="edit" onclick="editTask(this)">✏</button><button class="delete" onclick="deleteTask(this)">🗑</button></div>`;
    list.appendChild(div);
    input.value = "";
}
function deleteTask(btn){ btn.parentElement.parentElement.remove(); }
function editTask(btn){
    let span = btn.parentElement.parentElement.querySelector("span");
    let newText = prompt("Edit task:", span.innerText);
    if(newText !== null && newText.trim() !== "") span.innerText = newText;
}
function openTodoModal() { document.getElementById('todo-popup-modal')?.classList.add('active'); }
function closeTodoModal() {
    document.getElementById('todo-popup-modal')?.classList.remove('active');
    document.getElementById("taskInput").value = "";
    document.getElementById("taskList").innerHTML = "";
}
function closeTodoModalOnOutsideClick(event) { if (event.target.id === 'todo-popup-modal') closeTodoModal(); }


// --- JEWELLERY POPUP VIDEO ENGINE ---
function openJewelleryModal(event) {
    if(event) event.preventDefault();
    const modal = document.getElementById('jewellery-video-modal');
    const video = document.getElementById('popup-jewellery-video');
    if (modal) {
        modal.setAttribute('style', 'display: flex !important;');
        if (video) { video.currentTime = 0; video.play().catch(err => console.log(err)); }
    }
}
function closeJewelleryModal(event) {
    if(event) event.stopPropagation();
    const modal = document.getElementById('jewellery-video-modal');
    const video = document.getElementById('popup-jewellery-video');
    if (modal) { modal.setAttribute('style', 'display: none !important;'); if (video) video.pause(); }
}
function closeJewelleryModalOnOutsideClick(event) {
    if (event.target.id === 'jewellery-video-modal' || event.target.classList.contains('royal-video-modal-overlay')) { closeJewelleryModal(event); }
}
// --- COFFEE POPUP VIDEO ENGINE ---

function openCoffeeModal(event) {

    if(event) event.preventDefault();

    const modal = document.getElementById('coffee-video-modal');
    const video = document.getElementById('popup-coffee-video');

    if(modal){

        modal.setAttribute('style','display:flex !important;');

        if(video){

            video.currentTime = 0;
            video.play().catch(err => console.log(err));

        }

    }

}

function closeCoffeeModal(event){

    if(event) event.stopPropagation();

    const modal = document.getElementById('coffee-video-modal');
    const video = document.getElementById('popup-coffee-video');

    if(modal){

        modal.setAttribute('style','display:none !important;');

        if(video){

            video.pause();
            video.currentTime = 0;

        }

    }

}

function closeCoffeeModalOnOutsideClick(event){

    if(
        event.target.id === 'coffee-video-modal' ||
        event.target.classList.contains('royal-video-modal-overlay')
    ){

        closeCoffeeModal(event);

    }

}
// landing page
function openModal(){
    document.getElementById("modal").style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeModal(){
    document.getElementById("modal").style.display = "none";
    document.body.style.overflow = "auto";
}

function outsideClose(e){
    if(e.target.id === "modal"){
        closeModal();
    }
}


// theme

function openModal(type){

    const modal = document.getElementById("app-modal");
    const frame = modal.querySelector("iframe");

    // LOAD DIFFERENT APPS
    if(type === "password"){
        frame.src = "protolio-projects/pass.html";
    }

    if(type === "theme"){
        frame.src = "protolio-projects/theme.html";  // 👈 your file name
    }

    modal.classList.add("active");
    document.body.classList.add("modal-open");
}

function closeModal(){
    const modal = document.getElementById("app-modal");
    const frame = modal.querySelector("iframe");

    modal.classList.remove("active");
    frame.src = "";

    document.body.classList.remove("modal-open");
}
// login form
// OPEN VIDEO
function openLoginVideo(){
    let modal = document.getElementById("login-video-modal");
    let video = document.getElementById("loginVideo");

    modal.style.display = "flex";
    video.play();
}

// CLOSE VIDEO
function closeLoginVideo(){
    let modal = document.getElementById("login-video-modal");
    let video = document.getElementById("loginVideo");

    modal.style.display = "none";
    video.pause();
    video.currentTime = 0;
}

// OUTSIDE CLICK CLOSE
function closeLoginVideoOutside(event){
    let modal = document.getElementById("login-video-modal");

    if(event.target === modal){
        closeLoginVideo();
    }
}
// registration form
// OPEN
function openRegisterVideo(){
    let modal = document.getElementById("register-video-modal");
    let video = document.getElementById("registerVideo");

    modal.style.display = "flex";
    video.play();
}

// CLOSE
function closeRegisterVideo(){
    let modal = document.getElementById("register-video-modal");
    let video = document.getElementById("registerVideo");

    modal.style.display = "none";
    video.pause();
    video.currentTime = 0;
}

// OUTSIDE CLICK
function closeRegisterVideoOutside(event){
    let modal = document.getElementById("register-video-modal");

    if(event.target === modal){
        closeRegisterVideo();
    }
}
// OPEN POPUP
function openLandingModal(){
    document.getElementById("landing-modal").style.display = "flex";
}

// CLOSE BUTTON
function closeLandingModal(){
    document.getElementById("landing-modal").style.display = "none";
}

// OUTSIDE CLICK CLOSE
function closeLandingOutside(event){
    if(event.target.id === "landing-modal"){
        closeLandingModal();
    }
}
// TRAVEL
function openTravelModal() {
    document.getElementById("travel-modal").style.display = "flex";
}
function closeTravelModal() {
    document.getElementById("travel-modal").style.display = "none";
}
function closeTravelModalOutside(event) {
    if(event.target.id === "travel-modal") {
        closeTravelModal();
    }
}

// FOOD
function openFoodModal() {
    document.getElementById("food-modal").style.display = "flex";
}
function closeFoodModal() {
    document.getElementById("food-modal").style.display = "none";
}
function closeFoodModalOutside(event) {
    if(event.target.id === "food-modal") {
        closeFoodModal();
    }
}

function openPortfolioModal(){
    document.getElementById("portfolio-modal").classList.add("active");
    document.body.style.overflow = "hidden";
}

function closePortfolioModal(){
    document.getElementById("portfolio-modal").classList.remove("active");
    document.body.style.overflow = "auto";
}

function closePortfolioModalOnOutside(event){
    if(event.target.id === "portfolio-modal"){
        closePortfolioModal();
    }
}
// stopwatch
function openPortfolioModal() {
    document.getElementById("portfolio-modal").classList.add("active");
    document.body.style.overflow = "hidden";
}

function closePortfolioModal() {
    document.getElementById("portfolio-modal").classList.remove("active");
    document.body.style.overflow = "auto";
}

function closePortfolioModalOnOutside(event) {
    if (event.target.id === "portfolio-modal") {
        closePortfolioModal();
    }
}
// SHOW BUTTON ON SCROLL
window.onscroll = function () {
    let btn = document.getElementById("topBtn");

    if (document.documentElement.scrollTop > 200) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

// SCROLL TO TOP
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}



