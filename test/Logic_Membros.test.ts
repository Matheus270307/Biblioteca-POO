// Logic_Membros.test.ts
import { Logic_Membros } from '../src/Logica/Logic_Membros';
import { Membro } from '../src/Geradores_Item/Membro';

describe('GerenciadorMembros', () => {
  let gerenciador: Logic_Membros;

  beforeEach(() => {
    gerenciador = new Logic_Membros();
  });

  test('Deve adicionar um membro com sucesso', () => {
    const membro = new Membro('Nome Teste', 'Endereço Teste', '123456789', 'Nova Matricula');
    const resultado = gerenciador.adicionarMembro(membro);

    expect(resultado).toBe(true);
    expect(gerenciador.listarTodos()).toContain(membro);
  });

  test('Não deve adicionar um membro com matrícula duplicada', () => {
    const membro = new Membro('Nome Teste', 'Endereço Teste', '123456789', 'Nova Matricula');
    gerenciador.adicionarMembro(membro);

    const resultado = gerenciador.adicionarMembro(membro);

    expect(resultado).toBe(false);
  });

  test('Deve remover um membro com sucesso', () => {
    const membro = new Membro('Nome Teste', 'Endereço Teste', '123456789', 'Nova Matricula');
    gerenciador.adicionarMembro(membro);

    const resultado = gerenciador.removerMembro('Nova Matricula');

    expect(resultado).toBe(true);
    expect(gerenciador.listarTodos()).not.toContain(membro);
  });

  test('Não deve remover um membro inexistente', () => {
    const resultado = gerenciador.removerMembro('Matricula Inexistente');

    expect(resultado).toBe(false);
  });

  test('Deve retornar undefined ao buscar matrícula inexistente', () => {
    const encontrado = gerenciador.buscarMembroPorMatricula('Matricula Inexistente');

    expect(encontrado).toBeUndefined();
  });

  test('Deve atualizar dados de um membro com sucesso', () => {
    const membro = new Membro('Nome Antigo', 'Endereço Antigo', '12345678900', 'Matricula Antiga');
    gerenciador.adicionarMembro(membro);

    const resultado = gerenciador.atualizarMembro('Matricula Antiga', {
      nome: 'Nome Novo',
      endereco: 'Endereço Novo',
    });

    const atualizado = gerenciador.buscarMembroPorMatricula('Matricula Antiga');

    expect(resultado).toBe(true);
    expect(atualizado?.nome).toBe('Nome Novo');
    expect(atualizado?.endereco).toBe('Endereço Novo');
  });

  test('Não deve atualizar membro inexistente', () => {
    const resultado = gerenciador.atualizarMembro('Matricula Inexistente', {
      nome: 'Qualquer',
    });

    expect(resultado).toBe(false);
  });

  test('Não deve adicionar membro com matrícula vazia', () => {
    const membro = new Membro('Nome Teste', 'Endereço Teste', '12345678900', '');

    const resultado = gerenciador.adicionarMembro(membro);

    expect(resultado).toBe(false);
  });
});
