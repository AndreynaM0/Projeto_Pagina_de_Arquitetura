# Portfólio — Administração e publicação de projetos

**Approved**: 2026-11-27 - user: "pode seguir"
**Settled mid-build:** “Deixar de fora a imagem da copa (recomendado)” do projeto Albuquerque & Barbosa para respeitar o limite de cinco imagens.
**Review:** não aprovada; falhas e testes pendentes estão registrados em `review.md`.
**Fix pass:** implementação administrativa suspensa a pedido da usuária; a visualização pública foi restaurada usando dados locais. As falhas da revisão permanecem em aberto.

## Problem

O portfólio apresenta projetos a partir de arquivos locais. Para alterá-los, a arquiteta depende de alguém editar código e não dispõe de uma área privada para organizar seu histórico. O PRD descreve essa necessidade; não há métricas de impacto. Ao concluir a mudança, Andresa poderá gerenciar seu portfólio, manter trabalhos privados no histórico e escolher até quatro projetos para exibição pública.

## Shape

A experiência pública e os dados dos quatro projetos atuais serão reaproveitados; o conteúdo será migrado para armazenamento persistente. A aplicação existente será adaptada para consumir uma API testável que aplica autenticação, regras de publicação e limite de projetos. A Vercel hospedará a aplicação; Supabase fornecerá autenticação, banco e armazenamento privado de imagens. A criação das contas e a publicação não fazem parte da implementação local.

1. `index.html` (exists) e `projeto.html` (exists) consultam a API para exibir projetos públicos e os detalhes correspondentes.
2. `admin` (new) oferece acesso, recuperação de senha, histórico e formulário de projetos à administradora.
3. `api` (new) valida sessão e operações, controla publicação, aplica o limite de quatro e responde às páginas pública e administrativa.
4. `Supabase` (door 1) mantém usuário autorizado, projetos, versões e imagens privadas; a API devolve imagens públicas somente quando o projeto está publicado.

```mermaid
flowchart LR
    P[1. index.html - exists] --> A[3. api - new]
    D[1. projeto.html - exists] --> A
    U[2. admin - new] --> A
    A --> S[4. Supabase - door 1]
```

**Changes underneath**

| Área | Mudança |
| --- | --- |
| Conteúdo local | Importar os quatro projetos recentes, suas descrições e imagens; retirar da apresentação os dois residenciais antigos, sem destruí-los na origem durante a migração. |
| Página inicial e detalhes | Passam a consumir somente versões publicadas; links antigos dos quatro projetos existentes continuam funcionando. |
| Conteúdo publicado | Uma versão pública permanece estável enquanto outra versão é editada; a confirmação substitui a versão pública. |
| Imagens | Arquivos do portfólio são importados para armazenamento privado; acesso público ocorre por rota controlada pelo estado do projeto. |

```mermaid
erDiagram
    ADMIN ||--o{ PROJETO : administra
    PROJETO ||--o{ VERSAO : possui
    VERSAO ||--o{ IMAGEM : apresenta
```

New: conta administrativa autorizada, projetos, versões editáveis/publicadas e imagens associadas; cada projeto tem identificador único e até uma versão publicada vigente.

```mermaid
stateDiagram-v2
    [*] --> Privado : criar
    Privado --> Publicado : confirmar publicação
    Publicado --> Privado : retirar da página
    Publicado --> Publicado : confirmar atualização
    Privado --> Excluido : confirmar exclusão
    Publicado --> Excluido : confirmar exclusão
```

## Surface

| Route | In | Out | Status | Who |
| --- | --- | --- | --- | --- |
| `GET /api/projects` | Nenhum | Até quatro projetos publicados | 200, 500 | anyone |
| `GET /api/projects/:id` | Identificador existente | Versão pública com imagens | 200, 404, 500 | Público; privado e inexistente recebem 404. |
| `POST /api/auth/login`, `POST /api/auth/logout`, `POST /api/auth/recovery` | Credenciais ou e-mail, conforme operação | Sessão, encerramento ou mensagem genérica de recuperação | 200, 400, 401, 429, 500 | Login e recuperação públicos; logout exige sessão. |
| `GET /api/admin/projects`, `POST /api/admin/projects` | Dados do projeto na criação | Histórico ou projeto privado criado | 200, 201, 400, 401, 403, 500 | Administradora autorizada. |
| `GET /api/admin/projects/:id`, `PATCH /api/admin/projects/:id`, `DELETE /api/admin/projects/:id` | Identificador e dados conforme operação | Projeto, atualização ou exclusão | 200, 204, 400, 401, 403, 404, 500 | Administradora autorizada. |
| `POST /api/admin/projects/:id/publish`, `POST /api/admin/projects/:id/unpublish` | Identificador e confirmação | Estado publicado ou privado | 200, 400, 401, 403, 404, 409, 500 | Administradora autorizada; 409 se já houver quatro publicados. |
| `POST /api/admin/projects/:id/images` | Até cinco imagens válidas por projeto | Imagens armazenadas para a versão editável | 201, 400, 401, 403, 404, 413, 500 | Administradora autorizada. |
| `GET /api/images/:id` | Identificador de imagem | Imagem | 200, 401, 403, 404, 500 | Público apenas para imagens da versão atualmente publicada; outras exigem sessão autorizada. |

