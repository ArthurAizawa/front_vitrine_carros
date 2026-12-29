export interface Usuario{
    id: number
    nome: string
    email: string
    role: 'USER'|'ADMIN'
}

export interface LoginRequest {
    email: string
    senha: string
}

export interface RegistroRequest {
    nome: string
    email: string
    senha: string
}

export interface TokenResponse {
    token: string
    tipo: string
    expiraEmSegundos: number
}