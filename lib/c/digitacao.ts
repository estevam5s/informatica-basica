export const LICOES: { id: string; nome: string; frase: string; textos: string[] }[] = [
  { id: "meio", nome: "Fileira do meio", frase: "Indicadores em F e J. Só estas teclas.", textos: ["asdf jklç asdf jklç fada fala sala jaca", "kaka lala dada fafa salsa falada kajal", "a fada fala a sala salga a salada"] },
  { id: "cima", nome: "Fileira de cima", frase: "Suba o dedo e volte para casa.", textos: ["quero rever a rua que eu perdi ontem", "tire o tapete e troque a porta preta", "o pirata queria outro quarto para a tia"] },
  { id: "baixo", nome: "Fileira de baixo", frase: "A mais difícil. Vá devagar.", textos: ["bem no meio do campo cabe um caminho", "a manga cabe na caixa e a bala no bolso", "zebra bonita comeu a cenoura do vizinho"] },
  { id: "acentos", nome: "Acentos", frase: "Primeiro o acento, depois a letra.", textos: ["O avô comprou pão, maçã e café com açúcar.", "A lição é fácil: três exercícios e você já está pronto.", "Não há ônibus às três; amanhã será às dez."] },
  { id: "numeros", nome: "Números e sinais", frase: "Endereço, telefone e valor em dinheiro.", textos: ["Rua das Flores, 125, casa 3, CEP 88000-000.", "O total foi R$ 1.284,50 em 12 parcelas de R$ 107,04.", "Reunião no dia 14/03, das 9h30 às 11h15, sala 208."] },
  { id: "frases", nome: "Frases do dia a dia", frase: "O que você realmente vai escrever.", textos: ["Bom dia! Segue em anexo o meu currículo para a vaga de atendente.", "Olá, gostaria de remarcar a consulta de quinta para a semana que vem.", "Obrigado pelo retorno. Confirmo a minha presença na entrevista de amanhã.", "Por favor, confira o endereço de entrega antes de fechar o pedido."] },
];
/** Palavras por minuto: cinco caracteres certos contam como uma palavra. */
export const ppm = (certos: number, seg: number) => (seg > 0 ? Math.round(certos / 5 / (seg / 60)) : 0);
