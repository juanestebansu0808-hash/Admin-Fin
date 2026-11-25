const categoria = document.getElementById('Categoria')
fetch('http://localhost:4000/api/categoria')
.then(repuesta => repuesta.json())
.then(datos =>{
 
    for(i=0; i< datos.length; i++){
        categorias.innerHTML += `<option>${datos[i].nombre}</option>`
    }
    })  
 
