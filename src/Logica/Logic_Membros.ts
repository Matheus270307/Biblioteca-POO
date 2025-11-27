
import { Membro } from '../Geradores_Item/Membro'; 
import { Data } from '../Data';

    //---------------------------------------------------------------------------------------------------------------------------//

export class Logic_Membros{
    static salvarMembros() {
        throw new Error('Method not implemented.');
    }
    private static NOME_ARQUIVO = 'Data_Membros.json'; //----Onde vai Salvar----//
    private _membros: Membro[] = [];

    constructor() {
        
        this.carregarMembros();
    }

    //---------------------------------------------------------------------------------------------------------------------------//

    private carregarMembros(): void {
        this._membros = Data.carregar(Logic_Membros.NOME_ARQUIVO, Membro);
    }

    private salvarMembros(): void {
        Data.salvar(this._membros, Logic_Membros.NOME_ARQUIVO);
    }

    //--------------------------------------------------Cria a Matricula de um Membro------------------------------------------------------------//
    //--------------------------------------------------Verifica se o Mmebro_Id já existe------------------------------------------------------------//

    public adicionarMembro(membro: Membro): boolean {
        
        if (this.buscarMembroPorMatricula(membro.matricula)) {
            console.warn(`Membro com a matrícula "${membro.matricula}" já existe.`);
            return false;
        }

        this._membros.push(membro);
        this.salvarMembros();
        console.log(`Membro "${membro.nome}"; Matrícula: ${membro.matricula}) cadastrado no Sistema!`);
        return true;
    }

    public listarTodos(): Membro[] {
        return this._membros;
    }

    
    public buscarMembroPorMatricula(matricula: string): Membro | undefined {
        return this._membros.find(membro => membro.matricula === matricula);
    }

    //--------------------------------------------------Atualiza o Membro------------------------------------------------------------//
    //--------------------------------------------------Verifica se o Id do Membro Existe------------------------------------------------------------//

    public atualizarMembro(matricula: string, novosDados: { nome?: string, endereco?: string, telefone?: string }): boolean {
        const membro = this.buscarMembroPorMatricula(matricula);

        if (!membro) {
            console.warn(`Membro com a matrícula "${matricula}" não encontrado.`);
            return false;
        }

        if (novosDados.nome) membro.nome = novosDados.nome;
        if (novosDados.endereco) membro.endereco = novosDados.endereco;
        if (novosDados.telefone) membro.telefone = novosDados.telefone;
        
        this.salvarMembros();
        console.log(`Membro com a matrícula "${matricula}" foi atualizado!`);
        return true;
    }

    public removerMembro(matricula: string): boolean {
        const indice = this._membros.findIndex(membro => membro.matricula === matricula);

    //--------------------------------------------------Remove Membro------------------------------------------------------------//
    //--------------------------------------------------Verifica se o Id do Membro Existe------------------------------------------------------------//

        if (indice === -1) {
            console.warn(`Membro com a matrícula "${matricula}" não foi encontrado.`);
            return false;
        }
        
        this._membros.splice(indice, 1);
        this.salvarMembros();
        console.log(`O Membro com matrícula "${matricula}" foi removido.`);
        return true;
    }
}