export function validarNombre(nombre) {
    return typeof nombre === 'string' && nombre.trim().length >= 3;
}

export function validarCorreo(correo) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim());
}

export function validarTelefono(telefono) {
    return /^\d{10}$/.test(telefono.trim());
}

export function validarTextoObligatorio(texto, minimo = 4) {
    return typeof texto === 'string' && texto.trim().length >= minimo;
}

export function obtenerDatosFormulario(form) {
    return Object.fromEntries(new FormData(form).entries());
}

// Validación para comentarios
export function validarComentario(comentario) {
    if (typeof comentario !== 'string') return false;

    const texto = comentario.trim().toLowerCase();

    // Evita comentarios demasiado cortos
    if (texto.length < 10) return false;

    // Lista básica de palabras ofensivas
    const palabrasProhibidas = [
        'idiota',
        'estupido',
        'imbecil',
        'malparido',
        'gonorrea',
        'hp'
    ];

    return !palabrasProhibidas.some(palabra =>
        texto.includes(palabra)
    );
}

// Marca el formulario como validado
export function marcarFormulario(form, esValido) {
    form.classList.add('was-validated');

    if (!esValido) {
        const primerCampoInvalido = form.querySelector(':invalid');
        if (primerCampoInvalido) {
            primerCampoInvalido.focus();
        }
    }
}