import { Logic_Livros } from '../src/Logica/Logic_Livro';
import { Livro } from '../src/Geradores_Item/Livro';

describe('Logic_Livros (integração)', () => {
  let gerenciador: Logic_Livros;
  const TEST_ID = 'TEST-Livro_Id-001';
  const TEST_ID_2 = 'TEST-Livro_Id-002';

  beforeEach(() => {
    gerenciador = new Logic_Livros();
  });

  afterEach(() => {
    const l1 = gerenciador.buscarLogic_LivroPorLivro_Id(TEST_ID);
    if (l1) {
      l1.disponivel = true;
      gerenciador.salvar_Livros();
      gerenciador.removerLogic_Livro(TEST_ID);
    }
    const l2 = gerenciador.buscarLogic_LivroPorLivro_Id(TEST_ID_2);
    if (l2) {
      l2.disponivel = true;
      gerenciador.salvar_Livros();
      gerenciador.removerLogic_Livro(TEST_ID_2);
    }
  });

  test('Adicionar um livro', () => {
    const livro = new Livro('Título Teste', 'Autor Teste', TEST_ID, 2025);
    const resultado = gerenciador.adicionarLogic_Livro(livro);

    expect(resultado).toBe(true);
    const encontrado = gerenciador.listarTodos().some(l => l.Livro_Id === TEST_ID);
    expect(encontrado).toBe(true);
  });

  test('Não deve adicionar um livro com ID Igual', () => {
    const livro = new Livro('Título Teste', 'Autor Teste', TEST_ID, 2025);
    gerenciador.adicionarLogic_Livro(livro);

    const resultado = gerenciador.adicionarLogic_Livro(livro);
    expect(resultado).toBe(false);
  });

  test('Deve remover um livro', () => {
    const livro = new Livro('Remover Título', 'Autor Remover', TEST_ID_2, 2024);
    gerenciador.adicionarLogic_Livro(livro);

    const resultado = gerenciador.removerLogic_Livro(TEST_ID_2);

    expect(resultado).toBe(true);
    const encontrado = gerenciador.listarTodos().some(l => l.Livro_Id === TEST_ID_2);
    expect(encontrado).toBe(false);
  });

  test('Não deve remover o livro emprestado', () => {
    const livro = new Livro('Emprestado Título', 'Autor', TEST_ID_2, 2023);
    gerenciador.adicionarLogic_Livro(livro);

    const adicion = gerenciador.buscarLogic_LivroPorLivro_Id(TEST_ID_2);
    expect(adicion).toBeDefined();
    if (adicion) {
      adicion.disponivel = false;
      gerenciador.salvar_Livros();
    }

    const resultado = gerenciador.removerLogic_Livro(TEST_ID_2);
    expect(resultado).toBe(false);

    if (adicion) {
      adicion.disponivel = true;
      gerenciador.salvar_Livros();
    }
  });

  test('Deve atualizar dados do livro', () => {
    const livro = new Livro('Para Atualizar', 'Autor Antigo', TEST_ID, 2000);
    gerenciador.adicionarLogic_Livro(livro);

    const updated = gerenciador.atualizarLogic_Livro(TEST_ID, { titulo: 'Título Novo', autor: 'Autor Novo', anoPublicacao: 2022 });
    expect(updated).toBe(true);

    const encontrado = gerenciador.buscarLogic_LivroPorLivro_Id(TEST_ID);
    expect(encontrado).toBeDefined();
    if (encontrado) {
      expect(encontrado.titulo).toBe('Título Novo');
      expect(encontrado.autor).toBe('Autor Novo');
      expect(encontrado.anoPublicacao).toBe(2022);
    }
  });

  test('Não deve atualizar um livro que mão existe', () => {
    const resultado = gerenciador.atualizarLogic_Livro('NAO-EXISTE', { titulo: 'X' });
    expect(resultado).toBe(false);
  });
});
