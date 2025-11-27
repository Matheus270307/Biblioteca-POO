// src/data/Data.ts

import * as fs from 'fs';
import * as path from 'path';

import { Livro } from './Geradores_Item/Livro';
import { Membro } from './Geradores_Item/Membro';
import { Emprestimo } from './Geradores_Item/Emprestimo';
import { Pessoa } from './Geradores_Item/Pessoa'; 


export class Data {
    private static BASE_DIR = path.join(process.cwd(), 'data'); 

    public static salvar(dados: Array<{ toJSON: () => object }>, nomeArquivo: string): void {
        const caminhoCompleto = path.join(Data.BASE_DIR, nomeArquivo);
        
        const dadosSerializados = dados.map(obj => obj.toJSON());
        
        try {
            if (!fs.existsSync(Data.BASE_DIR)) {
                fs.mkdirSync(Data.BASE_DIR, { recursive: true });
            }
            fs.writeFileSync(caminhoCompleto, JSON.stringify(dadosSerializados, null, 2), 'utf-8');
        } catch (error) {
            console.error(`Erro ao salvar dados em "${nomeArquivo}":`, error);
        }
    }
    
    public static carregar<T>(nomeArquivo: string, ConstrutorClasse: new (...args: any[]) => T): T[] {
        const caminhoCompleto = path.join(Data.BASE_DIR, nomeArquivo);
        
        if (!fs.existsSync(caminhoCompleto)) {
            return []; 
        }

        try {
            const dadosJson = fs.readFileSync(caminhoCompleto, 'utf-8');
            const dadosArray = JSON.parse(dadosJson);

            return dadosArray.map((dados: any) => {
                
                
                if (ConstrutorClasse === Livro) {
                    return new Livro(
                        dados.titulo, 
                        dados.autor, 
                        dados.Livro_Id, 
                        dados.anoPublicacao, 
                        dados.disponivel
                    ) as T;

                } else if (ConstrutorClasse === Membro) {
                    return new Membro(
                        dados.nome,
                        dados.endereco,
                        dados.telefone,
                        dados.matricula
                    ) as T;

                } else if (ConstrutorClasse === Emprestimo) {
                    return new Emprestimo(
                        dados.Livro_Id,
                        dados.Membro_Id,
                        new Date(dados.DataEmpr),
                        dados.DataDevo ? new Date(dados.DataDevo) : undefined
                    ) as T;
                }
                
                return dados as T; 
            });

        } catch (error) {
            console.error(`Erro ao carregar os dados do arquivo "${nomeArquivo}". O arquivo pode estar corrompido ou foi excluido.`, error);
            return [];
        }
    }
}