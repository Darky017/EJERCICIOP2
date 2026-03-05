const { createApp, ref, computed } = Vue;

createApp({
  setup() {
    const idInput = ref('');
    const estado = ref(''); // '', 'cargando', 'ok', 'error'
    const personaje = ref(null);
    const mensajeError = ref('');

    const esNumero = (v) => /^\d+$/.test(String(v).trim());
    const esIdValido = computed(() => esNumero(idInput.value));
    const submitDeshabilitado = computed(() => {
      const v = idInput.value.trim();
      return v === '' || !esNumero(v);
    });

    async function buscar() {
      const id = idInput.value.trim();
      if (!id || !esNumero(id)) return;

      estado.value = 'cargando';
      personaje.value = null;
      mensajeError.value = '';

      try {
        const res = await fetch(`/api/people/${id}`);
        const data = await res.json();

        if (!res.ok) {
          estado.value = 'error';
          mensajeError.value = data.error || 'Personaje no encontrado. Prueba con un ID entre 1 y 83.';
          return;
        }

        personaje.value = data;
        estado.value = 'ok';
      } catch (err) {
        estado.value = 'error';
        mensajeError.value = 'No se pudo conectar con el servidor. Comprueba que esté en marcha.';
      }
    }

    return {
      idInput,
      estado,
      personaje,
      mensajeError,
      esIdValido,
      submitDeshabilitado,
      buscar,
    };
  },
}).mount('#app');
