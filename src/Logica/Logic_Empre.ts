// src/servicos/GerenciadorEmprestimo.ts

import { Emprestimo } from '../Geradores_Item/Emprestimo'; 
import { Data } from '../Data';
import { Logic_Livros } from './Logic_Livro';
import { Logic_Membros} from './Logic_Membros';

    //---------------------------------------------------------------------------------------------------------------------------//

export class Logic_Empre {
    private static NOME_ARQUIVO = 'Data_Empre.json'; //----Onde vai Salvar----//
    private _Emprestimo: Emprestimo[] = [];
    private Logic_Livros: Logic_Livros;
    private Logic_Membro: Logic_Membros;

    constructor(gl: Logic_Livros, gm: Logic_Membros) {
        this.Logic_Livros = gl;
        this.Logic_Membro= gm;
        this.carregarEmprestimo();
    }

    //---------------------------------------------------------------------------------------------------------------------------//

    private carregarEmprestimo(): void {
        this._Emprestimo = Data.carregar(Logic_Empre.NOME_ARQUIVO, Emprestimo);
    }

    private salvarEmprestimo(): void {
        Data.salvar(this._Emprestimo, Logic_Empre.NOME_ARQUIVO);
    }

    //------------------------------------------------------Faz Emprestimo do Livro----------------------------------------------------------------------------//
    //------------------------------------------------------Verifica se o Id do Livro Existe-------------------------------------------------------------------//
    //------------------------------------------------------Verifica se o Id do Membro Existe------------------------------------------------------------------//
    //------------------------------------------------------Verifica se Livro Já foi Emprestado----------------------------------------------------------------//

    public realizarEmprestimo(Livro_Id: string, Membro_Id: string): boolean {
        const Logic_Livro = this.Logic_Livros.buscarLogic_LivroPorLivro_Id(Livro_Id);
        const membro = this.Logic_Membro.buscarMembroPorMatricula(Membro_Id);

        if (!Logic_Livro) {
            console.warn(`Livro com o Id "${Livro_Id}" não foi encontrado.`);
            return false;
        }
        if (!membro) {
            console.warn(`Membro com a Matrícula "${Membro_Id}" não foi encontrado.`);
            return false;
        }
        if (!Logic_Livro.disponivel) {
            console.warn(`Livro com o Id "${Logic_Livro.titulo}" já está emprestado.`);
            return false;
        }

        const novoEmprestimo = new Emprestimo(Livro_Id, Membro_Id);
        this._Emprestimo.push(novoEmprestimo);

        Logic_Livro.disponivel = false;

        this.salvarEmprestimo();
        
        this.Logic_Livros.atualizarLogic_Livro(Livro_Id, {});
        
        console.log(`Livro "${Logic_Livro.titulo}" foi emprestado ao Membro "${membro.nome}".`);
        return true;
    }
    
    //------------------------------------------------------Faz Devolução do Livro-----------------------------------------------------------------------------//
    //------------------------------------------------------Verifica se o Livro Existe está em Emprestimo------------------------------------------------------//
    //------------------------------------------------------Verifica se o Id do Livro Existe------------------------------------------------------------------//

    public registrarDevolucao(Livro_Id: string, Membro_Id: string): boolean {
        const emprestimoAtivo = this._Emprestimo.find(e => 
            e.Livro_Id === Livro_Id && 
            e.Membro_Id === Membro_Id && 
            e.isAtivo()
        );

        if (!emprestimoAtivo) {
            console.warn(`Não existe empréstimo ativo para o Livro "${Livro_Id}" e o Membro "${Membro_Id}".`);
            return false;
        }

        const Logic_Livro = this.Logic_Livros.buscarLogic_LivroPorLivro_Id(Livro_Id);
        if (!Logic_Livro) {
             console.error(`Livro não encontrado, mas está em um empréstimo ativo.`);
             return false;
        }

        emprestimoAtivo.DataDevo = new Date();

        Logic_Livro.disponivel = true;

        this.salvarEmprestimo();
        this.Logic_Livros.atualizarLogic_Livro(Livro_Id, {});

        console.log(`Devolução registrada com sucesso para o Livro "${Logic_Livro.titulo}".`);
        return true;
    }

    public listarEmprestimoAtivos(): Emprestimo[] {
        return this._Emprestimo.filter(e => e.isAtivo());
    }

    public listarHistorico(): Emprestimo[] {
        return this._Emprestimo;
    }
}