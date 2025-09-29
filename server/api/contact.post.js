import nodemailer from 'nodemailer'

export default defineEventHandler(async (event) => {
  try {
    // Obtener los datos del formulario
    const body = await readBody(event)
    const { name, stage, details, email, acceptPrivacy, newsletter } = body

    // Validación básica
    if (!name || !stage || !details || !email || !acceptPrivacy) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Faltan campos obligatorios'
      })
    }

    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Email no válido'
      })
    }

    // Configurar el transportador de email
    // Nota: Necesitarás configurar las variables de entorno
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: process.env.SMTP_PORT || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    })

    // Formatear el contenido del email
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #000; border-bottom: 2px solid #000; padding-bottom: 10px;">
          Nueva consulta desde davidsz.co
        </h2>
        
        <div style="margin: 20px 0;">
          <h3 style="color: #333; margin-bottom: 15px;">Información del contacto:</h3>
          
          <div style="background: #f9f9f9; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
            <p><strong>Nombre:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Etapa del proyecto:</strong> ${stage}</p>
            <p><strong>Newsletter:</strong> ${newsletter ? 'Sí quiere suscribirse' : 'No quiere newsletter'}</p>
          </div>
          
          <h3 style="color: #333; margin-bottom: 15px;">Detalles del proyecto:</h3>
          <div style="background: #f0f0f0; padding: 15px; border-radius: 8px; border-left: 4px solid #000;">
            <p style="line-height: 1.6; margin: 0;">${details}</p>
          </div>
        </div>
        
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
          <p style="font-size: 12px; color: #666;">
            Este email fue enviado automáticamente desde el formulario de contacto de davidsz.co
          </p>
        </div>
      </div>
    `

    const textContent = `
Nueva consulta desde davidsz.co

INFORMACIÓN DEL CONTACTO:
- Nombre: ${name}
- Email: ${email}
- Etapa del proyecto: ${stage}
- Newsletter: ${newsletter ? 'Sí quiere suscribirse' : 'No quiere newsletter'}

DETALLES DEL PROYECTO:
${details}

---
Este email fue enviado automáticamente desde el formulario de contacto de davidsz.co
    `

    // Configurar el email
    const mailOptions = {
      from: `"Formulario David SZ" <${process.env.SMTP_USER}>`,
      to: 'hola@davidsz.co',
      subject: `Nueva consulta de ${name} - ${stage}`,
      text: textContent,
      html: htmlContent,
      replyTo: email
    }

    // Enviar el email
    await transporter.sendMail(mailOptions)

    // Respuesta exitosa
    return {
      success: true,
      message: 'Email enviado correctamente'
    }

  } catch (error) {
    console.error('Error enviando email:', error)
    
    throw createError({
      statusCode: 500,
      statusMessage: 'Error interno del servidor'
    })
  }
})
