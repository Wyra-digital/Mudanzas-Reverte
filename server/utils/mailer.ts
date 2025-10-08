import nodemailer from 'nodemailer'

export const createTransporter = () => {
  return nodemailer.createTransport({
    // Configuración del servidor SMTP
    host: process.env.SMTP_HOST || 'smtp.ionos.es',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_PORT === '465', // true para 465, false para otros puertos
    
    // Autenticación
    auth: {
      user: process.env.SMTP_USER || 'test@unfinitisolutions.com',
      pass: process.env.SMTP_PASS
    },

    // Configuración TLS
    tls: {
      rejectUnauthorized: true,
      minVersion: 'TLSv1.2',
      servername: 'smtp.ionos.es'
    },

    // Configuración del dominio
    name: 'unfinitisolutions.com',
    
    // Configuración de timeouts y autenticación
    authMethod: 'LOGIN',
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 30000,

    // Debug (solo en desarrollo)
    debug: process.env.NODE_ENV === 'development',
    logger: process.env.NODE_ENV === 'development'
  })
}

export const sendEmail = async (options: {
  to: string | string[]
  subject: string
  html: string
  attachments?: Array<{
    filename: string
    content: string | Buffer
    contentType?: string
  }>
}) => {
  const transporter = createTransporter()

  const mailOptions = {
    from: `"Mudanzas Reverte" <${process.env.SMTP_USER || 'test@unfinitisolutions.com'}>`,
    to: options.to,
    subject: options.subject,
    html: options.html,
    attachments: options.attachments
  }

  try {
    const info = await transporter.sendMail(mailOptions)
    console.log('Email enviado:', info.messageId)
    return { success: true, messageId: info.messageId }
  } catch (error) {
    console.error('Error al enviar email:', error)
    throw error
  }
}