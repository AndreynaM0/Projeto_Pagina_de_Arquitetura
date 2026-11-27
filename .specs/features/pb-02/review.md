# Review — PB-02

**Veredito:** implementação coerente com o pedido e o plano na inspeção estática; validação funcional em navegador e testes locais dos critérios ainda não comprovados.

## Achados

1. **Verificação em navegador pendente.** Não foi possível usar um navegador nesta revisão; portanto, a apresentação nas larguras de 320, 768 e 1440 pixels, o foco de teclado, a renderização dos cartões e a ativação efetiva dos links não foram verificados. O plano exige essas propriedades nos critérios 4–8.
2. **Testes locais dos critérios não encontrados.** No momento da revisão, não havia arquivos de teste ou configuração de execução de testes no projeto, embora a seção Shape do plano preveja que renderização e seleção de campos sejam verificáveis por testes locais. `node --check` confirma apenas a sintaxe, não os resultados exibidos.

## Evidência

- `index.html` apresenta Andresa Keily, chama para orçamento personalizado e inclui os endereços de Instagram e Linktree informados; não exibe preços ou contratação concluída.
- `js/products.js` mantém os dados dos dois projetos separados de `js/main.js`; a implementação cria título, descrição e imagem com texto alternativo para cada cartão.
- Os hashes SHA-256 dos arquivos de projeto em `assets/images/` correspondem aos de `references/1A.jpg` e `references/2A.jpg` fornecidos.
- `node --check js/products.js` e `node --check js/main.js` passaram. A análise das cores usadas nos títulos em destaque resulta em contraste superior a 3:1 para texto grande; isso não substitui uma auditoria visual completa.
- A pasta não é um repositório Git; não há commit ou HEAD para revisão.
