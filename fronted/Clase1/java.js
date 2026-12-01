const categoria = document.getElementById('Categoria');
const gastos = document.getElementById('registros');

fetch('http://localhost:4000/api/categoria')
  .then(respuesta => respuesta.json())
  .then(datos => {
    for (let i = 0; i < datos.length; i++) {
      categoria.innerHTML += `<option value="${datos[i].id_categoria}">${datos[i].nombre}</option>`;
    }
  });

fetch('http://localhost:4000/api/gastos')
  .then(respuesta => respuesta.json())
  .then(datos => {
    for (let i = 0; i < datos.length; i++) {
      const clon = document.getElementById('plantilla-gasto').content.cloneNode(true);
      
      clon.querySelector('.monto').textContent = datos[i].monto;
     
      clon.querySelector('.categoria-texto').textContent = datos[i].nombre || datos[i].categoria;

      gastos.appendChild(clon);
    }
  });

