document.querySelector("form").addEventListener('submit' , function(e){
  e.preventDefault();
  alert("message sent! ✅ (form handling not connected to backend)");
});