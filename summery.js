let nav = document.getElementById("navigation");
let rnav = document.getElementById("rnav");
let lnav = document.getElementById("lnav");
lnav.className = "lnav";
nav.className = "navigation";
rnav.className = "rnav";


let btn = document.querySelector(".text");

window.onscroll = function () {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

// لما المستخدم يضغط على الزر
btn.onclick = function () {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
};