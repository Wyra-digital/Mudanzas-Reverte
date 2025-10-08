import nodemailer from 'nodemailer'

export default defineEventHandler(async (event) => {
  try {
    // Obtener los datos del formulario
    const body = await readBody(event)
    const { name, email, message, terms } = body

    // Validación básica
    if (!name || !email || !message || !terms) {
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
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.ionos.es',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_PORT === '465',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      },
      tls: {
        rejectUnauthorized: true,
        minVersion: 'TLSv1.2'
      }
    })

    // ============================================
    // EMAIL 1: Para el administrador (soporte@wyra.digital)
    // ============================================
    const adminHtmlContent = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body style="margin:0; padding:0; font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color:#f5f5f5;">
        
        <div style="max-width:600px; margin:40px auto; background-color:#ffffff; border-radius:10px; overflow:hidden; box-shadow:0 2px 8px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <div style="background-color:#C2651A; text-align:center; padding:32px 24px;">
            <h1 style="color:#ffffff; font-size:32px; margin:0; font-weight:600; letter-spacing:-0.02em;">
              Mudanzas Reverte
            </h1>
            <p style="color:#ffffff; font-size:16px; margin:12px 0 0; opacity:0.95;">
              Nuevo mensaje de contacto
            </p>
          </div>

          <!-- Contenido -->
          <div style="padding:32px 24px;">
            
            <!-- Datos del contacto -->
            <div style="background:#f9fafb; border:1px solid #e5e7eb; border-radius:8px; padding:24px; margin-bottom:24px;">
              <h3 style="margin:0 0 20px 0; color:#1f2937; font-size:18px; font-weight:600;">
                Información del contacto
              </h3>

              <div style="margin-bottom:16px;">
                <div style="font-size:13px; color:#6b7280; margin-bottom:4px; text-transform:uppercase; letter-spacing:0.05em;">
                  Nombre
                </div>
                <div style="font-weight:600; color:#1f2937; font-size:16px;">
                  ${name}
                </div>
              </div>

              <div style="margin-bottom:0;">
                <div style="font-size:13px; color:#6b7280; margin-bottom:4px; text-transform:uppercase; letter-spacing:0.05em;">
                  Email
                </div>
                <div style="font-weight:600; color:#1f2937; font-size:16px;">
                  <a href="mailto:${email}" style="color:#C2651A; text-decoration:none;">
                    ${email}
                  </a>
                </div>
              </div>
            </div>

            <!-- Mensaje -->
            <div style="background:#f9fafb; border:1px solid #e5e7eb; border-radius:8px; padding:24px;">
              <h3 style="margin:0 0 16px 0; color:#1f2937; font-size:18px; font-weight:600;">
                Mensaje
              </h3>
              <p style="white-space:pre-wrap; margin:0; color:#374151; line-height:1.6; font-size:15px;">
                ${message}
              </p>
            </div>

          </div>

          <!-- Footer -->
          <div style="background:#f9fafb; padding:24px; text-align:center; border-top:1px solid #e5e7eb;">
            <p style="margin:0; font-size:13px; color:#6b7280;">
              © ${new Date().getFullYear()} Mudanzas Reverte - Todos los derechos reservados
            </p>
          </div>

        </div>
      </body>
      </html>
    `

    const adminTextContent = `
Nuevo mensaje de contacto - Mudanzas Reverte

INFORMACIÓN DEL CONTACTO:
- Nombre: ${name}
- Email: ${email}

MENSAJE:
${message}

---
Este email fue enviado automáticamente desde el formulario de contacto de Mudanzas Reverte
    `

    // ============================================
    // EMAIL 2: Para el usuario (confirmación)
    // ============================================
    const userHtmlContent = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body style="margin:0; padding:0; font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color:#f5f5f5;">
        
        <div style="max-width:600px; margin:40px auto; background-color:#ffffff; border-radius:10px; overflow:hidden; box-shadow:0 2px 8px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <div style="background-color:#C2651A; text-align:center; padding:32px 24px;">
            <h1 style="color:#ffffff; font-size:32px; margin:0; font-weight:600; letter-spacing:-0.02em;">
              Mudanzas Reverte
            </h1>
          </div>

          <!-- Contenido -->
          <div style="padding:40px 24px;">
            
            <h2 style="color:#1f2937; font-size:24px; margin:0 0 16px 0; font-weight:600;">
              ¡Gracias por contactarnos, ${name}!
            </h2>
            
            <p style="color:#374151; line-height:1.6; font-size:16px; margin:0 0 20px 0;">
              Hemos recibido tu mensaje correctamente y nos pondremos en contacto contigo lo antes posible.
            </p>

            <div style="background:#f9fafb; border-left:4px solid #C2651A; padding:20px; border-radius:4px; margin:24px 0;">
              <p style="margin:0; color:#6b7280; font-size:14px; line-height:1.6;">
                <strong style="color:#1f2937;">Tu mensaje:</strong><br/>
                ${message}
              </p>
            </div>

            <p style="color:#6b7280; font-size:14px; line-height:1.6; margin:24px 0 0 0;">
              Si tienes alguna duda adicional, no dudes en contactarnos.
            </p>

          </div>

          <!-- Footer -->
          <div style="background:#f9fafb; padding:24px; text-align:center; border-top:1px solid #e5e7eb;">
            <p style="margin:0 0 8px 0; font-size:14px; color:#1f2937; font-weight:500;">
              Mudanzas Reverte
            </p>
            <p style="margin:0; font-size:13px; color:#6b7280;">
              © ${new Date().getFullYear()} Todos los derechos reservados
            </p>
          </div>

        </div>
      </body>
      </html>
    `

    const userTextContent = `
¡Gracias por contactarnos, ${name}!

Hemos recibido tu mensaje correctamente y nos pondremos en contacto contigo lo antes posible.

Tu mensaje:
${message}

Si tienes alguna duda adicional, no dudes en contactarnos.

---
Mudanzas Reverte
© ${new Date().getFullYear()} Todos los derechos reservados
    `

    // ============================================
    // ENVIAR EMAILS
    // ============================================

    // Email al administrador
    const adminMailOptions = {
      from: `"Mudanzas Reverte" <${process.env.SMTP_USER}>`,
      to: 'soporte@wyra.digital',
      subject: `Nuevo mensaje de contacto - ${name}`,
      text: adminTextContent,
      html: adminHtmlContent,
      replyTo: email
    }

    // Email de confirmación al usuario
    const userMailOptions = {
      from: `"Mudanzas Reverte" <${process.env.SMTP_USER}>`,
      to: email,
      subject: 'Confirmación de contacto - Mudanzas Reverte',
      text: userTextContent,
      html: userHtmlContent
    }

    // Enviar ambos emails
    await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(userMailOptions)
    ])

    // Respuesta exitosa
    return {
      success: true,
      message: 'Emails enviados correctamente'
    }

  } catch (error) {
    console.error('Error enviando email:', error)
    
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.message || 'Error al enviar el mensaje'
    })
  }
})