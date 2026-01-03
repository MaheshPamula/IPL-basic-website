const teamLinks = {
    CSK: "https://www.chennaisuperkings.com",
    DC: "https://www.delhicapitals.in",
    MI: "https://www.mumbaiindians.com",
    SRH: "https://www.sunrisershyderabad.in",
    PBKS: "https://www.punjabkingsipl.in",
    RR: "https://www.rajasthanroyals.com",
    KKR: "https://www.kkr.in"
};



function myFun(image, colour, head, logo, team){
    document.getElementById("myimage").src = image;
    document.querySelector(".empty").style.background = colour;
    document.getElementById("watchBtn").style.background = colour;
    document.getElementById("head").innerHTML = head;
    document.getElementById("logobg").src = logo;

    document.getElementById("watchBtn").onclick = function(){
        window.open(teamLinks[team], "_blank");
    };
}





// document.querySelector(".container").classList.add("active");






// Glow on hover
// document.querySelectorAll(".card").forEach(card=>{
//   card.addEventListener("mouseenter",()=>{
//     card.style.boxShadow="0 0 40px rgba(255,255,255,0.6)";
//   });

//   card.addEventListener("mouseleave",()=>{
//     card.style.boxShadow="0 20px 50px rgba(0,0,0,0.6)";
//   });
// });

