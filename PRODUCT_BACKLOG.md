# Product Backlog vigente — Portfólio de Andresa Keily

Atualização de 27/11/2026. Os itens abaixo substituem o backlog histórico de loja virtual. Os IDs PB-26 em diante são novos e não reutilizam os anteriores.

**P1:** experiência pública e conteúdo. **P2:** infraestrutura e acesso da arquiteta. **P3:** gestão e publicação. Dependências representam ordem necessária; o conteúdo adicional depende de envio pela usuária.

### PB-26 — Abrir detalhes de um projeto
- **Objetivo:** levar o visitante de um cartão na página inicial aos detalhes correspondentes.
- **Critérios de aceitação:** cada cartão identifica seu projeto e abre sua página; um identificador inexistente apresenta mensagem e retorno à seleção; links funcionam por teclado.
- **Prioridade:** P1.
- **Dependências:** projetos existentes na vitrine.
- **Fonte:** PRD vigente, experiência pública.

### PB-27 — Exibir descrição e galeria do projeto
- **Objetivo:** permitir que o visitante conheça as imagens e a descrição de cada projeto.
- **Critérios de aceitação:** a página mostra título, descrição e uma ou mais imagens associadas ao projeto; oferece retorno à página inicial; conteúdo ausente é indicado como pendente sem informação inventada; imagens têm texto alternativo e layout responsivo.
- **Prioridade:** P1.
- **Dependências:** PB-26; imagens e textos adicionais dependem de envio e identificação pela usuária.
- **Fonte:** PRD vigente, experiência pública.

### PB-28 — Organizar conteúdos recebidos
- **Objetivo:** completar cada projeto com suas próprias imagens e descrição.
- **Critérios de aceitação:** textos e imagens fornecidos são associados ao projeto correto; títulos e descrições apresentados correspondem ao material recebido; nenhum conteúdo é atribuído a projeto errado.
- **Prioridade:** P1.
- **Dependências:** PB-27 e envio dos conteúdos pela usuária.
- **Fonte:** PRD vigente, experiência pública.

### PB-29 — Definir infraestrutura e primeiro acesso
- **Objetivo:** preparar hospedagem, autenticação e armazenamento persistente da futura área administrativa.
- **Critérios de aceitação:** hospedagem, criação do primeiro acesso, recuperação de conta, armazenamento de imagens, limites e formatos são definidos; requisitos de HTTPS e backup são documentados.
- **Prioridade:** P2.
- **Dependências:** decisões de hospedagem e operação.
- **Fonte:** PRD vigente, área administrativa e decisões pendentes.

### PB-30 — Autenticar a arquiteta
- **Objetivo:** permitir login e logout seguros no painel administrativo.
- **Critérios de aceitação:** credenciais válidas iniciam sessão; credenciais inválidas não permitem acesso; logout encerra a sessão; ações administrativas bloqueiam acesso não autorizado; senhas e sessões seguem as proteções do PRD.
- **Prioridade:** P2.
- **Dependências:** PB-29.
- **Fonte:** PRD vigente, área administrativa.

### PB-31 — Armazenar projetos e imagens
- **Objetivo:** manter dados e imagens dos projetos de forma persistente.
- **Critérios de aceitação:** projetos mantêm título, descrição, capa, múltiplas imagens e estado de publicação; dados e arquivos sobrevivem a reinício; armazenamento permite backup e restauração; entradas e arquivos são validados.
- **Prioridade:** P2.
- **Dependências:** PB-29.
- **Fonte:** PRD vigente, área administrativa.

### PB-32 — Cadastrar projeto pelo painel
- **Objetivo:** permitir que a arquiteta inclua projeto sem editar código.
- **Critérios de aceitação:** após login, a administradora informa título e descrição, seleciona capa e envia múltiplas imagens; o projeto é salvo e pode ser consultado no painel; erros de validação são apresentados.
- **Prioridade:** P3.
- **Dependências:** PB-30 e PB-31.
- **Fonte:** PRD vigente, área administrativa.

### PB-33 — Editar e excluir projetos
- **Objetivo:** permitir manter projetos e suas imagens ao longo do tempo.
- **Critérios de aceitação:** a administradora autenticada consulta e altera texto, capa e imagens; exclusão exige confirmação e cancelamento preserva o projeto; alterações persistem.
- **Prioridade:** P3.
- **Dependências:** PB-32.
- **Fonte:** PRD vigente, área administrativa.

