// Interfaces base para el sistema de tipos web
export interface Base {
  _id?: string
  createdAt: Date
  updatedAt: Date
  isActive?: boolean
}

// Interfaz para strings multiidioma
export interface MultiLangString {
  es: string
  en?: string
  [key: string]: string | undefined
}

// Interfaz para objetos multiidioma
export interface MultiLangObject<T> {
  es: T
  en?: T
  [key: string]: T | undefined
}

// Interfaz para arrays multiidioma
export interface MultiLangArray<T> {
  es: T[]
  en?: T[]
  [key: string]: T[] | undefined
}

// Interfaz para configuración de idiomas
export interface LanguageConfig {
  default: string
  supported: string[]
  fallback: string
}

// Interfaz para metadatos comunes
export interface Metadata {
  title?: string
  description?: string
  keywords?: string[]
  author?: string
  image?: string
  url?: string
}

// Interfaz para configuración de paginación
export interface PaginationConfig {
  page: number
  limit: number
  total: number
  totalPages: number
}

// Interfaz para respuesta API estándar
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  message?: string
  error?: string
  pagination?: PaginationConfig
}

// Interfaz para filtros comunes
export interface BaseFilters {
  search?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  page?: number
  limit?: number
  isActive?: boolean
}

// Interfaz para configuración de ordenamiento
export interface SortConfig {
  field: string
  order: 'asc' | 'desc'
}

// Interfaz para validación de campos
export interface ValidationRule {
  type: 'required' | 'min' | 'max' | 'pattern' | 'email' | 'url' | 'custom'
  value?: string | number | RegExp
  message: string
}

// Interfaz para errores de validación
export interface ValidationError {
  field: string
  message: string
  value?: unknown
}

// Interfaz para configuración de permisos
export interface Permission {
  resource: string
  action: string
  conditions?: Record<string, unknown>
}

// Interfaz para configuración de roles
export interface Role {
  name: string
  description?: string
  permissions: Permission[]
  isDefault?: boolean
}

// Interfaz para configuración de usuario
export interface User extends Base {
  email: string
  name: string
  avatar?: string
  role: string
  isVerified: boolean
  lastLogin?: Date
}

// Interfaz para configuración de archivos
export interface FileInfo {
  name: string
  size: number
  type: string
  url: string
  alt?: string
  width?: number
  height?: number
}

// Interfaz para configuración de enlaces
export interface Link {
  text: string
  url: string
  target?: '_blank' | '_self' | '_parent' | '_top'
  rel?: string
  icon?: string
}

// Interfaz para configuración de botones
export interface Button extends Link {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  style?: 'primary' | 'secondary'
}

// Interfaz para configuración de media
export interface Media {
  type: 'image' | 'video' | 'document'
  url: string
  alt?: MultiLangString
  title?: MultiLangString
  description?: MultiLangString
  width?: number
  height?: number
  duration?: number // Para videos
  size?: number
  format?: string
  urls?: {
    thumb?: string
    small?: string
    medium?: string
    large?: string
    original?: string
  }
  lazy?: boolean
}

// Interfaz para configuración de iconos
export interface Icon {
  name: string
  library?: 'lucide' | 'heroicons' | 'custom'
  size?: number
  color?: string
  className?: string
}

// Interfaz para configuración de colores
export interface Color {
  name: string
  value: string
  category?: 'primary' | 'secondary' | 'neutral' | 'success' | 'warning' | 'error'
}

// Interfaz para configuración de espaciado
export interface Spacing {
  top?: string
  bottom?: string
  left?: string
  right?: string
  horizontal?: string
  vertical?: string
}

// Interfaz para configuración de alineación
export interface Alignment {
  horizontal?: 'left' | 'center' | 'right' | 'justify'
  vertical?: 'top' | 'middle' | 'bottom' | 'stretch'
  text?: 'left' | 'center' | 'right' | 'justify'
}

// Interfaz para configuración de animaciones
export interface Animation {
  enabled: boolean
  preset?: string
  duration?: number
  delay?: number
  easing?: string
  direction?: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse'
  fillMode?: 'none' | 'forwards' | 'backwards' | 'both'
  iterations?: number | 'infinite'
}

// Interfaz para configuración de breakpoints
export interface Breakpoint {
  name: string
  min?: number
  max?: number
  prefix?: string
}

// Interfaz para configuración de tema
export interface Theme {
  name: string
  colors: Record<string, Color>
  fonts: Record<string, string>
  spacing: Record<string, string>
  breakpoints: Breakpoint[]
  animations: Record<string, Animation>
}

// Interfaz para notificaciones (simplificada)
export interface Notification extends Base {
  type: string
  title: string
  message: string
  read: boolean
  organizationId?: string
  targetUserId?: string
}
