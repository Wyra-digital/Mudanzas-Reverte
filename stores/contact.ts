import { defineStore } from "pinia";

export const useContactStore = defineStore("contact", {
  actions: {
    async submitForm(values: {
      name: string;
      email: string;
      message: string;
      terms: boolean;
    }) {
      // Validar que ningún campo obligatorio esté vacío
      if (!values.name || !values.email || !values.message || !values.terms) {
        throw new Error("Todos los campos obligatorios deben estar completos");
      }

      // Validar formato de correo electrónico
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(values.email)) {
        throw new Error("El correo electrónico no es válido");
      }

      try {
        const res = await $fetch("/api/content/contacto", {
          method: "POST",
          body: {
            name: values.name,
            email: values.email,
            message: values.message,
            terms: values.terms
          },
        });
        return res;
      } catch (err: any) {
        console.error("Error en submitForm:", err);
        throw new Error(err?.data?.statusMessage || err?.message || "Error al enviar el mensaje");
      }
    },
  },
});