# PRD vigente — Portfólio de Andresa Keily

Atualização de 27/11/2026. Esta seção substitui as decisões da versão histórica abaixo quando houver conflito. O produto é um portfólio de arquitetura, não uma loja virtual.

## Visão e público

Apresentar o trabalho da arquiteta Andresa Keily a potenciais clientes e permitir que ela mantenha os projetos sem editar código. Os visitantes conhecem os projetos e entram em contato para solicitar orçamento personalizado; não há preços fixos, carrinho ou pagamento.

## Experiência pública

- A página inicial apresenta a arquiteta e uma seleção de projetos. Cada cartão identifica o projeto e leva à sua página individual.
- A página individual exibe título, descrição e as imagens do projeto correspondente, com um caminho de volta à seleção. Um projeto inexistente apresenta mensagem compreensível e opção de retorno.
- As imagens e descrições adicionais serão fornecidas pela usuária. Até então, utilizar apenas o conteúdo existente, identificando como pendente o material ainda não fornecido; não inventar dados sobre projetos.
- Os links de contato direcionam aos canais informados; solicitar orçamento não significa finalizar uma contratação.
- As páginas devem ser responsivas, acessíveis por teclado, usar marcação semântica, ter contraste adequado e textos alternativos para imagens informativas, evitando carregamentos desnecessários.

## Área administrativa — etapa futura

- Andresa acessará uma tela de login própria e poderá encerrar sua sessão. Apenas usuários autorizados poderão acessar dados ou ações administrativas.
- A administradora poderá criar, consultar, editar e excluir projetos, com título, descrição, imagem de capa e múltiplas imagens identificadas; poderá publicar ou retirar projetos de publicação. A exclusão deve exigir confirmação.
- A página inicial e os detalhes públicos exibirão apenas projetos publicados; alterações publicadas deverão ser refletidas na experiência pública. Rascunhos não poderão ser acessados publicamente, inclusive pelo identificador.
- O envio e armazenamento de imagens, autenticação, persistência e recuperação dos dados exigem implementação no servidor e ambiente de hospedagem adequado. Não apresentar um login visual ou armazenamento local como administração funcional.
- Senhas devem ser protegidas com hash apropriado; sessões e ações administrativas devem ser protegidas contra acesso indevido, CSRF e abuso; usar HTTPS em produção, validação de entradas e backups restauráveis. Definir o primeiro acesso e a recuperação de conta antes da implantação.

## Entregas e decisões pendentes

1. **Experiência pública:** cartões com navegação para detalhes e galeria, usando os arquivos locais disponíveis. Complementar os conteúdos quando forem enviados.
2. **Administração futura:** autenticação, armazenamento persistente de projetos e imagens, gestão pelo painel e integração pública. Definir hospedagem, recuperação de acesso, limites e formatos de imagens, método de armazenamento e política de publicação antes de implementar.

**Aceitação:** cada cartão abre os detalhes do projeto correto; a página apresenta o conteúdo disponível e suporta múltiplas imagens; um identificador inválido não causa página quebrada; não há dados inventados. Na etapa administrativa, uma usuária autorizada pode incluir e atualizar projetos e imagens sem editar arquivos, enquanto acessos não autorizados são bloqueados e conteúdo não publicado permanece privado.

---

# Histórico — PRD anterior de loja virtual

O conteúdo abaixo é preservado apenas como histórico. Escopo, produtos, preços, contratos de API e exclusões que conflitem com o PRD vigente acima não são requisitos atuais; a arquitetura descrita é uma proposta anterior sujeita a revisão.

## 1. Visão do produto

Criar uma aplicação web comercial para uma loja apresentar seus produtos aos clientes e, em uma etapa posterior, permitir que a equipe da loja gerencie o catálogo por meio de um painel administrativo.

**Primeira entrega:** interface visual responsiva da landing page, com produtos de exemplo. Esta etapa não inclui a implementação do painel administrativo, backend ou integração com dados reais.

## 2. Problema e objetivos

A loja precisa de uma presença digital que apresente seus produtos de maneira clara e facilite o interesse dos visitantes. A solução futura também deverá centralizar a gestão do catálogo.

