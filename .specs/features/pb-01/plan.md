# PB-01 — Apresentar a loja

**Approved**: 2026-11-26 - user: "pode implementar"
**Settled mid-build:** nenhum
**Review:** revisão independente concluída; sem HEAD porque não há repositório Git. Ver `review.md`.
**Fix pass:** concluída - nenhuma alteração necessária com base na inspeção estática; verificação visual em navegador permanece pendente.

## Problem

A loja ainda não tem uma página que apresente sua identidade e proposta; visitantes não conseguem conhecê-la pela interface. O PRD descreve essa necessidade, mas não traz métricas sobre seu impacto. Ao concluir este item, o visitante poderá identificar uma apresentação provisória da loja e compreender que o próximo passo ainda será definido.

## Shape

Não há interface existente a reutilizar; a página inicial será a base para os demais itens da landing page. O conteúdo e o comportamento observáveis serão verificáveis no HTML renderizado no navegador; não há regras de negócio ou dados persistentes neste item.

1. O visitante abre `index.html` (new), que apresenta a seção principal e referencia seus recursos.
2. `css/styles.css` (new) apresenta o conteúdo de forma responsiva; uma imagem genérica local (new) acompanha a seção.
3. O navegador apresenta identidade, título, texto, imagem e chamada provisórios, sem operação real.

```mermaid
flowchart LR
    A[1. index.html - new] --> B[2. css/styles.css - new]
    B --> C[3. Navegador - exists]
```

**Changes underneath:** não há interface, dados armazenados ou leitores existentes no projeto a migrar.

Data: none - a seção apresenta conteúdo estático e não persiste dados.

## Surface

None - nenhuma API ou contrato externo é adicionado.

## Landing

None - HTML, estilos e imagem locais são reversíveis; não há dependência externa, esquema persistente ou contrato consumido.

## Criteria

### S1: Apresentação provisória da loja (P1)

O visitante abre a página e encontra a identidade, a proposta e uma chamada visualmente identificada como pendente.

**Acceptance Criteria**

1. WHEN o visitante abrir a página inicial THEN a seção principal SHALL apresentar nome genérico da loja, título e texto que expressem uma proposta genérica, identificados como conteúdo provisório.
2. WHEN a seção principal for apresentada THEN ela SHALL exibir uma imagem genérica local; se a imagem transmitir informação, ela terá texto alternativo descritivo; se for decorativa, terá texto alternativo vazio.
3. WHILE o destino não estiver definido, a seção principal SHALL apresentar uma chamada para ação não interativa identificada como pendente, sem link, botão ou aparência de operação concluída.
4. WHEN a página for exibida em larguras de 320, 768 e 1440 pixels THEN o conteúdo da seção principal SHALL permanecer legível, sem sobreposição e sem rolagem horizontal indevida.
5. WHEN a página for apresentada THEN ela SHALL usar HTML semântico, contraste adequado e imagens dimensionadas para a interface, sem dependências externas desnecessárias.
6. WHEN o código for inspecionado THEN a estrutura e os estilos SHALL estar separados, para permitir evolução posterior da página sem antecipar integração de dados.

## Out of scope

| Excluded | Why |
| --- | --- |
| Vitrine, navegação entre seções, informações institucionais, contato e rodapé | Cobertos por PB-02 a PB-06. |
| Destino real de chamada, compra, backend, painel e dados reais | Não definidos ou fora da primeira entrega no PRD. |
| Publicação e integração externa | Fora da primeira entrega. |

## Assumptions

| Assumption | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Identidade e texto | Nome e proposta genéricos, identificados como provisórios | Usuária respondeu “1- sim” à opção recomendada. | y |
| Chamada sem destino | Chamada não interativa, com indicação de destino pendente | Usuária respondeu “2- sim” à opção recomendada. | y |
| Imagem | Imagem genérica local e provisória | Usuária respondeu “3- pode ser genérica”; a forma visual específica fica aberta. | y |
| Larguras de verificação | 320, 768 e 1440 pixels | Amostras de celular, tablet e computador coerentes com o PRD; não limitam a responsividade a esses valores. | n |

**Open questions:** none - identidade, imagem e destino definitivos continuam em aberto no PRD, mas não bloqueiam a versão provisória.

## Sources

- `PRODUCT_BACKLOG.md`, PB-01 e critérios comuns — requisitos do item.
- `PRD.md`, §§ 4–6, 9 e 11 — escopo, qualidade e decisões pendentes.
- `.specs/features/pb-01/request.md` — pedido da usuária.
