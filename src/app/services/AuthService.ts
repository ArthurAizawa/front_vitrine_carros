import { HttpClient } from "@angular/common/http"
import { computed, inject, Injectable, signal } from "@angular/core"
import { Router } from "@angular/router"
import { LoginRequest, RegistroRequest, TokenResponse, Usuario } from "../models/auth"
import { Observable, switchMap, tap } from "rxjs"
import { API_URL } from "../api"

const CHAVE_TOKEN = "token"

function tokenExpirado(token: string): boolean {
    try {
        //JWT tem 3 partes (header; payload; signature)
        // Header guarda metados do token e o algoritmo para assinar (hs256 ou rs256)
        // payload carrega dados e claims. Daí o acesso ('.')[1], para acessar ID de user 
        // Signature garente a integridade do token combinando header e payload codificados em base64url com um key no alg indicado
        const body = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
        const payload = JSON.parse(atob(body))
        return typeof payload.exp !== 'number' || payload.exp * 1000 <= Date.now() //igualando a base de milisegundos para segundos e compara com o horario atual
    } catch {
        return true
    }
}

@Injectable({ providedIn: 'root' })
export class AuthService {
    private http = inject(HttpClient)
    private router = inject(Router)

    private _token = signal<string | null>(this.lerTokenSalvo())

    user = signal<Usuario | null>(null)
    logado = computed(() => this._token() !== null)
    admin = computed(() => this.user()?.role === 'ADMIN')

    login(dados: LoginRequest): Observable<Usuario> {
        return this.http.post<TokenResponse>(`${API_URL}/auth/login`, dados).pipe(
            tap((resposta) => this.guardarToken(resposta.token)),
            switchMap(() => this.carregarPerfil()),
        )
    }

    registrar(dados: RegistroRequest) : Observable<Usuario> {
        return this.http.post<Usuario>(`${API_URL}/auth/registrar`, dados)
    }

    logout(){
        this.limparSessao()
        this.router.navigate(['/login'])
    }

    tokenAtual(): string | null{
        const token = this.tokenAtual()
        if(token && tokenExpirado(token)){
            this.limparSessao()
            return null
        }
        return null
    }

    limparSessao() {
        localStorage.removeItem(CHAVE_TOKEN)
        this._token.set(null)
        this.user.set(null)
    }

    restaurarSessao(){
        if(this.tokenAtual()){
            this.carregarPerfil().subscribe({error:()=>{}})
        }
    }


    private carregarPerfil(): Observable<Usuario> {
        return this.http
            .get<Usuario>(`${API_URL}/usuarios/me`)
            .pipe(tap((user) => this.user.set(user)))
    }

    private guardarToken(token: string) {
        localStorage.setItem(CHAVE_TOKEN, token)
        this._token.set(token)
    }

    private lerTokenSalvo(): string | null {
        const token = localStorage.getItem(CHAVE_TOKEN)
        if (token && tokenExpirado(CHAVE_TOKEN)) {
            localStorage.removeItem(CHAVE_TOKEN)
            return null
        }
        return token
    }
}