Objetivos da primeira entrega:

- Apresentar a loja, sua proposta de valor e seus produtos em uma página atraente e fácil de navegar.
- Adaptar a experiência a celulares, tablets e computadores.
- Preparar uma organização de código que facilite a futura integração com o catálogo administrável.

## 3. Público e necessidades

- **Cliente visitante:** quer conhecer a loja, visualizar produtos e entender como entrar em contato ou avançar para uma compra.
- **Equipe da loja:** futuramente precisará cadastrar e gerenciar produtos sem editar o código da página.

## 4. Escopo da primeira etapa

### Requisitos funcionais

1. Exibir identidade da loja, navegação e chamada principal.
2. Apresentar uma seção de produtos com imagem, nome, descrição curta e preço de exemplo quando aplicável.
3. Apresentar informações institucionais e uma área de contato ou chamada para ação.
4. Permitir navegação entre as seções da página por links acessíveis.
5. Utilizar dados fictícios claramente identificáveis durante o desenvolvimento. Links e ações sem destino definido não devem aparentar realizar uma operação real.

### Fora do escopo da primeira etapa

- Painel administrativo, autenticação e gerenciamento efetivo de produtos.
- Backend, banco de dados, APIs e integrações externas.
- Carrinho, pagamento, pedidos e fluxo de compra completo.
- Publicação, domínio, métricas e SEO avançado, salvo definição posterior.

## 5. Componentes da landing page

| Componente | Responsabilidade |
| --- | --- |
| Cabeçalho | Identidade da loja e navegação entre seções; adaptação para telas pequenas. |
| Seção principal | Comunicar a proposta da loja com título, texto, imagem e chamada para ação. |
| Vitrine de produtos | Organizar produtos de exemplo em uma grade responsiva. |
| Cartão de produto | Mostrar imagem, nome, descrição e preço de exemplo, quando disponível. |
| Sobre a loja | Apresentar a marca e seus diferenciais com conteúdo provisório. |
| Contato e chamada para ação | Indicar o próximo passo do visitante, condicionado à definição de um destino real. |
| Rodapé | Reunir identidade, informações de contato e links relevantes disponíveis. |

## 6. Requisitos de qualidade

- **Responsividade:** conteúdo legível e sem rolagem horizontal indevida em tamanhos comuns de tela.
- **Acessibilidade:** HTML semântico, contraste adequado, textos alternativos para imagens relevantes, navegação por teclado e foco visível.
- **Desempenho:** imagens dimensionadas para a interface e carregamento eficiente, evitando dependências desnecessárias.
- **Manutenção:** separar estrutura, estilos, comportamento e dados de exemplo; usar nomes claros e padrões consistentes.
- **Compatibilidade:** verificar o funcionamento nas versões atuais dos principais navegadores, conforme disponibilidade de teste.

## 7. Estrutura de arquivos sugerida

Para uma primeira versão simples, sem framework obrigatório:

```text
/
├── index.html              # Estrutura da landing page
├── css/
│   └── styles.css          # Estilos e regras responsivas
├── js/
│   ├── products.js         # Dados fictícios do catálogo
│   └── main.js             # Interações visuais necessárias
├── assets/
│   └── images/             # Imagens da marca e dos produtos
└── PRD.md                  # Requisitos e planejamento
```

Essa estrutura é uma proposta inicial e pode ser ajustada à tecnologia escolhida. A separação dos dados de exemplo facilita a futura substituição por uma fonte real, sem antecipar a implementação da integração.

## 8. Planejamento de execução

1. **Definição:** confirmar identidade visual, público, conteúdo, produtos e destino das chamadas para ação.
2. **Estrutura:** organizar os arquivos e construir a marcação semântica das seções.
3. **Interface:** aplicar identidade visual, construir a vitrine e adaptar o layout aos diferentes tamanhos de tela.
4. **Interações:** implementar apenas os comportamentos necessários à navegação e à apresentação visual.
5. **Validação:** revisar conteúdo, responsividade, acessibilidade, links e aparência nos navegadores disponíveis.
6. **Evolução futura:** especificar o painel, seus perfis de acesso, dados, integrações e fluxos antes de implementá-lo.

