const clave = 'inventario-demo-v1';
const form = document.querySelector('#form');
const nombre = document.querySelector('#nombre');
const cantidad = document.querySelector('#cantidad');
const buscar = document.querySelector('#buscar');
const lista = document.querySelector('#lista');
const mensaje = document.querySelector('#mensaje');
const cancelar = document.querySelector('#cancelar');
let productos = [];
let editando = null;
try { const guardados = JSON.parse(localStorage.getItem(clave) || '[]'); if (Array.isArray(guardados)) productos = guardados; }
catch { mensaje.textContent = 'No se pudieron leer los datos guardados.'; }
function guardar() {
  try { localStorage.setItem(clave, JSON.stringify(productos)); mensaje.textContent = 'Cambios guardados.'; }
  catch { mensaje.textContent = 'No se pudo guardar en el navegador.'; }
}
function limpiar() { form.reset(); editando = null; cancelar.hidden = true; }
function mostrar() {
  lista.replaceChildren();
  const texto = buscar.value.trim().toLowerCase();
  productos.filter(p => p.nombre.toLowerCase().includes(texto)).forEach(p => {
    const fila = document.createElement('tr');
    const celdaNombre = document.createElement('td'); celdaNombre.textContent = p.nombre;
    const celdaCantidad = document.createElement('td'); celdaCantidad.textContent = p.cantidad;
    const acciones = document.createElement('td');
    const editar = document.createElement('button'); editar.textContent = 'Editar';
    editar.onclick = () => { nombre.value = p.nombre; cantidad.value = p.cantidad; editando = p.id; cancelar.hidden = false; nombre.focus(); };
    const eliminar = document.createElement('button'); eliminar.textContent = 'Eliminar';
    eliminar.onclick = () => { if (confirm('¿Eliminar este producto?')) { productos = productos.filter(item => item.id !== p.id); if (editando === p.id) limpiar(); guardar(); mostrar(); } };
    acciones.append(editar, eliminar); fila.append(celdaNombre, celdaCantidad, acciones); lista.append(fila);
  });
}
form.addEventListener('submit', e => {
  e.preventDefault(); const texto = nombre.value.trim(); const numero = Number(cantidad.value);
  if (!texto || cantidad.value === '' || !Number.isInteger(numero) || numero < 0 || numero > 1000000) { mensaje.textContent = 'Ingresá un nombre y una cantidad entera válida.'; return; }
  if (editando !== null) { const p = productos.find(item => item.id === editando); if (p) { p.nombre = texto; p.cantidad = numero; } }
  else productos.push({id: Date.now().toString(36) + Math.random().toString(36).slice(2), nombre: texto, cantidad: numero});
  guardar(); limpiar(); mostrar();
});
buscar.addEventListener('input', mostrar); cancelar.addEventListener('click', limpiar); mostrar();
