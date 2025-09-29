import type { Base, MultiLangString } from '~/types/common.model'

// ============================================================================
// TIPOS BÁSICOS
// ============================================================================

export type BlockType = 
    | 'hero'
    | 'features'
    | 'testimonials'
    | 'pricing'
    | 'cta'
    | 'gallery'
    | 'blog'
    | 'contact'
    | 'text'
    | 'media'
    | 'navigation'
    | 'footer'
    | 'custom'

export type FieldType = 
    | 'text'
    | 'multilang'
    | 'textarea'
    | 'multilang-textarea'
    | 'number'
    | 'boolean'
    | 'select'
    | 'color'
    | 'media'
    | 'icon'
    | 'link'
    | 'spacing'
    | 'alignment'
    | 'background'
    | 'variant'
    | 'size'
    | 'array'
    | 'object'

// ============================================================================
// CONFIGURACIÓN Y SETTINGS
// ============================================================================

export interface BlockSettings {
    customId?: string
    customClass?: string
    customStyle?: string
    isMain?: boolean
    isGlobal?: boolean
}

// ============================================================================
// CONTENIDO DEL BLOQUE
// ============================================================================

export interface BlockButton {
    text: MultiLangString
    link?: string
    style?: string              // "primary", "secondary", "outline", "ghost"
    icon?: string
    [key: string]: any
}

export interface BlockContent {
    // Campos básicos
    title?: MultiLangString
    subtitle?: MultiLangString
    description?: MultiLangString
    tagline?: MultiLangString
    
    // Medios y elementos interactivos
    media?: any[]
    buttons?: BlockButton[]
    
    // Array genérico para elementos repetitivos
    items?: BlockItem[]
    
    // Flexibilidad para campos específicos
    [key: string]: any
}

export interface BlockItem {
    // Campos comunes
    title?: MultiLangString
    description?: MultiLangString
    
    // Campos específicos según tipo
    icon?: string               // Para features
    name?: MultiLangString      // Para testimonials, team
    position?: MultiLangString  // Para team members
    company?: MultiLangString   // Para testimonials
    rating?: number             // Para testimonials
    photo?: any                 // Para team, testimonials
    price?: number              // Para pricing
    
    // Flexibilidad
    [key: string]: any
}

// ============================================================================
// ESTILO DEL BLOQUE
// ============================================================================

export interface BlockStyling {
    // Visual
    background?: string
    customBackground?: string
    foreground?: { color?: string }
    shadow?: string
    borderRadius?: string
    blur?: boolean
    overlay?: any
    
    // Espacial
    paddingTop?: string
    paddingBottom?: string
    paddingHorizontal?: string
    gap?: string
    
    // Estructura y Alineación
    alignment?: string
    horizontalAlignment?: string
    verticalAlignment?: string
    textAlignment?: string
    itemAlignment?: string
    columns?: number
    maxWidth?: string
    container?: string
    
    // Animaciones
    animationEnabled?: boolean
    animationPreset?: string
    animationDuration?: number
    animationDelay?: number
    animationVisibleOnce?: boolean
    
    // Responsive
    responsive?: {
        mobile?: Partial<BlockStyling>
        tablet?: Partial<BlockStyling>
        desktop?: Partial<BlockStyling>
    }
    
    // Flexibilidad
    [key: string]: any
}

// ============================================================================
// SISTEMA DE CAMPOS
// ============================================================================

export interface Field {
    name: string
    type: FieldType
    label: string
    component?: string
    required?: boolean
    value?: any
    defaultValue?: any
    placeholder?: string
    description?: string
    group?: string
    subfields?: Field[]
    itemLabel?: string
    maxItems?: number
    min?: number
    max?: number
    step?: number
    options?: Array<{
        value: string | number | boolean
        label: string
        icon?: string
    }>
    condition?: string
    accepts?: string[]
}

// ============================================================================
// BLOQUES
// ============================================================================

// Bloque Maestro (Librería de bloques)
export interface Block extends Base {
    // Identificación
    id: string                  // "hero-1", "features-1"
    type: BlockType
    variant: string             // "1", "default"
    name: MultiLangString
    description?: MultiLangString
    customComponent?: string    // "Hero1", "Features1"
    
    // Contenido por defecto
    content: BlockContent
    style: BlockStyling
    settings?: BlockSettings
    
    // Esquema de campos
    fieldSchema: {
        content: Field[]
        style: Field[]
    }
    
    // Metadatos opcionales
    category?: string
    tags?: string[]
    isPublic?: boolean
    previewImage?: string
}

// Instancia de Bloque en Página
export interface PageBlock {
    // Identificación
    _id?: string                // ID único de instancia (BD)
    id?: string                 // Referencia al bloque maestro
    customComponent?: string    // Componente a renderizar
    type: string
    variant: string
    order?: number
    
    // Estado
    isActive?: boolean
    
    // Contenido específico de esta instancia
    content: BlockContent
    style: BlockStyling
    settings?: BlockSettings
}

// ============================================================================
// PÁGINAS
// ============================================================================

export interface PageSEO {
    title: MultiLangString
    description: MultiLangString
    keywords: string[]
}

export interface Page extends Base {
    _id: string
    websiteId: string
    slug: MultiLangString
    title: MultiLangString
    parentId: string | null
    children: string[]
    blocks: PageBlock[]
    isHomepage: boolean
    seo: PageSEO
    template: string
}

// ============================================================================
// UTILIDADES PARA EL EDITOR
// ============================================================================

export interface FieldRenderConfig {
    field: Field
    value: any
    onChange: (value: any) => void
    onBlur?: () => void
    disabled?: boolean
    readonly?: boolean
    className?: string
}

export interface FieldValidationResult {
    isValid: boolean
    errors: string[]
    warnings?: string[]
}

// Estados del editor
export interface EditorState {
    currentPage?: Page
    selectedPageId: string
    selectedBlockId?: string
    hoveredBlockId?: string
    isDragging: boolean
    viewport: 'desktop' | 'tablet' | 'mobile'
    zoom: number
    sidebarVisible: boolean
    propertiesPanelVisible: boolean
    previewMode: boolean
    hasChanges: boolean
    isSaving: boolean
    lastSaved?: Date
}

// ============================================================================
// LIBRERÍA DE CAMPOS
// ============================================================================

export interface FieldTypeDefinition {
    label: string
    component: string
    icon: string
    defaultValue: any
    props?: {
        [key: string]: any
    }
    validation?: {
        maxLength?: number
        minLength?: number
        min?: number
        max?: number
        step?: number
        pattern?: string
    }
    accepts?: string[]
    requiresOptions?: boolean
    requiresSchema?: boolean
}

export interface FieldLibrary {
    version: string
    description: string
    fieldTypes: {
        [typeName: string]: FieldTypeDefinition
    }
    fields: {
        content: {
            [fieldName: string]: Field
        }
        style: {
            [fieldName: string]: Field  
        }
    }
    itemSchemas: {
        [blockType: string]: {
            [fieldName: string]: Field
        }
    }
}