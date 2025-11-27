import * as readline from 'readline';

// Importação dos Gerenciadores
import { Logic_Livros } from '../Logica/Logic_Livro';
import { Logic_Membros } from '../Logica/Logic_Membros';
import { Logic_Empre } from '../Logica/Logic_Empre';

import { Livro } from '../Geradores_Item/Livro';
import { Membro } from '../Geradores_Item/Membro';

export class CLI {
    private rl: readline.Interface;
    private Logic_Livros: Logic_Livros;
    private Logic_Membros: Logic_Membros;
    private Logic_Emprestimos: Logic_Empre;

    constructor(
        gl: Logic_Livros,
        gm: Logic_Membros,
        ge: Logic_Empre
    ) {
        this.Logic_Livros = gl;
        this.Logic_Membros = gm;
        this.Logic_Emprestimos = ge;

        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
        });
    }

    public iniciar(): void {
        console.log("✨ 《 Biblioteca POO 》 ✨");
        this.Menu_Inicial();
    }

    private perguntar(pergunta: string): Promise<string> {
        return new Promise(resolve => {
            this.rl.question(`❯ ${pergunta}`, resolve);
        });
    }

    //----------------------------- Menu Inicial --------------------------------//

    private async Menu_Inicial(): Promise<void> {
        console.log("\n🛎️  《 Menu Inicial 》");
        console.log("1️⃣  Cadastrar Livros");
        console.log("2️⃣  Cadastrar Membros");
        console.log("3️⃣  Exibir Empréstimos Ativos");
        console.log("4️⃣  Sair do Sistema");

        const opcao = await this.perguntar("Digite sua escolha:");

        switch (opcao.trim()) {
            case '1':
                await this.LivrosMenu();
                break;
            case '2':
                await this.menuMembros();
                break;
            case '3':
                await this.menuEmprestimo();
                break;
            case '4':
                this.encerrar();
                return;
            default:
                console.log("❌ Opção inválida, tente novamente.");
                break;
        }
        this.Menu_Inicial();
    }

    //----------------------------- Menu dos Livros --------------------------------//
    private async LivrosMenu(): Promise<void> {
        console.log("\n📚 《 Menu dos Livros 》");
        console.log("1️⃣  Inserir Novo Livro");
        console.log("2️⃣  Listar Todos os Livros");
        console.log("3️⃣  Modificar Livro");
        console.log("4️⃣  Excluir Livro");
        console.log("5️⃣  Retornar ao Menu Inicial");

        const opcao = await this.perguntar("Selecione uma opção:");

        switch (opcao.trim()) {
            case '1':
                await this.adicionarLogic_Livro();
                break;
            case '2':
                this.listarLivros();
                break;
            case '3':
                await this.atualizarLogic_Livro();
                break;
            case '4':
                await this.removerLogic_Livro();
                break;
            case '5':
                return;
            default:
                console.log("❌ Opção inválida, por favor tente de novo.");
                break;
        }
        await this.LivrosMenu();
    }

    private async adicionarLogic_Livro(): Promise<void> {
        console.log("\n📚 《 Adicionar Livro 》");
        const titulo = await this.perguntar("Informe o título: ");
        const autor = await this.perguntar("Informe o autor: ");
        const Livro_Id = await this.perguntar("Informe o ID do livro: ");
        const anoPublicacao = parseInt(await this.perguntar("Ano de publicação: "));

        if (isNaN(anoPublicacao)) {
            console.warn("⚠️ Ano inválido. Cancelando operação.");
            return;
        }

        const novoLogic_Livro = new Livro(titulo, autor, Livro_Id, anoPublicacao);
        this.Logic_Livros.adicionarLogic_Livro(novoLogic_Livro);
    }

    private listarLivros(): void {
        console.log("\n📝 《 Lista de Livros 》");
        const Livros = this.Logic_Livros.listarTodos();
        if (Livros.length === 0) {
            console.log("📭 Nenhum livro cadastrado até o momento.");
            return;
        }
        Livros.forEach(Logic_Livro => console.log(Logic_Livro.detalhes()));
    }

    private async atualizarLogic_Livro(): Promise<void> {
        console.log("\n🔄 《 Atualizar Livro 》");
        const Livro_Id = await this.perguntar("Informe o ID do livro para modificar: ");
        const Logic_Livro = this.Logic_Livros.buscarLogic_LivroPorLivro_Id(Livro_Id);

        if (!Logic_Livro) {
            console.warn(`⚠️ Livro com o ID "${Livro_Id}" não foi encontrado.`);
            return;
        }
        
        console.log(`Título atual: ${Logic_Livro.detalhes()}`);
        const novoTitulo = await this.perguntar(`Novo título (deixe vazio para manter o mesmo nome): `);
        const novoAutor = await this.perguntar(`Novo autor (deixe vazio para manter o mesmo autor): `);
        const novoAnoStr = await this.perguntar(`Novo ano de publicação (deixe vazio para manter o mesmo ano): `);

        const novosDados: { titulo?: string; autor?: string; anoPublicacao?: number } = {};

        if (novoTitulo.trim()) novosDados.titulo = novoTitulo;
        if (novoAutor.trim()) novosDados.autor = novoAutor;

        const novoAno = parseInt(novoAnoStr.trim());
        if (!isNaN(novoAno)) novosDados.anoPublicacao = novoAno;

        this.Logic_Livros.atualizarLogic_Livro(Livro_Id, novosDados);
    }

    private async removerLogic_Livro(): Promise<void> {
        console.log("\n🗑️ 《 Adicionar Livro 》");
        const Livro_Id = await this.perguntar("ID do livro para ser apagado: ");
        this.Logic_Livros.removerLogic_Livro(Livro_Id);
    }
    
    //----------------------------- Menu dos Membros --------------------------------//

    private async menuMembros(): Promise<void> {
        console.log("\n👥 《 Menu do Membros 》");
        console.log("1️⃣  Adicionar Novo Membro");
        console.log("2️⃣  Visualizar Membros Cadastrados");
        console.log("3️⃣  Editar Dados do Membro");
        console.log("4️⃣  Excluir Membro");
        console.log("5️⃣  Voltar para o Menu Inicial");

        const opcao = await this.perguntar("Selecione uma Opção:");

        switch (opcao.trim()) {
            case '1':
                await this.adicionarMembro();
                break;
            case '2':
                this.listarMembros();
                break;
            case '3':
                await this.atualizarMembro();
                break;
            case '4':
                await this.removerMembro();
                break;
            case '5':
                return;
            default:
                console.log("❌ Opção inválida, tente novamente.");
                break;
        }
        await this.menuMembros();
    }

    private async adicionarMembro(): Promise<void> {
        console.log("\n➕ 《 Adicionar novo Membro 》");
        const nome = await this.perguntar("Nome completo: ");
        const matricula = await this.perguntar("Matrícula (ID): ");
        const endereco = await this.perguntar("Endereço: ");
        const telefone = await this.perguntar("Telefone: ");

        const novoMembro = new Membro(nome, endereco, telefone, matricula);
        this.Logic_Membros.adicionarMembro(novoMembro);
    }

    private listarMembros(): void {
        console.log("\n📝 《 Lista de Membros 》");
        const membros = this.Logic_Membros.listarTodos();
        if (membros.length === 0) {
            console.log("📭 Nenhum membro registrado ainda.");
            return;
        }
        membros.forEach(membro => console.log(membro.detalhes()));
    }

    private async atualizarMembro(): Promise<void> {
        console.log("\n🔄 《 Atualizar Membro 》");
        const matricula = await this.perguntar("Insira a Matricula do Membro que ira Modificar: ");
        const membro = this.Logic_Membros.buscarMembroPorMatricula(matricula);

        if (!membro) {
            console.warn(`⚠️ Membro com a matrícula ${matricula} não encontrado.`);
            return;
        }
        
        console.log(`Dados atuais: ${membro.detalhes()}`);
        const novoNome = await this.perguntar(`Novo nome (deixe vazio para manter Nome"): `);
        const novoEndereco = await this.perguntar(`Novo endereço (deixe vazio para manter Endereço): `);
        const novoTelefone = await this.perguntar(`Novo telefone (deixe vazio para manter Telefone): `);

        const novosDados: { nome?: string; endereco?: string; telefone?: string } = {};

        if (novoNome.trim()) novosDados.nome = novoNome;
        if (novoEndereco.trim()) novosDados.endereco = novoEndereco;
        if (novoTelefone.trim()) novosDados.telefone = novoTelefone;

        this.Logic_Membros.atualizarMembro(matricula, novosDados);
    }

    private async removerMembro(): Promise<void> {
        console.log("\n🗑️ 《 Excluir Membro 》");
        const matricula = await this.perguntar("Digite a matrícula do membro que deseja Excluir: ");
        this.Logic_Membros.removerMembro(matricula);
    }

    //----------------------------- Menu Empréstimos --------------------------------//

    private async menuEmprestimo(): Promise<void> {
        console.log("\n📅 《 Menu de Emprestimos 》");
        console.log("1️⃣  Realizar Novo Empréstimo");
        console.log("2️⃣  Registrar Devolução");
        console.log("3️⃣  Realizar Empréstimos");
        console.log("4️⃣  Histórico de Empréstimos");
        console.log("5️⃣  Retornar ao Menu Inicial");

        const opcao = await this.perguntar("Escolha a opção desejada:");

        switch (opcao.trim()) {
            case '1':
                await this.realizarEmprestimo();
                break;
            case '2':
                await this.registrarDevolucao();
                break;
            case '3':
                this.listarEmprestimoAtivos();
                break;
            case '4':
                this.listarHistoricoEmprestimo();
                break;
            case '5':
                return;
            default:
                console.log("❌ Opção inválida, tente novamente.");
                break;
        }
        await this.menuEmprestimo();
    }

    private async realizarEmprestimo(): Promise<void> {
        console.log("\n📖 《 Fazer o Empréstimo 》");
        const Livro_Id = await this.perguntar("ID do livro para empréstimo: ");
        const matricula = await this.perguntar("Matrícula do membro: ");

        this.Logic_Emprestimos.realizarEmprestimo(Livro_Id, matricula);
    }

    private async registrarDevolucao(): Promise<void> {
        console.log("\n↩️ 《 Devolver Livros 》");
        const Livro_Id = await this.perguntar("ID do livro a devolver: ");
        const matricula = await this.perguntar("Matrícula do membro que devolveu: ");

        this.Logic_Emprestimos.registrarDevolucao(Livro_Id, matricula);
    }

    private listarEmprestimoAtivos(): void {
        console.log("\n📚《 Emprestimos Ativos 》");
        const ativos = this.Logic_Emprestimos.listarEmprestimoAtivos();
        if (ativos.length === 0) {
            console.log("🎉 Nenhum empréstimo ativo.");
            return;
        }
        ativos.forEach(e => {
            console.log(`[ATIVO] Livro ID: ${e.Livro_Id} | Membro Matrícula: ${e.Membro_Id} | Data do Empréstimo: ${e.DataEmpr.toLocaleDateString()}`);
        });
    }

    private listarHistoricoEmprestimo(): void {
        console.log("\n📜 《 Histórico de Empréstimos 》");
        const historico = this.Logic_Emprestimos.listarHistorico();
        if (historico.length === 0) {
            console.log("📭 Nenhum registro de empréstimo encontrado.");
            return;
        }
        historico.forEach(e => {
            const status = e.isAtivo() ? 'ATIVO' : 'DEVOLVIDO';
            const dataDev = e.DataDevo ? e.DataDevo.toLocaleDateString() : 'N/A';
            console.log(`[${status}] Livro: ${e.Livro_Id} | Membro: ${e.Membro_Id} | Empréstimo: ${e.DataEmpr.toLocaleDateString()} | Devolução: ${dataDev}`);
        });
    }

    private encerrar(): void {
        this.rl.close();
        console.log("\n👋 Sistema encerrado.");
    }
}
