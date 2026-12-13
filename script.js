const DEFAULTS={phone:"",whatsapp:"",address:"",pin:"1234"};
let settings={...DEFAULTS};
try{settings={...DEFAULTS,...JSON.parse(localStorage.getItem("amaravathiSettings")||"{}")};}catch(e){}
const $=id=>document.getElementById(id);
function applySettings(){
  $("displayPhone").textContent=settings.phone||"Contact number to be updated";
  $("callLink").href=settings.phone?"tel:"+settings.phone.replace(/[^+0-9]/g,""):"#";
  $("displayAddress").textContent=settings.address||"Hotel address to be updated";
}
applySettings();
$("year").textContent=new Date().getFullYear();
let lang="en";
$("langBtn").addEventListener("click",()=>{
  lang=lang==="en"?"kn":"en";
  $("langBtn").textContent=lang==="en"?"ಕನ್ನಡ":"English";
  document.querySelectorAll("[data-en]").forEach(el=>{el.innerHTML=el.dataset[lang];});
  document.documentElement.lang=lang==="kn"?"kn":"en";
});
$("menuToggle").addEventListener("click",()=>{
  const open=$("nav").classList.toggle("open");
  $("menuToggle").setAttribute("aria-expanded",String(open));
});
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>{
  $("nav").classList.remove("open");$("menuToggle").setAttribute("aria-expanded","false");
}));
$("bookingForm").addEventListener("submit",e=>{
  e.preventDefault();
  const d=Object.fromEntries(new FormData(e.target));
  const lines=[
    "Hotel Amaravathi reservation enquiry",
    "Name: "+d.name,
    "Phone: "+d.phone,
    "Check-in: "+(d.checkin||"Not specified"),
    "Guests: "+d.guests,
    "Message: "+(d.message||"None")
  ];
  const msg=encodeURIComponent(lines.join("\n"));
  if(settings.whatsapp){
    window.open("https://wa.me/"+settings.whatsapp.replace(/\D/g,"")+"?text="+msg,"_blank","noopener");
  }else if(settings.phone){
    window.location.href="mailto:?subject=Hotel%20Amaravathi%20Enquiry&body="+msg;
  }else{
    alert("The enquiry form is ready. Please ask the hotel administrator to add the hotel WhatsApp or phone number.");
  }
});
$("adminOpen").onclick=()=>{
  $("adminModal").classList.add("show");$("adminModal").setAttribute("aria-hidden","false");
  $("loginView").hidden=false;$("adminView").hidden=true;
};
function closeAdmin(){$("adminModal").classList.remove("show");$("adminModal").setAttribute("aria-hidden","true");}
$("adminClose").onclick=closeAdmin;
$("adminModal").addEventListener("click",e=>{if(e.target===$("adminModal"))closeAdmin();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeAdmin();});
$("loginForm").onsubmit=e=>{
  e.preventDefault();
  if($("adminPin").value===(settings.pin||"1234")){
    $("loginView").hidden=true;$("adminView").hidden=false;
    $("settingPhone").value=settings.phone;$("settingWhatsApp").value=settings.whatsapp;
    $("settingAddress").value=settings.address;$("settingPin").value="";
  }else alert("Incorrect PIN");
};
$("settingsForm").onsubmit=e=>{
  e.preventDefault();
  settings.phone=$("settingPhone").value.trim();
  settings.whatsapp=$("settingWhatsApp").value.trim();
  settings.address=$("settingAddress").value.trim();
  if($("settingPin").value.trim())settings.pin=$("settingPin").value.trim();
  localStorage.setItem("amaravathiSettings",JSON.stringify(settings));
  applySettings();alert("Settings saved in this browser only.");
};
$("logoutBtn").onclick=()=>{$("adminView").hidden=true;$("loginView").hidden=false;$("adminPin").value="";};
