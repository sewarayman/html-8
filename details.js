const params = new URLSearchParams(location.search);
const index = params.get('id');

const sites = JSON.parse(localStorage.getItem("sites"));

document.querySelector(".siteName").textContent = sites[index].name;
document.querySelector(".siteUrl").textContent = sites[index].url;
document.querySelector(".email").textContent = sites[index].email;
document.querySelector(".password").textContent = sites[index].password;
console.log(sites[index]);