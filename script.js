const divider = document.getElementById("divider");
const purple = document.getElementById("purplePage");

let isDragging = false;

divider.addEventListener("mousedown", () => {
    isDragging = true;
});

window.addEventListener("mouseup", () => {
    isDragging = false;
});

window.addEventListener("mousemove" , (e)=>{
    if(!isDragging) return;

    let x = e.clientX;
    let width = window.innerWidth;

    let percentage = (x/width) * 100;

    percentage = Math.max(0.5, Math.min(99.5, percentage));

    gsap.set(divider, {
        right: (100-percentage) + "%",
        duration: 0.2,
         ease: "power2.out"
    });

    gsap.set(purple, {
        clipPath: `inset(0 0 0 ${percentage}%)`,  
        duration: 0.2,
         ease: "power2.out"
    });
});