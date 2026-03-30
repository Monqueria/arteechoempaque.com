// 1. Configuración inicial: Número de teléfono (con código de país, sin el signo +)
const TELEFONO_WHATSAPP = "573106299614";

// 2. Función para el Formulario de Contacto
const formulario = document.getElementById('formulario');

if (formulario) {
    formulario.addEventListener('submit', function(event) {
        // Evita que la página se recargue al dar clic en enviar
        event.preventDefault();

        // Capturar los valores de los inputs
        const nombre = document.getElementById('nombre').value;
        const correo = document.getElementById('correo').value;
        const mensaje = document.getElementById('mensaje').value;

        // Construir el mensaje de texto
        const textoPersonalizado = `Hola Arte Echo Empaque! %0A%0A` +
            `*Nombre:* ${nombre}%0A` +
            `*Correo:* ${correo}%0A` +
            `*Consulta:* ${mensaje}`;

        // Crear la URL final
        const urlWhatsApp = `https://wa.me/${TELEFONO_WHATSAPP}?text=${textoPersonalizado}`;

        // Abrir en una nueva ventana
        window.open(urlWhatsApp, '_blank');
    });
}

// 3. Función para los botones del Catálogo (Cotizar)
function cotizarProducto(nombreProducto) {
    const mensajeCatalogo = `Hola! Me interesa cotizar el siguiente producto: *${nombreProducto}*`;
    const urlWhatsApp = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensajeCatalogo)}`;
    
    window.open(urlWhatsApp, '_blank');
}

// 4. Función para el botón flotante y el botón del Hero
function abrirWhatsApp() {
    const mensajeGeneral = "Hola! Quisiera solicitar información sobre sus empaques personalizados.";
    const urlWhatsApp = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensajeGeneral)}`;
    
    window.open(urlWhatsApp, '_blank');
}