## Landing

| One-way door | Forma | Alternativa rejeitada |
| --- | --- | --- |
| Serviços e dados | Vercel + Supabase Auth, Postgres e Storage privado; chaves de serviço apenas no servidor | Arquivos locais ou SQLite no sistema de arquivos da função: não garantem persistência no ambiente escolhido. |
| Publicação | Até quatro projetos publicados; versão pública separada da versão editável; verificação e atualização atômicas no banco | Alterar diretamente o projeto publicado: exporia edições antes da confirmação. |
| URLs públicas | Preservar os identificadores existentes dos quatro projetos atuais e filtrar acesso por estado publicado | Gerar identificadores incompatíveis: quebraria links existentes. |
| Imagens privadas | Armazenamento privado; rota de entrega verifica publicação antes de cada resposta pública e não usa cache público persistente | URLs públicas permanentes: imagens retiradas poderiam continuar acessíveis. |

## Criteria

### S1: Acessar e recuperar a conta (PB-29, PB-30)

**Acceptance Criteria**

1. WHEN a administradora informar e-mail e senha válidos THEN o sistema SHALL iniciar uma sessão e apresentar o painel.
2. IF as credenciais forem inválidas ou o usuário não estiver autorizado THEN o sistema SHALL negar o acesso administrativo sem revelar segredos.
3. WHEN a administradora solicitar recuperação THEN o sistema SHALL permitir redefinir a senha por e-mail, sem revelar se o endereço pertence a uma conta.
4. WHEN a administradora sair THEN o sistema SHALL encerrar a sessão e impedir novas operações administrativas até novo login.
5. WHEN alguém tentar executar uma operação administrativa sem sessão autorizada THEN a API SHALL negar a operação; a proteção SHALL ser aplicada no servidor e no banco/armazenamento, independentemente da interface.

### S2: Manter projetos e histórico (PB-31, PB-32, PB-33)

**Acceptance Criteria**

6. WHEN a administradora criar um projeto THEN o painel SHALL aceitar título, descrição, capa e até cinco imagens e salvá-lo como privado no histórico.
7. WHEN a administradora abrir o histórico THEN o painel SHALL apresentar projetos privados e publicados e permitir consultar e editar seus dados e imagens.
8. WHEN a administradora salvar alterações em um projeto THEN o sistema SHALL persistir a versão editável sem alterar a versão pública até confirmação.
9. WHEN a administradora tentar excluir um projeto THEN o painel SHALL pedir confirmação; cancelar mantém o projeto e confirmar o exclui e o retira da área pública.
10. IF a administradora enviar mais de cinco imagens para um projeto THEN o sistema SHALL impedir o salvamento e informar o limite.
11. WHEN uma imagem for enviada THEN o sistema SHALL validar tipo e tamanho, gerar uma versão otimizada para exibição sem distorção perceptível e permitir que a administradora confira o resultado antes de publicar.
12. IF o envio ou salvamento falhar THEN o painel SHALL informar a falha e manter os dados já salvos sem afirmar que a operação foi concluída.

### S3: Escolher e publicar o portfólio (PB-34, PB-35)

**Acceptance Criteria**

13. WHEN a administradora confirmar a publicação de um projeto privado THEN o sistema SHALL exibi-lo na página inicial e permitir acesso aos detalhes públicos.
14. IF já houver quatro projetos publicados THEN o sistema SHALL impedir a publicação de outro e informar que é necessário retirar um dos quatro primeiro.
15. WHEN a administradora confirmar uma atualização THEN o sistema SHALL substituir a versão pública pela versão editada; cancelar mantém a versão pública anterior.
16. WHEN a administradora retirar um projeto da página inicial THEN o sistema SHALL mantê-lo no histórico privado, removê-lo da seleção pública e bloquear o acesso público aos seus detalhes e imagens; ela poderá publicá-lo novamente.
17. IF um visitante solicitar projeto privado, excluído ou inexistente THEN o sistema SHALL apresentar estado não encontrado e opção de voltar à seleção, sem revelar seu conteúdo.
18. WHEN a página pública carregar THEN ela SHALL exibir somente os projetos publicados, com título, resumo, capa, descrição e galeria pertencentes à versão pública; SHALL apresentar estados claros de carregamento, lista vazia e falha.
19. WHEN um visitante navegar por teclado ou acessar a página em celular, tablet ou computador THEN os controles SHALL ser acessíveis, ter foco visível e o conteúdo permanecer legível sem rolagem horizontal indevida.

