document.addEventListener('DOMContentLoaded', () => {
    const enrollForm = document.querySelector('.enroll-form');

    if (enrollForm) {
        enrollForm.addEventListener('submit', (e) => {
            const tallerInput = enrollForm.querySelector('input[name="taller"]');

            // Si es Intermedio o Avanzado, permite que el formulario vaya a pago.html
            if (tallerInput && (tallerInput.value === 'intermedio' || tallerInput.value === 'avanzado')) {
                return;
            }

            // Si es el Taller Básico (sin cobro), muestra el mensaje de registro exitoso
            e.preventDefault();
            alert('¡Gracias por inscribirte! Tu registro ha sido procesado con éxito.');
            enrollForm.reset();
        });
    }
});