### PB-34 — Publicar e retirar projetos
- **Objetivo:** permitir controlar o que aparece no portfólio público.
- **Critérios de aceitação:** a administradora publica ou retira um projeto; a página inicial e os detalhes refletem o estado; rascunhos e projetos retirados não são acessíveis publicamente nem por identificador.
- **Prioridade:** P3.
- **Dependências:** PB-26, PB-27, PB-31 e PB-32.
- **Fonte:** PRD vigente, área administrativa.

### PB-35 — Integrar portfólio ao armazenamento
- **Objetivo:** fazer a experiência pública refletir o conteúdo administrado.
- **Critérios de aceitação:** a seleção e as páginas individuais apresentam dados publicados e imagens persistidas; são tratados carregamento, ausência de projetos e falha de acesso aos dados; a navegação existente continua funcional.
- **Prioridade:** P3.
- **Dependências:** PB-27 e PB-34.
- **Fonte:** PRD vigente, experiência pública e área administrativa.

### PB-36 — Verificar recuperação e operação
- **Objetivo:** preparar a administração para operação segura.
- **Critérios de aceitação:** HTTPS e proteção de acesso são verificados; backup consistente e restauração de dados e imagens são testados; política de recuperação e primeiro acesso estão definidas.
- **Prioridade:** P3, antes da publicação da administração.
- **Dependências:** PB-29 a PB-35 e ambiente de hospedagem.
- **Fonte:** PRD vigente, área administrativa.

---

# Histórico — Backlog anterior da loja virtual

Os itens abaixo são preservados para rastreabilidade e não representam o backlog vigente. Suas referências a produtos, preços e APIs anteriores foram substituídas pelos itens PB-26 a PB-36 acima.

**Fonte:** [PRD.md](PRD.md). Os itens representam trabalho planejado, não funcionalidades concluídas.

## Prioridade e critérios comuns

- **P1:** primeira entrega, uma landing page responsiva com dados fictícios.
- **P2:** evolução posterior do catálogo, API, autenticação e integração.
- **P3:** painel administrativo e operação futura.

A ordem considera etapas do PRD, valor para o usuário, risco e dependências. Prioridade não é necessariamente ordem de implementação: respeite os pré-requisitos indicados. Os itens posteriores exigem validação das decisões em aberto antes da implementação.

Para cada item visual aplicável, exigir marcação semântica, contraste adequado, imagens relevantes com texto alternativo, controles acessíveis por teclado e foco visível; conteúdo legível em celular, tablet e computador, sem sobreposição ou rolagem horizontal indevida; imagens dimensionadas e carregamento eficiente. Separar estrutura, estilos, comportamento e dados de exemplo de forma coerente e verificar os navegadores disponíveis. Esses critérios comuns complementam os critérios individuais abaixo.

## P1 — Primeira entrega visual

### PB-01 — Apresentar a loja
- **Objetivo:** comunicar a identidade e a proposta da loja na seção principal.
- **Critérios de aceitação:** há identidade, título, texto, imagem e chamada para ação; conteúdo provisório é identificável; chamada sem destino definido não simula operação real; aplicam-se os critérios comuns de interface.
- **Prioridade:** P1.
- **Dependências:** nenhuma para conteúdo provisório; identidade, conteúdo e destino reais dependem de definição ou aprovação.
- **Fonte:** PRD §§ 4–6, 9 e 11.

### PB-02 — Exibir a vitrine de exemplo
- **Objetivo:** permitir que o visitante conheça produtos fictícios.
- **Critérios de aceitação:** uma grade responsiva mostra produtos com imagem, nome, descrição curta e preço de exemplo quando disponível; os exemplos são identificáveis e não sugerem disponibilidade ou preços reais; dados fictícios ficam separados da apresentação; aplicam-se os critérios comuns.
- **Prioridade:** P1.
- **Dependências:** nenhuma para exemplos fictícios; produtos, imagens e preços reais dependem de fornecimento ou aprovação.
- **Fonte:** PRD §§ 4–7, 9 e 11.

### PB-03 — Apresentar informações institucionais
- **Objetivo:** mostrar a marca e seus diferenciais ao visitante.
- **Critérios de aceitação:** existe uma seção sobre a loja identificável, com conteúdo provisório identificado quando aplicável; aplicam-se os critérios comuns.
- **Prioridade:** P1.
- **Dependências:** nenhuma para conteúdo provisório; identidade e conteúdo reais dependem de definição ou aprovação.
- **Fonte:** PRD §§ 4–6, 9 e 11.

