export class Anunciante {
  id!: number;
  nome!: string;
}

export class Carros {
  id!: number;
  nome!: string;
  marca!: string;
  preco!: number;
  ano!: number;
  imgUrl!: string;
  anunciante!: Anunciante;
  criadoEm!: string;
}

export type CarroRequest = Pick<Carros, 'nome' | 'marca' | 'preco' | 'ano' | 'imgUrl'>;