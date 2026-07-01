async function updateFollowers(){

// Replace manually
const instagramFollowers="430K";
const linkedinFollowers="1200";

document.getElementById(
"instagram"
).innerText=instagramFollowers;

document.getElementById(
"linkedin"
).innerText=linkedinFollowers;

}

updateFollowers();

setInterval(
updateFollowers,
3600000
);