### PB-04 — Apresentar contato e próximo passo
- **Objetivo:** indicar como o visitante poderá entrar em contato ou avançar.
- **Critérios de aceitação:** existe uma área de contato ou chamada para ação identificável; informações provisórias são identificadas; uma ação sem destino real não aparenta concluir contato ou compra; aplicam-se os critérios comuns.
- **Prioridade:** P1.
- **Dependências:** nenhuma para apresentação provisória; canal e informações reais dependem de definição ou aprovação.
- **Fonte:** PRD §§ 4–6, 9 e 11.

### PB-05 — Exibir rodapé
- **Objetivo:** reunir identidade e informações relevantes ao final da página.
- **Critérios de aceitação:** o rodapé mostra a identidade e, quando disponíveis, contatos e links relevantes; conteúdo provisório é identificado; links sem destino definido não simulam operação real; aplicam-se os critérios comuns.
- **Prioridade:** P1.
- **Dependências:** nenhuma para versão provisória; contatos e destinos reais dependem de definição ou aprovação.
- **Fonte:** PRD §§ 4–6, 9 e 11.

### PB-06 — Navegar entre seções
- **Objetivo:** permitir que o visitante encontre as seções pelo cabeçalho.
- **Critérios de aceitação:** o cabeçalho apresenta a identidade e links que levam às seções correspondentes; a navegação funciona em telas pequenas e por teclado, com foco visível; aplicam-se os critérios comuns.
- **Prioridade:** P1.
- **Dependências:** PB-01 a PB-05 para os respectivos destinos.
- **Fonte:** PRD §§ 4–6 e 9.

### PB-07 — Validar a página integrada
- **Objetivo:** verificar a primeira entrega como experiência completa.
- **Critérios de aceitação:** todas as seções estão identificáveis; a página é utilizável em celular, tablet e computador sem sobreposição ou rolagem horizontal indevida; navegação, foco, textos alternativos, links, exemplos e ações sem destino são verificados; resultados e navegadores testados são registrados; nenhuma função administrativa, transação ou integração real é apresentada como concluída.
- **Prioridade:** P1.
- **Dependências:** PB-01 a PB-06.
- **Fonte:** PRD §§ 6, 8 e 9.

## P2 — Evolução do catálogo

### PB-08 — Validar decisões para a evolução
- **Objetivo:** tornar explícitas as decisões necessárias à implementação futura.
- **Critérios de aceitação:** modelo, publicação, autenticação e hospedagem são revisados; decisões ou pendências sobre limites de campos e paginação, sessões, primeiro administrador e URLs de imagens são registradas com encaminhamento para resolução.
- **Prioridade:** P2.
- **Dependências:** disponibilidade dos responsáveis e informações de hospedagem e operação.
- **Fonte:** PRD §§ 10, 11 e 13.

### PB-09 — Persistir produtos
- **Objetivo:** disponibilizar armazenamento para o catálogo futuro.
- **Critérios de aceitação:** migrações versionadas criam a estrutura de produtos validada; registros podem ser criados e recuperados em SQLite; IDs e datas são gerados pelo servidor, datas usam UTC e estados são `draft` ou `published`; o arquivo do banco é configurável, não público nem versionado; consultas são parametrizadas.
- **Prioridade:** P2.
- **Dependências:** PB-08 para validação do modelo e ambiente.
- **Fonte:** PRD § 13, arquitetura, modelo e segurança.

### PB-10 — Listar produtos públicos
- **Objetivo:** disponibilizar produtos publicados para consulta pública.
- **Critérios de aceitação:** `GET /products` lista apenas publicados com paginação e retorna `items`, `page`, `limit` e `total`; rascunhos não aparecem; entradas inválidas retornam `400` e erros seguem o formato previsto sem detalhes internos.
- **Prioridade:** P2.
- **Dependências:** PB-09; limites de paginação definidos em PB-08.
- **Fonte:** PRD § 13, contrato e critérios posteriores.

### PB-11 — Consultar produto público
- **Objetivo:** permitir consulta de um produto publicado por identificador.
- **Critérios de aceitação:** `GET /products/:id` retorna o produto publicado; identificador inexistente ou de rascunho retorna `404`; erros seguem o formato previsto sem detalhes internos.
- **Prioridade:** P2.
- **Dependências:** PB-09.
- **Fonte:** PRD § 13, contrato e critérios posteriores.