### S4: Migrar e preparar operação (PB-26 a PB-29, PB-36)

**Acceptance Criteria**

20. WHEN a migração for executada em ambiente preparado THEN o sistema SHALL importar apenas quarto infantil, pastelaria, Charles Ótica e Albuquerque & Barbosa, com seus textos e imagens corretos, mantendo seus identificadores públicos atuais.
21. WHEN a migração terminar THEN os quatro projetos atuais SHALL estar publicados; os dois residenciais antigos SHALL deixar de aparecer na seleção pública, sem apagar seus arquivos originais no processo de migração.
22. WHEN a migração for repetida THEN ela SHALL não duplicar projetos nem imagens já importados; se ocorrer falha, SHALL informar o resultado e permitir retomada segura.
23. WHEN a administradora ou responsável executar o procedimento operacional THEN SHALL ser possível restaurar dados e imagens a partir de backup testado; o primeiro acesso e a recuperação SHALL estar documentados.
24. WHEN a administração estiver preparada para produção THEN HTTPS, proteção de acesso, limites de tentativas, validação de arquivos e entradas, segredos e configuração de e-mail SHALL ser verificados no ambiente real antes da publicação.

## Out of scope

| Excluded | Why |
| --- | --- |
| Pagamentos, contratação concluída, múltiplas contas e perfis | Não solicitados para o portfólio. |
| Criar contas, contratar serviços ou publicar o site durante a implementação local | Exigem configuração e autorização próprias. |
| Novos conteúdos ou atribuição de dados não fornecidos | Devem ser fornecidos pela usuária. |

## Assumptions

| Decisão | Escolha | Justificativa | Confirmed? |
| --- | --- | --- | --- |
| Hospedagem e serviços | Vercel e Supabase | Usuária: “1- sim” à proposta. | y |
| Acesso | Uma conta com e-mail e senha e recuperação por e-mail | Usuária: “2- sim” à proposta. | y |
| Projetos migrados | Quatro projetos recentes; retirar dois residenciais antigos | Usuária: “pode excluir os antigos e deixar os atuais”. | y |
| Histórico | Projetos retirados permanecem privados e podem ser selecionados novamente | Usuária: “os anteriores ficarem apresentados no histórico no acesso que só ela tem, podendo ser selecionado novamente”. | y |
| Limite público | Até quatro projetos simultâneos | Usuária: “4 por vez para ter um portfolio de apresentação”. | y |
| Atualizações | Exigem confirmação antes de aparecer no site | Usuária: “2- confirmação”. | y |
| Imagens | Até cinco por projeto; reduzir tamanho mantendo qualidade | Usuária: “até 5 imagens por projeto e o tamano reduzido, mas mantendo a qualidade”. | y |
| Formatos e limite de entrada | JPEG, PNG e WebP até 25 MB cada | Cobrem os arquivos já fornecidos e permitem otimização; limites podem ser ajustados na especificação antes de publicar. | n |

**Open questions:** none - os dados da conta, domínio, serviços de e-mail, custos e configurações reais serão fornecidos antes da implantação; não bloqueiam a implementação local e serão tratados como condições de publicação.

## Sources

- `.specs/features/portfolio-restante/request.md` — solicitação e decisões da usuária.
- `PRODUCT_BACKLOG.md`, PB-26 a PB-36 — backlog vigente; PB-26 a PB-28 já têm implementação local parcial a preservar e integrar.
- `PRD.md`, seção vigente — requisitos de portfólio e área administrativa.
- https://vercel.com/docs/postgres — integração de banco externo para projetos Vercel.
- https://supabase.com/docs/guides/auth/passwords — autenticação e recuperação por senha.
- https://supabase.com/docs/guides/storage/security/access-control — controle de acesso ao armazenamento.
- https://supabase.com/docs/guides/storage/uploads/resumable-uploads — alternativa para arquivos maiores e conexões instáveis.
