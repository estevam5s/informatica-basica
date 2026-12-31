/** Todas as telas do painel. O menu, a busca (⌘K) e a página /ferramentas leem daqui. */
export type Tela = { href: string; nome: string; icone: string; texto: string; palavras?: string };
export type Grupo = { grupo: string; id: string; frase: string; telas: Tela[] };
export const GRUPOS: Grupo[] = [
  { grupo: "Começo", id: "comeco", frase: "Onde você parou e o que vale fazer agora.", telas: [
    { href: "/painel", nome: "Visão geral", icone: "painel", texto: "Seu ritmo, acertos por tema e o próximo passo." },
    { href: "/painel/progresso", nome: "Progresso", icone: "colunas", texto: "Questões por dia, acerto por tema e aulas feitas.", palavras: "desempenho estatistica" },
    { href: "/painel/caderno", nome: "Caderno", icone: "caderno", texto: "Suas anotações e o que você guardou nas telas.", palavras: "notas historico" } ] },
  { grupo: "Treinar", id: "treinar", frase: "Para as mãos pegarem o jeito.", telas: [
    { href: "/painel/digitacao", nome: "Digitação", icone: "teclado", texto: "Seis lições, do meio do teclado às frases do dia a dia.", palavras: "digitar teclado velocidade ppm" },
    { href: "/painel/mouse", nome: "Mouse", icone: "mouse", texto: "Clique, clique duplo, botão direito, arrastar e rolar.", palavras: "clicar arrastar" },
    { href: "/painel/atalhos", nome: "Atalhos", icone: "comando", texto: "A tela pede, você aperta. Com os atalhos em português.", palavras: "ctrl teclas" },
    { href: "/painel/pastas", nome: "Pastas", icone: "pasta", texto: "Um computador de treino com cinco missões e Lixeira.", palavras: "arquivos copiar recortar lixeira" },
    { href: "/painel/pecas", nome: "Peças", icone: "chip", texto: "O gabinete aberto: toque na peça e veja o que ela faz.", palavras: "hardware processador memoria" } ] },
  { grupo: "Programas", id: "programas", frase: "Funcionam aqui mesmo, sem instalar nada.", telas: [
    { href: "/painel/planilha", nome: "Planilha", icone: "tabela", texto: "Vinte funções em português, exemplos e arquivo CSV.", palavras: "excel formula soma procv" },
    { href: "/painel/texto", nome: "Editor de texto", icone: "texto", texto: "Título, negrito, lista e alinhamento, com missões.", palavras: "word documento" },
    { href: "/painel/slides", nome: "Slides", icone: "slides", texto: "Monte, apresente em tela cheia e salve em PDF.", palavras: "powerpoint apresentacao" },
    { href: "/painel/curriculo", nome: "Currículo", icone: "folha", texto: "Preencha e leve em PDF, em uma página.", palavras: "emprego vaga cv" },
    { href: "/painel/orcamento", nome: "Orçamento", icone: "carteira", texto: "O que entra, o que sai e o que sobra.", palavras: "gastos dinheiro contas" } ] },
  { grupo: "Internet", id: "internet", frase: "Para navegar sem cair em armadilha.", telas: [
    { href: "/painel/golpe", nome: "É golpe?", icone: "alerta", texto: "Catorze mensagens de treino. Quais são falsas?", palavras: "phishing fraude pix" },
    { href: "/painel/endereco", nome: "Endereço", icone: "link", texto: "Cole um link e veja quem é o dono dele, sem abrir.", palavras: "url site dominio https" },
    { href: "/painel/senha", nome: "Senha", icone: "chave", texto: "Quanto aguenta uma senha e como criar uma boa.", palavras: "forca gerador" },
    { href: "/painel/medidas", nome: "Medidas", icone: "medidor", texto: "Tamanho de arquivo, tempo de download e binário.", palavras: "gb mb byte bits velocidade" } ] },
  { grupo: "Praticar", id: "praticar", frase: "Questões corrigidas na hora, com explicação.", telas: [
    { href: "/painel/aulas", nome: "Aulas", icone: "livro", texto: "Dezoito aulas curtas com exercício no fim.", palavras: "cursos estudar" },
    { href: "/painel/exercicios", nome: "Exercícios", icone: "lapis", texto: "Onze temas, com explicação da resposta.", palavras: "questoes quiz" },
    { href: "/painel/cartoes", nome: "Cartões", icone: "cartoes", texto: "Atalhos, extensões, funções e termos no intervalo certo.", palavras: "flashcards memorizar" },
    { href: "/painel/simulado", nome: "Simulado", icone: "prova", texto: "Dez questões com relógio.", palavras: "prova concurso teste" } ] },
  { grupo: "Guardar", id: "guardar", frase: "Leve o que fez.", telas: [
    { href: "/painel/relatorio", nome: "Relatório", icone: "relatorio", texto: "Seu estudo em uma página para imprimir ou salvar em PDF.", palavras: "pdf imprimir professor" },
    { href: "/painel/ajustes", nome: "Ajustes", icone: "engrenagem", texto: "Cores, menu, cópia de segurança e apagar tudo.", palavras: "tema backup" } ] },
];
export const TELAS = GRUPOS.flatMap((g) => g.telas);
