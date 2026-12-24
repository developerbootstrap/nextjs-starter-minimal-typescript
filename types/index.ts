/**
 * TypeScript type definitions for the Next.js starter
 * Provides common types used throughout the application
 */

/**
 * Base API response structure
 */
export interface ApiResponse<T = unknown> {
  data?: T
  message?: string
  error?: string
  success: boolean
  timestamp: string
}

/**
 * Pagination information
 */
export interface PaginationInfo {
  page: number
  limit: number
  total: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

/**
 * Paginated API response
 */
export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: PaginationInfo
}

/**
 * User interface
 */
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'admin' | 'user'
  createdAt: string
  updatedAt: string
}

/**
 * Navigation link
 */
export interface NavLink {
  href: string
  label: string
  icon?: string
  external?: boolean
}

/**
 * Feature card data
 */
export interface Feature {
  icon: string
  title: string
  description: string
  link?: string
}

/**
 * Technology card data
 */
export interface Technology {
  name: string
  version: string
  description: string
  link?: string
  logo?: string
}

/**
 * Theme configuration
 */
export interface ThemeConfig {
  mode: 'light' | 'dark' | 'system'
  primaryColor: string
  secondaryColor: string
}

/**
 * SEO metadata
 */
export interface SEOData {
  title: string
  description: string
  keywords?: string[]
  image?: string
  url?: string
  type?: 'website' | 'article' | 'product'
}

/**
 * Form validation error
 */
export interface ValidationError {
  field: string
  message: string
}

/**
 * Form state
 */
export interface FormState<T = unknown> {
  data: T
  errors: ValidationError[]
  isSubmitting: boolean
  isValid: boolean
}

/**
 * Loading state
 */
export type LoadingState = 'idle' | 'pending' | 'success' | 'error'

/**
 * Async operation state
 */
export interface AsyncState<T = unknown> {
  data?: T
  error?: string
  status: LoadingState
}

/**
 * Environment configuration
 */
export interface Environment {
  NODE_ENV: 'development' | 'production' | 'test'
  NEXT_PUBLIC_API_URL: string
  NEXT_PUBLIC_SITE_URL: string
}

/**
 * Component props with children
 */
export interface WithChildren {
  children: React.ReactNode
}

/**
 * Component props with className
 */
export interface WithClassName {
  className?: string
}

/**
 * Common button variants
 */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link'

/**
 * Common button sizes
 */
export type ButtonSize = 'sm' | 'md' | 'lg'

/**
 * Button props
 */
export interface ButtonProps extends WithClassName {
  variant?: ButtonVariant
  size?: ButtonSize
  disabled?: boolean
  loading?: boolean
  type?: 'button' | 'submit' | 'reset'
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
}

/**
 * Input field props
 */
export interface InputProps extends WithClassName {
  type?: string
  placeholder?: string
  value?: string
  defaultValue?: string
  disabled?: boolean
  required?: boolean
  error?: string
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void
}

/**
 * Modal props
 */
export interface ModalProps extends WithChildren, WithClassName {
  isOpen: boolean
  onClose: () => void
  title?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

/**
 * Toast notification
 */
export interface Toast {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message?: string
  duration?: number
  action?: {
    label: string
    onClick: () => void
  }
}

/**
 * Local storage keys
 */
export enum StorageKeys {
  THEME = 'theme',
  USER_PREFERENCES = 'userPreferences',
  LAST_VISITED = 'lastVisited',
}

/**
 * Event tracking data
 */
export interface EventData {
  event: string
  category?: string
  action?: string
  label?: string
  value?: number
  userId?: string
}

/**
 * Utility type for making all properties optional
 */
export type Partial<T> = {
  [P in keyof T]?: T[P]
}

/**
 * Utility type for making all properties required
 */
export type Required<T> = {
  [P in keyof T]-?: T[P]
}

/**
 * Utility type for picking specific properties
 */
export type Pick<T, K extends keyof T> = {
  [P in K]: T[P]
}

/**
 * Utility type for omitting specific properties
 */
export type Omit<T, K extends PropertyKey> = Pick<T, Exclude<keyof T, K>>
