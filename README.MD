# Desafio DIO: Escrevendo as Classes de um Jogo

Este repositório contém a minha solução para o desafio "Escrevendo as Classes de um Jogo", proposto na Formação JavaScript Developer da [DIO](https://www.dio.me/).

## Objetivo do Desafio
Criar uma classe genérica que represente um herói de uma aventura, contendo as propriedades `nome`, `idade` e `tipo` (guerreiro, mago, monge, ninja). A classe deve possuir um método `atacar()` que exibe uma mensagem dinâmica baseada no tipo do herói.

## Minha Solução e Arquitetura

Para resolver este desafio, optei por focar em **Clean Code** e boas práticas de desenvolvimento, fugindo das estruturas condicionais tradicionais (`if/else` ou `switch`).

### Destaques do Código:
* **Object Mapping:** O método `atacar()` utiliza um objeto literal para mapear as armas aos tipos de heróis, isso elimina a complexidade ciclomática e torna um codigo de perfomance.
* **Factory Pattern:** Implementação do Arrow Function (`invocarAtaque`) para instanciar os heróis e disparar o ataque de forma limpa.
* **Processamento em Lote:** Uso de um Array de Objetos em conjunto com o método `.forEach()` para criar e processar múltiplos heróis com o mínimo de linhas de código possível.
* **Template Literals:** Uso moderno de strings literais para formatar a saída de dados no console.

## 💻 Tecnologias Utilizadas
* JavaScript (ES6+)
* Node.js