## 9. Critérios de aceitação da primeira entrega

- Todas as seções descritas no escopo estão presentes e identificáveis.
- A vitrine apresenta produtos fictícios com os campos definidos e sem sugerir disponibilidade ou preço reais.
- A página é utilizável em celular, tablet e computador, sem sobreposição de conteúdo ou rolagem horizontal indevida.
- Links de navegação levam às seções correspondentes; ações sem destino real não simulam uma operação concluída.
- Os elementos interativos podem ser alcançados e identificados pelo teclado; imagens relevantes têm texto alternativo.
- Nenhuma funcionalidade administrativa, transação ou integração real é apresentada como concluída.

## 10. Etapa futura: painel administrativo

O painel deverá permitir à equipe cadastrar e gerenciar produtos para a vitrine. A proposta de API e persistência está detalhada abaixo; a interface administrativa, os perfis de acesso e os fluxos ainda precisam ser validados antes da implementação.

## 11. Premissas e questões em aberto

- Nome da loja, segmento, público específico e identidade visual ainda não foram informados.
- Produtos, imagens, preços, textos e informações de contato reais precisam ser fornecidos ou aprovados.
- O destino da chamada para ação e a existência de um canal de compra ou contato ainda precisam ser definidos.
- Hospedagem, requisitos legais aplicáveis e metas mensuráveis de negócio serão definidos antes das etapas que dependerem deles. A tecnologia proposta para a API e o banco consta na seção 13.

## 12. Indicadores para avaliação futura

Após a publicação e a definição de uma forma de medição, avaliar visitas, interação com a vitrine e cliques na chamada para ação. Metas quantitativas dependem de dados iniciais e de objetivos comerciais acordados.

## 13. Planejamento da arquitetura client-server

Este planejamento amplia a visão do produto; a primeira entrega continua limitada à interface visual com dados fictícios. API, banco e painel serão implementados em etapas posteriores.

### Arquitetura proposta

- **Clientes:** landing page pública e, futuramente, painel administrativo, executados no navegador.
- **Servidor:** API HTTP em Node.js com Express, responsável por validação, regras de negócio, autenticação e acesso aos dados. A comunicação usa JSON e HTTPS em produção.
- **Persistência:** SQLite acessado exclusivamente pelo servidor. O arquivo do banco não deve ser servido publicamente ou incluído no controle de versão.
- **Integração:** a landing page consultará produtos publicados; o painel consumirá rotas administrativas protegidas. A origem da API será configurável por ambiente.

SQLite é adequado para uma operação inicial em servidor único e carga moderada. A hospedagem precisa oferecer armazenamento persistente e backups consistentes; múltiplas instâncias com arquivos locais separados não compartilham dados. Avaliar um banco servidor se a concorrência de escrita ou a escala exigir.

### Estrutura sugerida para a evolução

```text
/
├── client/                    # Landing page e seus recursos
├── server/
│   ├── src/
│   │   ├── app.js             # Configuração HTTP e rotas
│   │   ├── server.js          # Inicialização do servidor
│   │   ├── routes/            # Rotas públicas e administrativas
│   │   ├── controllers/       # Entrada e saída HTTP
│   │   ├── services/          # Regras de negócio
│   │   ├── repositories/      # Consultas ao SQLite
│   │   ├── middleware/        # Autenticação, validação e erros
│   │   └── db/                # Conexão e execução de migrações
│   ├── migrations/            # Evolução versionada do esquema
│   ├── tests/                 # Testes da API
│   ├── package.json
│   └── .env.example           # Nomes de configuração, sem segredos
├── .gitignore
└── PRD.md
```

O diretório `client/` representa uma reorganização futura da estrutura proposta na seção 7, não uma mudança necessária na primeira entrega. O caminho do arquivo SQLite será configurável fora dos arquivos públicos.

### Modelo inicial de dados

