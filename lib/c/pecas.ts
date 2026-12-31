export type Peca = { id: string; nome: string; faz: string; parece: string; sinal: string; compra: string };
export const PECAS: Peca[] = [
  { id: "cpu", nome: "Processador", faz: "Faz as contas de todos os programas.", parece: "O cozinheiro: tudo passa por ele.", sinal: "Ventoinha acelerada e uso perto de 100% o tempo todo.", compra: "Olhe a geração, não só o nome. Um modelo simples e recente passa um famoso e velho." },
  { id: "ram", nome: "Memória RAM", faz: "Guarda o que está aberto agora. Esvazia ao desligar.", parece: "A bancada: quanto maior, mais coisas abertas.", sinal: "Trava ao abrir muitas abas.", compra: "8 GB para o básico, 16 GB para ter folga. Em muitos notebooks dá para acrescentar." },
  { id: "disco", nome: "SSD ou HD", faz: "Guarda os arquivos e os programas, mesmo sem energia.", parece: "A despensa.", sinal: "Demora para ligar e para abrir programas. HD com estalos está no fim.", compra: "Prefira SSD. Com 256 GB já dá para começar." },
  { id: "placa", nome: "Placa-mãe", faz: "Liga todas as peças e passa os dados de uma para a outra.", parece: "As ruas da cidade.", sinal: "Várias portas param de funcionar juntas.", compra: "Em notebook ela vem pronta. No de mesa, precisa combinar com o processador." },
  { id: "video", nome: "Placa de vídeo", faz: "Desenha a imagem que vai para a tela.", parece: "O pintor.", sinal: "Riscos na tela ou jogos travados.", compra: "Para estudo e escritório, a que vem no processador basta." },
  { id: "fonte", nome: "Fonte", faz: "Transforma a energia da tomada na que as peças usam.", parece: "A bomba d'água.", sinal: "Desliga sozinho ou não liga.", compra: "Não economize aqui: fonte ruim pode queimar o resto." },
  { id: "cooler", nome: "Ventoinha", faz: "Tira o calor do processador.", parece: "O leque.", sinal: "Barulho alto e máquina quente. Poeira é a causa mais comum.", compra: "Limpe com ar, desligado da tomada, uma ou duas vezes por ano." },
  { id: "portas", nome: "Portas", faz: "Ligam o que fica fora: teclado, tela, pendrive, rede.", parece: "As portas da casa.", sinal: "O aparelho só funciona se segurar o cabo.", compra: "Confira se há USB-A, USB-C e HDMI antes de comprar notebook." },
];
