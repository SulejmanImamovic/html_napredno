function showLogin(){
  document.getElementById("loginForm").scrollIntoView({behavior:"smooth",block:"center"});
  document.getElementById("loginForm").style.outline="2px solid #43b7a5";
  document.getElementById("signupForm").style.outline="none";
}
function showSignup(){
  document.getElementById("signupForm").scrollIntoView({behavior:"smooth",block:"center"});
  document.getElementById("signupForm").style.outline="2px solid #43b7a5";
  document.getElementById("loginForm").style.outline="none";
}
function signup(event){
  event.preventDefault();
  const name=document.getElementById("signupName").value.trim();
  const email=document.getElementById("signupEmail").value.trim().toLowerCase();
  const password=document.getElementById("signupPassword").value;
  if(localStorage.getItem("travel_"+email)){
    alert("Račun s ovim emailom već postoji."); return;
  }
  localStorage.setItem("travel_"+email,JSON.stringify({name,password}));
  alert("Registracija je uspješna! Sada se možeš prijaviti.");
  event.target.reset();
  showLogin();
}
function login(event){
  event.preventDefault();
  const email=document.getElementById("loginEmail").value.trim().toLowerCase();
  const password=document.getElementById("loginPassword").value;
  const saved=localStorage.getItem("travel_"+email);
  if(!saved){alert("Račun nije pronađen. Prvo se registruj.");return;}
  const user=JSON.parse(saved);
  if(user.password!==password){alert("Pogrešna lozinka.");return;}
  localStorage.setItem("travel_current",email);
  updateAccount();
  alert("Uspješno si prijavljen/a!");
  event.target.reset();
}
function logout(){
  localStorage.removeItem("travel_current");
  updateAccount();
  alert("Uspješno si se odjavio/la.");
}
function updateAccount(){
  const email=localStorage.getItem("travel_current");
  const message=document.getElementById("accountMessage");
  if(email){
    const user=JSON.parse(localStorage.getItem("travel_"+email));
    message.textContent="Prijavljen/a si kao: "+user.name+" ("+email+")";
  }else{
    message.textContent="Nisi prijavljen/a.";
  }
}
function choosePlace(){
  const place=document.getElementById("place").value;
  document.getElementById("place-result").textContent=place
    ? "Odličan izbor! Odabrana destinacija: "+place+"."
    : "Tvoj odabir će se prikazati ovdje.";
}
function sendMessage(event){
  event.preventDefault();
  alert("Hvala! Tvoja poruka je zabilježena u demo formi.");
  event.target.reset();
}
document.addEventListener("DOMContentLoaded",updateAccount);
