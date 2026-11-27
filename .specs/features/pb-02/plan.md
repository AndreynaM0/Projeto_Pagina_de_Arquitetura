# PB-02 — Projetos de arquitetura de Andresa Keily

**Approved**: 2026-11-26 - user: "sim"
**Settled mid-build:** nenhum
**Review:** revisão independente concluída; não há HEAD porque o diretório não é um repositório Git. Ver `review.md`.
**Fix pass:** adicionados testes locais para renderização dos projetos e canais de contato; verificação visual em navegador permanece pendente.

## Problem

A página existente apresenta uma loja genérica e não permite ao visitante conhecer o trabalho de arquitetura de Andresa Keily nem encontrar um canal para solicitar um projeto. O PRD identifica a necessidade de apresentar a oferta, mas não fornece métricas de impacto. Ao concluir este item, o visitante poderá conhecer projetos apresentados pela profissional e encontrar os canais informados para solicitar um orçamento individual.

## Shape

A página e os estilos existentes serão reutilizados e adaptados à identidade de Andresa Keily. Os dados dos projetos ficarão separados da apresentação; a renderização e a seleção de campos serão verificáveis no navegador e por testes locais.

1. `index.html` (exists) apresenta a identidade da arquiteta e disponibiliza a seção de projetos e os links de contato.
2. `js/products.js` (new) fornece os dados locais dos projetos reais autorizados para exibição, com imagens, títulos descritivos e descrições sem fatos não fornecidos.
3. `js/main.js` (new) lê esses dados e apresenta os projetos na página; `css/styles.css` (exists) adapta a apresentação aos tamanhos de tela.

```mermaid
flowchart LR
    A[1. index.html - exists] --> B[2. js/products.js - new]
    B --> C[3. js/main.js - new]
    C --> D[3. css/styles.css - exists]
```

**Changes underneath:** a apresentação genérica de loja no `index.html` passa a apresentar Andresa Keily e arquitetura; os estilos existentes são ampliados. Não há catálogo persistente ou leitores existentes a migrar.

Data: none - os dados locais são exemplos editáveis em arquivo, sem armazenamento persistente de usuários ou banco de dados.

## Surface

None - não são criadas APIs ou rotas externas; links levam aos canais informados pela usuária.

## Landing

None - a estrutura de dados local, a interface e os recursos são reversíveis; não há banco, integração, nova dependência ou contrato externo criado.

## Criteria

### S1: Conhecer os projetos e solicitar contato (P1)

O visitante identifica a arquiteta, visualiza os projetos enviados e encontra os canais informados para iniciar uma conversa sobre seu projeto.

**Acceptance Criteria**

1. WHEN o visitante abrir a página THEN a apresentação inicial SHALL identificar Andresa Keily como arquiteta e comunicar sua atuação sem inventar credenciais ou promessas.
2. WHEN o visitante alcançar a seção de projetos THEN a página SHALL apresentar as imagens arquitetônicas 1A.jpg e 2A.jpg fornecidas, identificadas como projetos reais, com título e descrição curtos sem inventar localização, cliente, data, autoria de detalhes ou estágio da obra.
3. WHEN o visitante examinar os projetos THEN cada cartão SHALL apresentar imagem, nome descritivo e descrição curta; a página SHALL informar que o orçamento é personalizado e individual, sem exibir preços fixos ou sugerir contratação concluída.
4. WHEN o visitante ativar a chamada para solicitar orçamento THEN o navegador SHALL abrir o endereço Linktree fornecido pela usuária: `https://linktr.ee/arq.andresakeily?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAV1sTdleHRuA2FlbQIxMQBwZG9mAmZkaWQWUTB550RvU9AbKGpNUbRVCy1MED5cZnNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp_OkkXDnp3kvLioUBLnxY5ciUZwA90Y58ex4uqqfV-36_BXjo88rpxCtPOi2_aem_uLasW2ehszht8D4FoscMMQ`.
5. WHEN o visitante ativar o link identificado como Instagram THEN o navegador SHALL abrir `https://www.instagram.com/andresakeily.arq/`, correspondente ao perfil indicado pela usuária.
6. WHEN a página for apresentada nas larguras de 320, 768 e 1440 pixels THEN a apresentação e a grade SHALL permanecer legíveis, sem sobreposição ou rolagem horizontal indevida.
7. WHEN o visitante navegar por teclado THEN os links SHALL ser alcançáveis, ter nome compreensível e mostrar foco visível.
8. WHEN as imagens forem exibidas THEN imagens informativas SHALL ter texto alternativo descritivo; imagens decorativas SHALL ter texto alternativo vazio; as imagens SHALL ser locais e dimensionadas para a interface.
9. WHEN o código for inspecionado THEN os dados dos projetos SHALL estar separados da apresentação e os recursos SHALL funcionar sem integração de catálogo externo.
10. WHEN o visitante consultar a página THEN a estrutura SHALL ser semântica e o texto SHALL ter contraste adequado; nenhuma ação SHALL aparentar concluir a contratação diretamente.

## Out of scope

| Excluded | Why |
| --- | --- |
| Compra, pagamento, contratação concluída ou formulário próprio | O pedido prevê encaminhar para contato e orçamento individual. |
| Backend, painel administrativo, catálogo real integrado e publicação | Fora da primeira entrega do PRD. |
| Inventar detalhes ou resultados dos projetos | A usuária forneceu imagens, sem metadados dos projetos. |

## Assumptions

| Assumption | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Identidade e oferta | Site da arquiteta Andresa Keily com projetos reais | Usuária: “arquiteta Andresa Keily” e “projetos reais”. | y |
| Preços e contato | Sem preços fixos; orçamento personalizado e individual; chamada leva ao Linktree e link separado ao Instagram | Usuária: “não possui preços, o orçamento é personalizado e individual” e informou Instagram e Linktree. | y |
| Apresentação existente | Adaptar também a apresentação inicial genérica | Usuária respondeu “sim” à pergunta sobre adaptar a apresentação inicial. | y |
| Imagens | Usar `1A.jpg` e `2A.jpg` como imagens dos projetos; `3A.jpg` e `4A.png` são referências visuais fornecidas | Usuária enviou as imagens e confirmou que são projetos reais; não especificou detalhes de cada projeto. | y |
| Larguras de verificação | 320, 768 e 1440 pixels | Mesmas larguras do plano aprovado do PB-01; verificar também comportamento intermediário. | n |

**Open questions:** none - nomes específicos, localizações e datas dos projetos não foram fornecidos e não serão inventados.

## Sources

- `.specs/features/pb-02/request.md` — solicitação e decisões da usuária.
- `PRODUCT_BACKLOG.md`, PB-02 e critérios comuns — requisitos originais; decisões posteriores da usuária substituem o exemplo de produtos e preços fictícios.
- `PRD.md`, §§ 4–7, 9 e 11 — escopo inicial e qualidade, sujeitos às decisões posteriores da usuária.
- `references/1A.jpg` e `references/2A.jpg` — imagens de projetos fornecidas pela usuária para uso.
- `references/3A.jpg` e `references/4A.png` — referências fornecidas pela usuária; “posso enviar imagens se quiser para usar de referência”. Não são modelos vinculantes de layout.
