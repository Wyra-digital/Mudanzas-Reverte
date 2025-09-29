<template>
  <section
    :id="block.settings?.customId"
    :class="[
      'relative overflow-hidden',
      block.settings?.customClass || '',
      paddingClasses
    ]"
    :style="block.settings?.customStyle"
  >
    <div class="absolute inset-0 bg-background" />

    <div class="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Encabezado centrado y estrecho -->
      <div class="mx-auto max-w-xl text-center space-y-2">
        <p v-if="block.content?.eyebrow" class="text-sm font-medium text-muted-foreground">
          {{ t(block.content.eyebrow) }}
        </p>
        <h2 class="text-3xl sm:text-4xl font-bold tracking-tight">
          {{ t(block.content?.title) || 'Contact us' }}
        </h2>
        <p v-if="block.content?.subtitle" class="text-base sm:text-lg text-muted-foreground">
          {{ t(block.content.subtitle) }}
        </p>
      </div>

      <!-- Formulario comprimido -->
      <div class="mt-10 mx-auto max-w-md sm:max-w-lg">
        <!-- Pasamos la instancia de vee-validate al wrapper de shadcn -->
        <Form :form="form" @submit="onSubmit" class="space-y-6">
          <!-- Name -->
          <FormField v-slot="{ componentField }" name="name">
            <FormItem>
              <FormLabel>{{ t(block.content?.labels?.name) || 'Name' }}</FormLabel>
              <FormControl>
                <Input v-bind="componentField" :placeholder="t(block.content?.placeholders?.name) || 'Your name'" class="rounded-none" />
              </FormControl>
              <FormMessage />
            </FormItem>
          </FormField>

          <!-- Email -->
          <FormField v-slot="{ componentField }" name="email">
            <FormItem>
              <FormLabel>{{ t(block.content?.labels?.email) || 'Email' }}</FormLabel>
              <FormControl>
                <Input v-bind="componentField" type="email" :placeholder="t(block.content?.placeholders?.email) || 'you@email.com'" class="rounded-none" />
              </FormControl>
              <FormMessage />
            </FormItem>
          </FormField>

          <!-- Message -->
          <FormField v-slot="{ componentField }" name="message">
            <FormItem>
              <FormLabel>{{ t(block.content?.labels?.message) || 'Message' }}</FormLabel>
              <FormControl>
                <textarea
                  v-bind="componentField"
                  rows="6"
                  :placeholder="t(block.content?.placeholders?.message) || 'Type your message...'"
                  class="w-full border border-border bg-background text-foreground rounded-none px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground/60"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          </FormField>

          <!-- Terms (checkbox) -->
          <FormField v-slot="{ value, handleChange }" name="terms">
            <FormItem class="space-y-2">
              <div class="flex items-center gap-2">
                <FormControl>
                  <Checkbox :checked="value" @update:checked="handleChange" class="rounded-none" />
                </FormControl>
                <FormLabel class="text-sm font-normal">
                  {{ t(block.content?.labels?.terms) || 'I accept the' }}
                  <NuxtLink to="/terminos" class="underline underline-offset-2">
                    {{ t(block.content?.labels?.termsLink) || 'Terms' }}
                  </NuxtLink>
                </FormLabel>
              </div>
              <FormMessage />
            </FormItem>
          </FormField>

          <!-- Botón centrado -->
          <div class="pt-2 flex justify-center">
            <Button type="submit" :disabled="isSubmitting" class="rounded-none h-10 px-5">
              <span v-if="!isSubmitting">{{ t(block.content?.submitText) || 'Submit' }}</span>
              <span v-else class="opacity-80">{{ t(block.content?.submittingText) || 'Sending...' }}</span>
            </Button>
          </div>

          <!-- Mensajes de estado -->
          <p v-if="submitOk" class="text-center text-sm text-green-600">
            {{ t(block.content?.successText) || 'Message sent successfully.' }}
          </p>
          <p v-if="submitError" class="text-center text-sm text-red-600">
            {{ submitError }}
          </p>
        </Form>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { NuxtLink } from '#components'
import { z } from 'zod'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'

// shadcn-vue UI
import { Form, FormField, FormItem, FormLabel, FormMessage, FormControl } from '~/components/ui/form'
import { Input } from '~/components/ui/input'
import { Checkbox } from '~/components/ui/checkbox'
import { Button } from '~/components/ui/button'

// Props
type Localized = string | Record<string, string>
const props = defineProps<{
  block: any
  lang?: string
}>()
const lang = computed(() => props.lang || 'es')
const t = (v?: Localized) => (typeof v === 'string' ? v : (v?.[lang.value] || (v as any)?.es || (v as any)?.en || ''))

// Paddings (como en tus otros bloques)
const paddingClasses = computed(() => {
  const pt = props.block?.style?.paddingTop
  const pb = props.block?.style?.paddingBottom
  const map: Record<string, string> = { none: 'pt-0', small: 'pt-8', medium: 'pt-12', large: 'pt-16', xlarge: 'pt-32' }
  const mapB: Record<string, string> = { none: 'pb-0', small: 'pb-8', medium: 'pb-12', large: 'pb-16', xlarge: 'pb-32' }
  return `${map[pt] || 'pt-16'} ${mapB[pb] || 'pb-16'}`
})

// Zod 
const formSchema = z.object({
  name: z.string().min(2, { message: 'El nombre es demasiado corto' }).max(80),
  email: z.string().email({ message: 'Correo inválido' }),
  message: z.string().min(10, { message: 'El mensaje debe tener al menos 10 caracteres' }).max(2000),
  terms: z.literal(true, { errorMap: () => ({ message: 'Debes aceptar los términos' }) })
})

const form = useForm({
  validationSchema: toTypedSchema(formSchema),
  initialValues: {
    name: '',
    email: '',
    message: '',
    terms: false
  }
})

const isSubmitting = computed(() => form.isSubmitting.value)
const submitOk = ref(false)
const submitError = ref('')

// Submit handler (solo demo; cambia por tu endpoint)
const onSubmit = form.handleSubmit(async (values) => {
  submitOk.value = false
  submitError.value = ''
  try {
    // Simulamos llamada al servidor
    await new Promise((r) => setTimeout(r, 800))
    submitOk.value = true
    form.resetForm()
  } catch (e: any) {
    submitError.value = e?.message || 'Algo salió mal.'
  }
})
</script>
s