| Entidade | Campos propostos | Regras |
| --- | --- | --- |
| `products` | `id`, `name`, `description`, `price_cents`, `image_url`, `status`, `created_at`, `updated_at` | Nome obrigatório; preço inteiro não negativo em centavos ou nulo; imagem por URL opcional; status `draft` ou `published`; datas em UTC. |
| `admin_users` | `id`, `email`, `password_hash`, `created_at`, `updated_at` | E-mail único; armazenar somente hash de senha; acesso administrativo inicialmente com um único perfil. |

O preço nulo indica preço não informado; a moeda inicial proposta é BRL. A vitrine exibirá apenas produtos publicados. A URL da imagem será cadastrada no produto; upload e armazenamento de imagens ficam fora do escopo inicial da API. Exclusão será permanente, sujeita a confirmação no futuro painel.

### Contrato inicial da API

Prefixo sugerido: `/api/v1`. Identificadores inexistentes retornam `404`; validações inválidas, `400`; acesso não autenticado, `401`; acesso sem permissão, `403`; e conflitos, como e-mail duplicado, `409`. Erros devem seguir o formato `{"error":{"code":"...","message":"..."}}`, sem expor detalhes internos.

| Método e rota | Acesso | Comportamento |
| --- | --- | --- |
| `GET /products` | Público | Lista somente produtos publicados, com paginação por `page` e `limit`; retorna `items`, `page`, `limit` e `total`. |
| `GET /products/:id` | Público | Retorna um produto publicado; rascunhos respondem `404`. |
| `POST /auth/login` | Público | Recebe e-mail e senha e inicia sessão administrativa. |
| `POST /auth/logout` | Autenticado | Encerra a sessão. |
| `GET /admin/products` | Autenticado | Lista produtos de todos os estados, com paginação. |
| `GET /admin/products/:id` | Autenticado | Retorna os detalhes administrativos de um produto. |
| `POST /admin/products` | Autenticado | Cria produto após validação; retorna `201` e o registro. |
| `PATCH /admin/products/:id` | Autenticado | Atualiza campos enviados, inclusive status; retorna o registro atualizado. |
| `DELETE /admin/products/:id` | Autenticado | Exclui o produto; retorna `204`. |

Campos de produto na API: `id`, `name`, `description`, `price_cents`, `image_url`, `status`, `created_at` e `updated_at`. Na criação, o status padrão será `draft`; o servidor gera ID e datas. Os detalhes de limites de texto e paginação serão definidos antes da implementação.

### Segurança e operação

- Usar sessões com cookie `HttpOnly`, `Secure` em produção e política `SameSite` adequada; proteger operações autenticadas contra CSRF e restringir CORS às origens autorizadas.
- Armazenar senhas com algoritmo de hash apropriado, como Argon2id; limitar tentativas de login e não registrar senhas ou segredos em logs. Definir processo seguro de criação do primeiro administrador antes da implantação.
- Validar e limitar entradas, usar consultas parametrizadas e tratar erros de modo centralizado. Configurar segredos por variáveis de ambiente e manter credenciais fora do repositório.
- Aplicar migrações versionadas e manter backups consistentes do SQLite, incluindo teste de restauração. Definir retenção, monitoramento e recuperação conforme a hospedagem.

### Etapas posteriores e critérios de aceitação

1. Validar modelo, regras de publicação, autenticação e ambiente de hospedagem.
2. Criar servidor, configuração, migrações e persistência; testar criação e recuperação dos dados.
3. Implementar consulta pública e verificar que rascunhos não aparecem nem podem ser acessados por ID.
4. Implementar autenticação e rotas administrativas; testar CRUD, validações, erros e bloqueio de acesso não autorizado.
5. Integrar a landing page, tratando carregamento, catálogo vazio e falha de conexão; em seguida, desenvolver o painel em etapa própria.
6. Antes da publicação, testar migração, backup e restauração, configurar HTTPS e armazenamento persistente e revisar as proteções de acesso.

**Questões em aberto:** hospedagem e volume esperado; provedor e política de URLs de imagens; limites de campos e paginação; política de sessões, recuperação de acesso e administração de usuários; necessidade futura de categorias, estoque ou múltiplos perfis. Esses itens não ampliam a primeira entrega visual.
