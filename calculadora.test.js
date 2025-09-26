// 1. Importar o código que queremos testar
const calculadora = require('./calculadora');

// describe é usado para agrupar testes relacionados
describe('Testes para a Calculadora', () => {

  // test ou it define um caso de teste específico
  test('deve somar dois números corretamente', () => {
    // Arrange (Organizar): Preparamos os dados do teste.
    const num1 = 5;
    const num2 = 3;
    const resultadoEsperado = 8;

    // Act (Agir): Executamos a função que está sendo testada.
    const resultado = calculadora.somar(num1, num2);

    // Assert (Verificar): Verificamos se o resultado é o esperado.
    // expect() é a função do Jest que usamos para fazer as verificações.
    // .toBe() é um "matcher" que verifica a igualdade exata.
    expect(resultado).toBe(resultadoEsperado);
  });

  test('deve subtrair dois números corretamente', () => {
    // Arrange
    const num1 = 10;
    const num2 = 4;
    const resultadoEsperado = 6;

    // Act
    const resultado = calculadora.subtrair(num1, num2);

    // Assert
    expect(resultado).toBe(resultadoEsperado);
  });

});