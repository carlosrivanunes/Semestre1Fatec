function calcular(operacao) {

    let num1 = Number(document.getElementById("n1").value);
    let num2 = Number(document.getElementById("n2").value);
    let resultado;

    if (operacao === '+') resultado = num1 + num2;
    if (operacao === '-') resultado = num1 - num2;
    if (operacao === '*') resultado = num1 * num2;
    if (operacao === '/') {
        if (num2 === 0) {
            alert("Erro: Divisão por zero!");
            return;
        }
        resultado = num1 / num2;
    }

    alert("O resultado é: " + resultado);
}
function triangulo() {
    let base = Number(document.getElementById("base").value)
    let altura = Number(document.getElementById("altura").value)

    let area = (base * altura) / 2

    alert("A área do triângulo é: " + area);
}
function nacimento() {
    let nacimento = Number(document.getElementById("ano").value)

    let anos = 2026 - nacimento
    let mes = anos * 12
    let dias = mes * 30
    let horas = dias * 24
    let semanas = dias / 7
    let minutos = horas * 60
    let segundos = minutos * 60

    let quantosAnos2050 = 2050 - nacimento

    alert(
        `Cálculo de Vida:
--------------------------
Idade atual: ${anos} anos
Meses vividos: ${meses}
Semanas vividas: ${semanas}
Dias vividos: ${dias}
Horas vividas: ${horas}
Minutos vividos: ${minutos}
Segundos vividos: ${segundos}
--------------------------
Em 2050 você terá: ${quantosAnos2050} anos!`
    );

}
function(){
    let salario = Number(document.getElementById("salario").value)
    let horas = Number(document.getElementById("horas").value)
    let total
    if(horas < 40){
        total = horas * salario
    }else{
        total = (40 * salario) + ((horas - 40) * (salario * 3))
    }
}