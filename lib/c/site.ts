export const SITE = { nome: "Informática Básica", url: "https://informatica.ltdestacio.com.br", ltd: "https://ltdestacio.com.br", repo: "https://github.com/estevam5s/informatica-basica" };
/** nome, endereço, frase */
export const MENU: [string, string, string][] = [
  ["Início", "/", "O projeto em uma página"], ["Aulas", "/aulas", "Dezoito aulas curtas, do mouse à planilha"], ["Atividades", "/atividades", "Dez tarefas para fazer de verdade"], ["Atalhos", "/atalhos", "As teclas certas no programa em português"], ["Ferramentas", "/ferramentas", "Tudo o que há no painel"], ["Segurança", "/seguranca", "Senha, golpe e o que fazer depois"], ["Glossário", "/glossario", "As palavras explicadas em uma frase"],
  ["Materiais", "/materiais", "Duas apostilas em PDF"], ["Perguntas", "/perguntas", "Dúvidas comuns"], ["O projeto", "/projeto", "Quem fez e de onde vêm as fotos"], ["Contato", "/contato", "Fale com a gente"],
];
export const PERGUNTAS: { grupo: string; itens: [string, string][] }[] = [
  { grupo: "Começando", itens: [
    ["Nunca usei computador. Por onde começo?", "Pela aula Teclado e mouse, junto com o treino de mouse do painel. Dez minutos por dia, durante uma semana, já tiram o medo."],
    ["Posso estragar o computador mexendo?", "Abrindo menus e programas, não. Os cuidados são três: não apagar o que você não conhece, não instalar programa de link recebido e não passar senha."],
    ["Preciso comprar o Word e o Excel?", "Não. O LibreOffice é gratuito e faz quase tudo. O Google Documentos e as versões do Word e do Excel pelo navegador também não cobram, só pedem uma conta."],
    ["Dá para aprender só pelo celular?", "Dá para ler as aulas, responder os exercícios e treinar golpes. Digitação, mouse e atalhos pedem um computador. Bibliotecas e telecentros costumam ter."],
    ["Por que o atalho do Word não funciona como no vídeo?", "Provavelmente o vídeo é do Word em inglês. No Word em português, negrito é Ctrl + N e salvar é Ctrl + B. Em inglês são Ctrl + B e Ctrl + S."] ] },
  { grupo: "Problemas de todo dia", itens: [
    ["O computador está lento. O que faço?", "Reinicie, feche o que não usa e veja o Gerenciador de Tarefas com Ctrl + Shift + Esc. Se o disco for um HD, trocar por SSD é a melhora mais visível."],
    ["Apaguei um arquivo sem querer.", "Olhe a Lixeira e use Restaurar. Se era da nuvem, ela tem uma lixeira própria no site. Em pendrive, pare de usar e procure um programa de recuperação."],
    ["A internet caiu só no meu computador.", "Veja se o Wi-Fi está ligado e se o celular navega na mesma rede. Se navegar, desligue e ligue o Wi-Fi do computador. Se não, reinicie o roteador."],
    ["Meu Windows 10 ainda é seguro?", "O suporte comum terminou em 14 de outubro de 2025. O computador continua ligando, mas sem as correções normais. Passe para o Windows 11, entre no programa de atualizações estendidas ou experimente um Linux."] ] },
  { grupo: "O site", itens: [
    ["Preciso criar conta?", "Não. Abra o painel e use. O que você faz fica guardado no navegador do aparelho."],
    ["Quanto custa?", "Nada. É um projeto acadêmico do LTD Estácio."],
    ["Ganho certificado?", "Não emitimos. O painel gera um relatório com aulas, questões e simulados, que você pode imprimir ou mostrar ao professor."],
    ["Meu progresso passa para outro aparelho?", "Sozinho, não, porque nada vai para servidor. Em Ajustes dá para baixar uma cópia e abrir no outro."],
    ["Posso usar com a minha turma?", "Pode. As aulas funcionam no projetor e as atividades têm uma lista para conferir no fim. Só peça para citar a fonte."] ] },
];
export const COMO: { t: string; p: string }[] = [
  { t: "Leia uma aula curta", p: "De dez a dezesseis minutos, em português simples, com as palavras novas explicadas." }, { t: "Faça no computador", p: "Toda aula termina em uma tarefa e em uma tela do painel para treinar." }, { t: "Confira o que ficou", p: "Exercícios com explicação, cartões e um simulado com relógio." },
];
/** Erros comuns: ocupam o lugar dos depoimentos do modelo. */
export const ERROS: { t: string; p: string; onde: [string, string] }[] = [
  { t: "Alinhar o texto com a barra de espaço", p: "Na tela parece certo e na impressora sai torto. Use a tecla Tab ou os botões de alinhamento.", onde: ["/aulas/word", "Aula de Word"] },
  { t: "Escrever 50 reais dentro da célula", p: "A planilha trata como texto e a soma ignora. Digite 50 e aplique o formato de moeda.", onde: ["/aulas/excel", "Aula de Excel"] },
  { t: "Passar o código que chegou por SMS", p: "O código é a chave da sua conta. Quem pede está tentando entrar no seu lugar.", onde: ["/seguranca", "Página de segurança"] },
  { t: "Achar que pasta sincronizada é backup", p: "Apagou de um lado, some do outro. Backup é uma cópia parada, separada.", onde: ["/aulas/nuvem-e-backup", "Aula de nuvem"] },
];
export const APOSTILAS: { arq: string; t: string; p: string; pags: number; kb: number; aula: string }[] = [
  { arq: "aula01_introducao_informatica.pdf", t: "Introdução à informática", p: "As partes do computador, como ligar, como desligar e os primeiros exercícios.", pags: 5, kb: 48, aula: "introducao" }, { arq: "aula02_windows_basico.pdf", t: "Windows básico", p: "Área de trabalho, janelas, arquivos e pastas.", pags: 5, kb: 50, aula: "sistemas-operacionais" },
];
export const SOCORRO: { t: string; p: string[] }[] = [
  { t: "Fiz um Pix para um golpista", p: ["Ligue agora para o banco pelo número do cartão e peça o MED, o Mecanismo Especial de Devolução.", "O prazo para pedir é de até 80 dias, mas a chance cai a cada hora.", "Guarde o comprovante, a conversa e o número. Registre boletim de ocorrência."] },
  { t: "Roubaram ou perdi o celular", p: ["Avise o banco e bloqueie a linha na operadora.", "Se tinha cadastro no Celular Seguro, faça o alerta por outro aparelho.", "Troque a senha do e-mail primeiro. Depois, das redes sociais."] },
  { t: "Entraram no meu WhatsApp", p: ["Instale de novo, registre o seu número e digite o código que chegar. Isso derruba o invasor.", "Avise os contatos para não mandarem dinheiro.", "Ligue a confirmação em duas etapas."] },
  { t: "Digitei minha senha em um site falso", p: ["Troque a senha no site verdadeiro, já.", "Troque também onde você usava a mesma.", "Saia de todos os aparelhos nas configurações da conta e ligue as duas etapas."] },
  { t: "O computador pede resgate", p: ["Desligue da internet e não pague: nada garante a devolução.", "Procure ajuda técnica antes de mexer nos arquivos.", "Restaure a sua cópia de segurança em uma máquina limpa."] },
];
export const CUIDADOS: { t: string; p: string }[] = [
  { t: "Duas etapas no e-mail", p: "É por ele que se troca a senha de todo o resto. Comece por aqui." }, { t: "Uma senha para cada lugar", p: "Um gerenciador guarda todas. Você decora só uma, feita de palavras sorteadas." }, { t: "Atualizações em dia", p: "Elas fecham as falhas que os criminosos já conhecem." },
  { t: "Cópia do que não tem segunda via", p: "Três cópias, em dois lugares diferentes, uma delas fora de casa." }, { t: "Aplicativo só da loja oficial", p: "Link de mensagem e anúncio são os caminhos preferidos de programa espião." }, { t: "Desligar também é resposta", p: "Ligação com pressa merece ser cortada. Ligue você, para o número do cartão." },
];
export const FONTES: [string, string, string][] = [
  ["Atalhos do Word", "Microsoft, Atalhos de teclado no Word, versão em português", "https://support.microsoft.com/pt-br/accessibility/word/keyboard-shortcuts-in-word"], ["Fim do suporte do Windows 10", "Microsoft", "https://support.microsoft.com/pt-br/windows"], ["MED e prazo de 80 dias", "Agência Brasil", "https://agenciabrasil.ebc.com.br/economia/noticia/2026-09/nova-regra-do-pix-amplia-prazo-para-contestar-golpe"], ["Conta gov.br", "Governo Federal", "https://www.gov.br/governodigital/pt-br/identidade/conta-gov-br"], ["Celular Seguro", "Ministério da Justiça e Segurança Pública", "https://www.gov.br/mj/pt-br"], ["Alertas de investimento", "Comissão de Valores Mobiliários", "https://www.gov.br/cvm/pt-br"],
];
