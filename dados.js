// dados.js
const exercicios = {
  ternario: [
    {
      id: 1,
      titulo: "Maioridade",
      enunciado: "Verifique se o usuário do sistema é maior de idade ou não.",
      arquivo: "ternario/atvs1.js" //<- CAMINHO PARA O ARQUIVO DE RESPOSTA.
    },
    {
      id: 2,
      titulo: "Ímpar ou Par",
      enunciado: "Peça ao usuário um número e verifique se ele é ímpar ou par.",
      arquivo: "ternario/atvs2.js"
    },
    {
      id: 3,
      titulo: "Aprovação de Aluno",
      enunciado:
        "Peça ao usuário a nota de um aluno e se for maior que 7, mostre aprovado, se não mostre recuperação.",
      arquivo: "ternario/atvs3.js"
    },
    {
      id: 4,
      titulo: "Número Positivo",
      enunciado:
        "Peça para um usuário digitar um número e só permita que o número seja positivo.",
      arquivo: "ternario/atvs4.js"
    },
    {
      id: 5,
      titulo: "Caro ou Barato",
      enunciado:
        "Peça para o usuário digitar o preço de um produto e diga se ele é caro se custar mais de 100 reais e barato se custar menos que 100.",
      arquivo: "ternario/atvs5.js"
    },
  ],
  switch: [
    {
      id: 1,
      titulo: "Menu de Usuários",
      enunciado:
        "Solicite: 1 - Cadastrar, 2 - Listar, 3 - Sair. Exiba a ação correspondente ou 'Opção inválida'.",
      arquivo: "switch/atvsw1.js"
    },
    {
      id: 2,
      titulo: "Meses do Ano",
      enunciado:
        "Crie um programa para mostrar o nome do mês de acordo com o número digitado (1 = Janeiro, etc).",
      arquivo: "switch/atvsw2.js"
    },
    {
      id: 3,
      titulo: "Conceito Escolar",
      enunciado:
        "Solicite uma letra (A, B, C, D) e exiba o desempenho correspondente (Excelente, Bom, Regular, Insuficiente).",
      arquivo: "switch/atvsw3.js"
    },
    {
      id: 4,
      titulo: "Atendimento C/ Fluxo",
      enunciado:
        "Menu: 1-Criar conta (pede dados), 2-Login (pede credenciais), 3-Recuperar senha (pede email/sms).",
      arquivo: "switch/atvsw4.js"
    },
    {
      id: 5,
      titulo: "Caixa Eletrônico",
      enunciado:
        "Inicie com R$ 1000. Menu: 1-Consultar, 2-Sacar (validando saldo), 3-Depositar. Controle via switch.",
      arquivo: "switch/atvsw5.js"
    },
  ],
  repeticao_for: [
    {
      id: 1,
      titulo: "Lista de Desejos",
      enunciado:
        "Peça 3 coisas ao usuário e mostre cada um dos pedidos na tela usando for.",
        arquivo: "for.js/atvf1.js"
    },
    {
      id: 2,
      titulo: "Parcelamento",
      enunciado:
        "Receba valor da compra e número de parcelas. Mostre o valor de cada parcela.",
        arquivo: "for.js/atvf2.js"
    },
    {
      id: 3,
      titulo: "Caixa de Loja",
      enunciado:
        "Solicite a quantidade de produtos. Usando for, peça o preço de cada um, some e exiba o total.",
       arquivo: "for.js/atvf3.js"
    },
    {
      id: 4,
      titulo: "Notas da Turma",
      enunciado:
        "Peça a nota de 10 alunos. >= 7 aprovado, senão recuperação. No final, mostre o total de cada status.",
        arquivo: "for.js/atvf4.js"
    },
  ],
  repeticao_while: [
    {
      id: 1,
      titulo: "Login até Acertar",
      enunciado:
        "Defina senha '1234'. Use while para pedir até acertar. Ao acertar: 'Acesso liberado'.",
        arquivo: "while/atvw1.js"
    },
    {
      id: 2,
      titulo: "Caixa Eletrônico (Loop)",
      enunciado:
        "Menu de banco (Consultar, Sacar, Depositar, Sair). Repita até escolher a opção 4 (Sair).",
        arquivo: "while/atvw2.js"
    },
    {
      id: 3,
      titulo: "Múltiplas Compras",
      enunciado:
        "Enquanto o usuário digitar 's', peça o valor da compra e some. Ao parar, exiba o total.",
        arquivo: "while/atvw3.js"
    },
    {
      id: 4,
      titulo: "Validação de Entrada",
      enunciado:
        "Solicite um número entre 1 e 10. Repita a pergunta até o valor ser válido.",
        arquivo: "while/atvw4.js"
    },
  ],
  repeticao_dowhile: [
    {
      id: 1,
      titulo: "Confirmação",
      enunciado:
        "Pergunte 'Deseja continuar? (s/n)'. Repita até digitar 's' ou 'n'.",
        arquivo: "dowhile/atvwd2.js"
    },
    {
      id: 2,
      titulo: "Menu Operações",
      enunciado:
        "Menu: 1-Somar, 2-Subtrair, 3-Sair. Use switch para operação e do/while para repetir até sair.",
        arquivo: "dowhile/atvdw2.js"
    },
  ],
  objetos: [
    {
      id: 1,
      titulo: "Cadastro de Produto",
      enunciado:
        "Peça nome, preço, qtd. Crie objeto produto. Exiba nome e valor total em estoque.",
      arquivo: "objetos/atvoa1.js"
    },
    {
      id: 2,
      titulo: "Cadastro de Aluno",
      enunciado:
        "Peça nome, nota 1 e 2. Crie objeto. Calcule média e exiba status (Aprovado, Rec, Reprovado).",
      arquivo: "objetos/atvoa2.js"
    },
    {
      id: 3,
      titulo: "Controle de Funcionário",
      enunciado:
        "Crie objeto funcionário. > 3 faltas: sem bônus. Senão: 10% de bônus.",
      arquivo: "objetos/atvoa3.js"
    },
    {
      id: 4,
      titulo: "Pedido Lanchonete",
      enunciado:
        "Objeto pedido. Calcule total. Se > 30 reais, dê 5% de desconto. Mostre resumo.",
      arquivo: "objetos/atvoa4.js"
    },
    {
      id: 5,
      titulo: "Cadastro de Carro",
      enunciado:
        "Objeto carro. < 10 anos = Seminovo, senão = Usado. Exiba todos os dados.",
      arquivo: "objetos/atvoa5.js"
    },
    {
      id: 6,
      titulo: "Lista de Produtos (Array)",
      enunciado:
        "Array com 4 objetos produto. Use for para mostrar apenas produtos com estoque > 0.",
      arquivo: "objetos/atvoa6.js"
    },
    {
      id: 7,
      titulo: "Sistema de Estoque",
      enunciado:
        "Percorra array de produtos. Exiba nomes com estoque < 5 e o valor total em estoque de cada item.",
      arquivo: "objetos/atvoa7.js"
    },
    {
      id: 8,
      titulo: "Catálogo de Alunos",
      enunciado:
        "Array de objetos alunos. Percorra, mostre aprovados e reprovados, e conte os totais.",
      arquivo: "objetos/atvoa8.js"
    },
    {
      id: 9,
      titulo: "Controle de Vendas",
      enunciado:
        "Array de vendas. Calcule total de cada venda e o geral. Se venda > 100, exiba 'Venda alta'.",
      arquivo: "objetos/atvoa9.js"
    },
    {
      id: 10,
      titulo: "Login Simples",
      enunciado:
        "Objeto usuário. Peça credenciais. Se bater e for 'admin' -> Acesso total, senão -> Acesso limitado.",
      arquivo: "objetos/atvoa10.js"
    },
  ],
};
