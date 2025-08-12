// 공통 타입 정의

// 기본 엔티티 타입
export interface IBaseEntity {
  id: string
  created_at: string
  updated_at: string
}

// 사용자 타입
export interface IUser extends IBaseEntity {
  email: string
  full_name?: string
  avatar_url?: string
}

// 공통 API 응답 타입
export interface IApiResponse<T = any> {
  data?: T
  error?: string
  message?: string
}

// 페이지네이션 타입
export interface IPagination {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface IPaginatedResponse<T> extends IApiResponse<T[]> {
  pagination?: IPagination
}

// 폼 상태 타입
export interface IFormState {
  loading: boolean
  error?: string
  success?: boolean
}

// 네비게이션 메뉴 아이템 타입
export interface IMenuItem {
  id: string
  label: string
  href: string
  icon?: string
  children?: IMenuItem[]
}