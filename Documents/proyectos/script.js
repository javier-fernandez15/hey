document.getElementById('btn-interaccion').addEventListener('click', function() {
    const estado = document.getElementById('txt-estado');
    if (estado.className === 'oculto') {
        estado.className = 'visible';
    } else {
        estado.className = 'oculto';
    }
});