
export class Emprestimo {
    private _Livro_Id: string;
    private _Membro_Id: string;
    private _DataEmpr: Date;
    private _DataDevo?: Date; 

    constructor(
        Livro_Id: string,
        Membro_Id: string,
        DataEmpr: Date = new Date(), 
        DataDevo?: Date
    ) {
        this._Livro_Id = Livro_Id;
        this._Membro_Id = Membro_Id;
        this._DataEmpr = DataEmpr;
        this._DataDevo = DataDevo;
    }

    // --- Getter e Setter---
    
    public get Livro_Id(): string {
        return this._Livro_Id;
    }

    public get Membro_Id(): string {
        return this._Membro_Id;
    }

    public get DataEmpr(): Date {
        return this._DataEmpr;
    }

    public get DataDevo(): Date | undefined {
        return this._DataDevo;
    }
    
    //---------------------------------------------------------------------------------------------------------------------------//
    
    public set DataDevo(data: Date | undefined) {
        this._DataDevo = data;
    }
    
    public isAtivo(): boolean {
        return this._DataDevo === undefined;
    }

    public toJSON(): object {
        return {
            Livro_Id: this._Livro_Id,
            Membro_Id: this._Membro_Id,
            DataEmpr: this._DataEmpr.toISOString(), 
            DataDevo: this._DataDevo ? this._DataDevo.toISOString() : undefined
        };
    }
}