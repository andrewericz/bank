
function questionario() {
    alert("Vamos conhecer a base do Javascript!")
    var decisao = confirm("Está pronto para aprender?");
    const pais = `Brasil`;
    var teste = null;
    let teste2

    if (decisao) {
        let nome = prompt(`Qual é o seu nome?`).toUpperCase();

        let idade = Number.parseInt(prompt(`Qual é a sua idade?`));

        let curso = prompt(`Qual é o seu curso?`);

        let salario = prompt(`Qual é o seu salário?`);

        let nota = Number(prompt(`Qual é a maior nota que tirou no curso até agora?`));

        document.writeln(`<h2 class="inicio">Seja bem vindo, ` + nome + `!</h2>`);
        document.write(`<ul class="lista">`);
        document.writeln(`<li class="item">Você tem ` + idade + ` anos.</li>`);
        document.writeln(`<li class="item">Curso escolhido: ${curso.toLowerCase()}</li>`);
        document.writeln(`<li class="item">Você tem ` + nome.length + ` caracteres no seu nome.</li>`);
        document.writeln(`<li class="item">Seu país é ` + pais + `.</li>`);
        document.writeln(`<li class="item">Seu salário é de: ` + Number.parseFloat(salario).toFixed(2) + `.</li>`);
        document.write(`</ul>`);

        console.log(typeof nome);
        console.log(typeof decisao);
        console.log(typeof idade);
        console.log(typeof curso);
        console.log(typeof teste);
        console.log(typeof teste2);
    } else {
        alert("Tudo bem, volte quando estiver pronto!")
        document.writeln(`<h2>Sistema encerrado.. recarregue a página.</h2>`);
        alert(decisao)
        alert(nome)
    }
}
function CalcularBanco() {
    let saldo = Number(prompt("qual é seu saldo?"));
    let deposito = Number(prompt("qual é seu saldo?"));
    let saque = Number(prompt("qual o valor do saque?"));
    let taxa = Number(prompt("qual a taxa de juros?"))
    let anos = Number(prompt("digite os anos do investimento"));

    //saldo total da conta
    saldo = saldo + deposito

    //saque
    saldo = saldo + saque

    //redimento
    let rendimento = saldo * (taxa / 100)

    //meta de saldo 
    let metadesaldo =  saldo / 2

    //resto da divisão
    let saldo_par = saldo % 2 == 0

    //juros compostos

    let juroscompostos =
        saldo * (1 + taxa / 100) ** anos

    /*saldo += 50
    saldo -= 20
    saldo *= 2
    saldo /= 2
    saldo **= 2*/


    document.getElementById("resultado").innerHTML = `

<strong>saldo:</strong>
R$ ${rendimento.toFixed(2)} <br>

<strong>metade do saldo:</strong>
R$ ${metadesaldo.toFixed(2)} <br>

<strong>saldo é:</strong>
${saldo_par ? `número par` : `número ímpar`} <br>

    <strong>juros compostos:</strong>
    R$ ${juroscompostos.toFixed(2)} <br>

        `
}