
import { Pessoa } from './Pessoa';


export class Membro extends Pessoa {
    private _matricula: string; 

    constructor(nome: string, endereco: string, telefone: string, matricula: string) {
        
        super(nome, endereco, telefone); 
        this._matricula = matricula;
    }

    // --- Getter---

    public get matricula(): string {
        return this._matricula;
    }

    //---------------------------------------------------------------------------------------------------------------------------//

    public detalhes(): string {
        return `${super.detalhes()} | Matrícula: ${this._matricula}`;
    }
    
    public toJSON(): object {
        return {
            ...super.toJSON(), 
            matricula: this._matricula
        };
    }
}