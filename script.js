document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#contacto form');
  const submitButton = document.getElementById('form-button');
  const toast = document.getElementById('toast');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const telefono = document.getElementById('telefono').value;
    const comentarios = document.getElementById('comentarios').value;

    console.log('Nombre:', nombre);
    console.log('Email:', email);
    console.log('Teléfono:', telefono);
    console.log('Comentarios:', comentarios);

    submitButton.disabled = true;
    submitButton.textContent = 'Enviando...';

    setTimeout(() => {
      toast.textContent = 'Su información ha sido registrada. Pronto estaremos en contacto';
      toast.classList.add('show');

      setTimeout(() => {
        toast.classList.remove('show');
      }, 2500);

      form.reset();

      setTimeout(() => {
        submitButton.disabled = false;
        submitButton.textContent = 'Enviar';
      }, 2600);

    }, 400);
  });
});

document.addEventListener("DOMContentLoaded", () => {
    const secciones = document.querySelectorAll("section"); // tus secciones
    const enlaces = document.querySelectorAll(".barnav .menu a");

    window.addEventListener("scroll", () => {
        let seccionActual = "";

        secciones.forEach((sec) => {
            const top = window.scrollY;
            const offset = sec.offsetTop - 60; // ajusta según altura del nav
            const height = sec.offsetHeight;

            if (top >= offset && top < offset + height) {
                seccionActual = sec.getAttribute("id");
            }
        });

        enlaces.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + seccionActual) {
                link.classList.add("active");
            }
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const secciones = document.querySelectorAll("section");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible"); // entra a la vista
            } else {
                entry.target.classList.remove("visible"); // sale de la vista
            }
        });
    }, {
        threshold: 0.1 // cuando el 20% de la sección es visible
    });

    secciones.forEach(sec => observer.observe(sec));
});

