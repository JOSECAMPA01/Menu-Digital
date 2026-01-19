function openModal(id){
  document.getElementById(id).classList.add("active");
}

function closeModal(){
  document.querySelectorAll(".modal").forEach(m=>{
    m.classList.remove("active");
  });
}
document.body.classList.add("modal-open");
document.body.classList.remove("modal-open");

