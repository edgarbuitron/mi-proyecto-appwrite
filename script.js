// fecha en footer
document.getElementById("year").textContent = new Date().getFullYear();

// interacción del botón en index
const cta = document.getElementById("cta");
if(cta){
  cta.addEventListener("click", () => {
    const out = document.getElementById("resultado");
    out.textContent = "¡Perfecto! Este botón demuestra interacción sin backend.";
  });
}

// manejo del formulario (solo front)
const form = document.getElementById("contactForm");
if(form){
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const result = document.getElementById("formResult");
    if(!name || !email || !message){
      result.textContent = "Por favor completa todos los campos.";
      result.style.color = "crimson";
      return;
    }

    // simulamos envío (aquí podrías integrar Appwrite Functions o Database)
    result.style.color = "green";
    result.textContent = `Gracias ${name}. Tu mensaje fue recibido (simulado).`;

    // limpiar formulario
    form.reset();
  });
}