### PB-12 — Iniciar e encerrar sessão administrativa
- **Objetivo:** permitir acesso autenticado às operações administrativas.
- **Critérios de aceitação:** login válido inicia sessão, credenciais inválidas não concedem acesso e logout encerra a sessão; tentativas são limitadas; senhas são armazenadas apenas como hash apropriado e não são registradas em logs; cookies usam `HttpOnly`, `Secure` em produção e `SameSite` adequado; há proteção CSRF e CORS restrito às origens autorizadas.
- **Prioridade:** P2.
- **Dependências:** PB-08, incluindo política de sessões e processo do primeiro administrador; persistência de usuários com e-mail único.
- **Fonte:** PRD § 13, modelo, contrato e segurança.

### PB-13 — Consultar produtos administrativos
- **Objetivo:** permitir à equipe autenticada consultar produtos de todos os estados.
- **Critérios de aceitação:** `GET /admin/products` lista produtos paginados e `GET /admin/products/:id` apresenta detalhes ou retorna `404`; acesso sem autenticação retorna `401` e sem permissão `403`; erros seguem o formato previsto.
- **Prioridade:** P2.
- **Dependências:** PB-09 e PB-12; limites de paginação definidos em PB-08.
- **Fonte:** PRD § 13, contrato da API.

### PB-14 — Criar produto
- **Objetivo:** permitir cadastro de produto pela API administrativa.
- **Critérios de aceitação:** `POST /admin/products` valida nome obrigatório, preço inteiro não negativo ou nulo e URL opcional; cria produto inicialmente em `draft`, com ID e datas gerados pelo servidor, e retorna `201` com o registro; entrada inválida retorna `400` e acesso não autorizado é bloqueado.
- **Prioridade:** P2.
- **Dependências:** PB-09 e PB-12; limites de campos definidos em PB-08.
- **Fonte:** PRD § 13, modelo, contrato e segurança.

### PB-15 — Atualizar e publicar produto
- **Objetivo:** permitir alteração dos dados e estado do produto.
- **Critérios de aceitação:** `PATCH /admin/products/:id` altera os campos enviados, inclusive estado, e retorna o registro; valida os campos e estados; retorna `404` para identificador inexistente e `400` para dados inválidos; acesso não autorizado é bloqueado; alterações de publicação refletem-se nas consultas públicas.
- **Prioridade:** P2.
- **Dependências:** PB-10, PB-11 e PB-14; regras de publicação validadas em PB-08.
- **Fonte:** PRD § 13, modelo, contrato e critérios posteriores.

### PB-16 — Excluir produto
- **Objetivo:** permitir a remoção permanente pela API administrativa.
- **Critérios de aceitação:** `DELETE /admin/products/:id` exclui o registro e retorna `204`; consultas posteriores não o encontram; identificador inexistente retorna `404` e acesso não autorizado é bloqueado; a confirmação de exclusão cabe ao futuro painel.
- **Prioridade:** P2.
- **Dependências:** PB-12 e PB-14.
- **Fonte:** PRD § 13, modelo e contrato.

### PB-17 — Integrar vitrine ao catálogo
- **Objetivo:** apresentar produtos publicados obtidos da API em etapa posterior.
- **Critérios de aceitação:** a vitrine consulta a API com origem configurável por ambiente e mostra somente produtos publicados; apresenta estados identificáveis de carregamento, catálogo vazio e falha; mantém os critérios comuns de interface.
- **Prioridade:** P2.
- **Dependências:** PB-02 e PB-10; origem da API e configuração do ambiente definidas.
- **Fonte:** PRD § 13, arquitetura e critérios posteriores.

## P3 — Painel e operação

### PB-18 — Validar interface e fluxos do painel
- **Objetivo:** definir a experiência administrativa antes de construí-la.
- **Critérios de aceitação:** fluxos de autenticação, consulta, cadastro, edição, publicação e exclusão são especificados e validados com a equipe; perfil de acesso e confirmação da exclusão são definidos; pendências de recuperação de acesso e gestão de usuários são registradas.
- **Prioridade:** P3.
- **Dependências:** PB-08 e disponibilidade da equipe para validação.
- **Fonte:** PRD §§ 10 e 13.

### PB-19 — Entrar e sair do painel
- **Objetivo:** permitir à equipe acessar e encerrar sua sessão no painel.
- **Critérios de aceitação:** a interface oferece login e logout conforme fluxos validados; credenciais inválidas não liberam acesso; após logout, áreas administrativas exigem nova autenticação.
- **Prioridade:** P3.
- **Dependências:** PB-12 e PB-18.
- **Fonte:** PRD §§ 10 e 13.

