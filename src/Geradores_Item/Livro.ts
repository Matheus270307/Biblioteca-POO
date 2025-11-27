
export class Livro {
    
    private _titulo: string;
    private _autor: string;
    private _Livro_Id: string; 
    private _anoPublicacao: number;
    private _disponivel: boolean; 

    constructor(
        titulo: string,
        autor: string,
        Livro_Id: string,
        anoPublicacao: number,
        disponivel: boolean = true 
    ) {
        this._titulo = titulo;
        this._autor = autor;
        this._Livro_Id = Livro_Id;
        this._anoPublicacao = anoPublicacao;
        this._disponivel = disponivel;
    }

    // --- Getter e Setter---
   
    public get titulo(): string {
        return this._titulo;
    }

    public get autor(): string {
        return this._autor;
    }

    public get Livro_Id(): string {
        return this._Livro_Id;
    }

    public get anoPublicacao(): number {
        return this._anoPublicacao;
    }

    public get disponivel(): boolean {
        return this._disponivel;
    }

    //---------------------------------------------------------------------------------------------------------------------------//
    
    public set titulo(novoTitulo: string) {
        this._titulo = novoTitulo;
    }

    public set autor(novoAutor: string) {
        this._autor = novoAutor;
    }

    public set anoPublicacao(novoAno: number) {
        this._anoPublicacao = novoAno;
    }
    public set disponivel(status: boolean) {
        this._disponivel = status;
    }

    //---------------------------------------------------------------------------------------------------------------------------//

    public detalhes(): string {
        const status = this._disponivel ? "Disponível" : "Emprestado";
        return `Título: ${this._titulo} | Autor: ${this._autor} | Livro_Id: ${this._Livro_Id} | Ano: ${this._anoPublicacao} | Status: ${status}`;
    }

    public toJSON(): object {
        return {
            titulo: this._titulo,
            autor: this._autor,
            Livro_Id: this._Livro_Id,
            anoPublicacao: this._anoPublicacao,
            disponivel: this._disponivel
        };
    }
}