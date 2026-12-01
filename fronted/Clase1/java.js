const categoria = document.getElementById('Categoria');

fetch('http://localhost:4000/api/categorias')
  .then(res => res.json())
  .then(datos => {
    for (let i = 0; i < datos.length; i++) {
      categoria.innerHTML += `<option>${datos[i].nombre}</option>`;
    }
  });

const registros = document.getElementById('registros');

fetch('http://localhost:4000/api/gastos')
  .then(res => res.json())
  .then(datos => {
    for (let i = 0; i < datos.length; i++) {
      registros.innerHTML += `
        <div class="registro ${datos[i].tipo}">
          <div class="info-gasto">
            <span class="monto">$${datos[i].monto}</span>
            <span class="categoria-texto">${datos[i].categoria}</span>
          </div>
          <div class="acciones">
            <button class="btn-editar">✏️</button>
            <button class="btn-eliminar">🗑️</button>
          </div>
        </div>
      `;
    }
  });



