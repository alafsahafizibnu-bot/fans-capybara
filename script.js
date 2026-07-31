const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-15px) rotate(-2deg)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0)";

});

});

setInterval(()=>{

document.title="🦫 Capybara World ❤️";

},1000);