### PB-20 — Consultar produtos no painel
- **Objetivo:** permitir que a equipe encontre e examine produtos cadastrados.
- **Critérios de aceitação:** a equipe autenticada visualiza lista e detalhes de produtos, incluindo seus estados; a lista contempla a paginação da API conforme fluxo validado.
- **Prioridade:** P3.
- **Dependências:** PB-13, PB-18 e PB-19.
- **Fonte:** PRD §§ 10 e 13.

### PB-21 — Cadastrar produto no painel
- **Objetivo:** permitir o cadastro sem editar código.
- **Critérios de aceitação:** a equipe fornece os dados conforme o fluxo validado; erros de validação são apresentados; após sucesso o produto pode ser consultado como rascunho.
- **Prioridade:** P3.
- **Dependências:** PB-14 e PB-18 a PB-20.
- **Fonte:** PRD §§ 10 e 13.

### PB-22 — Editar e publicar produto no painel
- **Objetivo:** permitir que a equipe mantenha os dados e a publicação.
- **Critérios de aceitação:** a equipe altera campos permitidos e estado conforme o fluxo validado; erros são apresentados; alterações salvas aparecem nos detalhes administrativos e a publicação é refletida na vitrine integrada.
- **Prioridade:** P3.
- **Dependências:** PB-15, PB-17 e PB-18 a PB-20.
- **Fonte:** PRD §§ 10 e 13.

### PB-23 — Excluir produto no painel
- **Objetivo:** permitir remoção permanente após confirmação da equipe.
- **Critérios de aceitação:** o painel pede confirmação antes da exclusão; cancelar mantém o produto; confirmar solicita exclusão e, após sucesso, o produto deixa de aparecer na administração e na vitrine.
- **Prioridade:** P3.
- **Dependências:** PB-16 e PB-18 a PB-20.
- **Fonte:** PRD §§ 10 e 13.

### PB-24 — Preparar operação e recuperação
- **Objetivo:** verificar as condições operacionais antes da publicação futura.
- **Critérios de aceitação:** migrações são testadas; backup consistente do SQLite e sua restauração são testados; armazenamento persistente, HTTPS e proteções de acesso são configurados e revisados; retenção, monitoramento e recuperação são definidos conforme a hospedagem; segredos permanecem fora do repositório.
- **Prioridade:** P3, obrigatório antes da publicação futura.
- **Dependências:** PB-08, PB-09 e PB-12; hospedagem e políticas operacionais definidas.
- **Fonte:** PRD § 13, segurança e critérios posteriores.

### PB-25 — Avaliar indicadores após publicação
- **Objetivo:** avaliar a utilização da vitrine depois de publicada.
- **Critérios de aceitação:** após a definição da medição, são avaliados visitas, interações com a vitrine e cliques na chamada para ação; metas quantitativas são acordadas com base em dados iniciais e objetivos comerciais.
- **Prioridade:** P3, após publicação e definição da medição.
- **Dependências:** publicação; definição dos instrumentos de medição e objetivos comerciais.
- **Fonte:** PRD § 12.

## Limites e decisões em aberto

- A primeira entrega exclui painel, autenticação, backend, banco, APIs, integrações reais, carrinho, pagamento, pedidos, compra completa, publicação, domínio, métricas e SEO avançado, salvo definição posterior.
- Nome, segmento, público específico, identidade, conteúdo, produtos, imagens, preços, contato e destino das chamadas reais dependem de definição ou aprovação. Conteúdo provisório deve ser claramente identificado.
- Antes da evolução, validar hospedagem e volume, regras de publicação, limites e paginação, URLs de imagens, política de sessões, recuperação de acesso e criação do primeiro administrador. Categorias, estoque e múltiplos perfis permanecem possibilidades não decididas; upload de imagens está fora do escopo inicial da API.
- Node.js, Express e SQLite são propostos para a evolução; a estrutura de arquivos do PRD é sugestiva. Requisitos legais, metas e detalhes de operação também dependem de definição.
- Cada item pode ser levado individualmente à TLC Spec Lean com seu objetivo, critérios, dependências e referências. As decisões pendentes devem ser resolvidas na especificação da funcionalidade; este backlog não constitui um plano aprovado de implementação.
