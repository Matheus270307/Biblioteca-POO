import { Logic_Livros } from './Logica/Logic_Livro';
import { Logic_Membros} from './Logica/Logic_Membros';
import { Logic_Empre } from './Logica/Logic_Empre';
import { CLI } from './Console/CLI';

const Logic_Livro = new Logic_Livros();
const Logic_Membro= new Logic_Membros();

const gerenciadorEmprestimos = new Logic_Empre(Logic_Livro, Logic_Membro);

const cli = new CLI(Logic_Livro, Logic_Membro, gerenciadorEmprestimos);

cli.iniciar();
