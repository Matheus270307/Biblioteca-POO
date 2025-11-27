import { Livro } from '../Geradores_Item/Livro'; 
import { Data } from '../Data'; // Diz que ta errado mas ta certo

    //---------------------------------------------------------------------------------------------------------------------------//

export class Logic_Livros {
    private static NOME_ARQUIVO = 'Data_Livros.json'; //----Onde vai Salvar----//
    private _Livros: Livro[] = [];

    constructor() {
        this.carregarLogic_Livros();
    }

    private carregarLogic_Livros(): void {
        this._Livros = Data.carregar(Logic_Livros.NOME_ARQUIVO, Livro);
    }

    public salvar_Livros(): void {
        Data.salvar(this._Livros, Logic_Livros.NOME_ARQUIVO);
    }

    //--------------------------------------------------Adiciona Livro-----------------------------------------------------//
    //--------------------------------------------------Verifica se Tem o mesmo ID-----------------------------------------------------//

    public adicionarLogic_Livro(Logic_Livro: Livro): boolean {
        if (this.buscarLogic_LivroPorLivro_Id(Logic_Livro.Livro_Id)) {
            console.warn(` O Livro com o Id "${Logic_Livro.Livro_Id}" Não foi salvo, pois já existe um Livro com este Id.`);
            return false;
        }

        this._Livros.push(Logic_Livro);
        this.salvar_Livros();
        console.log(`Seu Livro "${Logic_Livro.titulo}" foi Salvo!`);
        return true;
    }

    public listarTodos(): Livro[] {
        return this._Livros;
    }

    public buscarLogic_LivroPorLivro_Id(Livro_Id: string): Livro | undefined {
        return this._Livros.find(_Livro => _Livro.Livro_Id === Livro_Id);
    }
    
    //--------------------------------------------------Livro Atualizado-----------------------------------------------------//

    public atualizarLogic_Livro(Livro_Id: string, novosDados: { titulo?: string, autor?: string, anoPublicacao?: number }): boolean {
        const Logic_Livro = this.buscarLogic_LivroPorLivro_Id(Livro_Id);

        if (!Logic_Livro) {
            console.warn(`Livro com Id "${Livro_Id}" não encontrado.`);
            return false;
        }

        if (novosDados.titulo) Logic_Livro.titulo = novosDados.titulo;
        if (novosDados.autor) Logic_Livro.autor = novosDados.autor;
        if (novosDados.anoPublicacao) Logic_Livro.anoPublicacao = novosDados.anoPublicacao;
        
    //--------------------------------------------------Remover Livro-----------------------------------------------------//

        this.salvar_Livros();
        console.log(`Livro com Id "${Livro_Id}" foi atualizado!`);
        return true;
    }
    public removerLogic_Livro(Livro_Id: string): boolean {
        const indice = this._Livros.findIndex(_Livro => _Livro.Livro_Id === Livro_Id);

    //--------------------------------------------------Verifica se Existe-----------------------------------------------------//

        if (indice === -1) {
            console.warn(` Livro com Id "${Livro_Id}" não encontrado.`);
            return false;
        }

    //--------------------------------------------------Verifica se Já Emprestado-----------------------------------------------------//

        if (!this._Livros[indice].disponivel) {
             console.warn(`Livro com Id "${Livro_Id}" não pode ser removido, porque está emprestado.`);
             return false;
        }

        //--------------------------------------------------Livro Removido!!-----------------------------------------------------//

        this._Livros.splice(indice, 1);
        this.salvar_Livros();
        console.log(`Livro com Id "${Livro_Id}" foi removido!`);
        return true;
    }
}