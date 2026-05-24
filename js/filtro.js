document.addEventListener('DOMContentLoaded', function() {
    // Usamos 'rangoPrecio' porque es el ID que pusiste en tu HTML
    const rangoPrecio = document.getElementById('rangoPrecio');
    
    // Usamos 'valor-dinamico' porque es el ID que pusiste en tu HTML para mostrar el número
    const displayMax = document.getElementById('valor-dinamico');
    
    rangoPrecio.addEventListener('input', function() {
        const max = parseInt(this.value);
        
        // 1. Actualizar el texto del precio máximo en el HTML
        if (displayMax) {
            displayMax.textContent = max; // Ya tiene el signo '$' en el HTML, solo actualizamos el número
        }
        
        // 2. Filtrar productos
        const productos = document.querySelectorAll('.producto-item');
        productos.forEach(item => {
            const precio = parseInt(item.getAttribute('data-precio'));
            
            // Mostrar si es menor o igual al valor del slider
            if (precio <= max) {
                // Usamos 'flex' para mantener el diseño de Bootstrap de tu catálogo
                item.style.setProperty('display', 'flex', 'important');
            } else {
                item.style.setProperty('display', 'none', 'important');
            }
        });
    });
});

