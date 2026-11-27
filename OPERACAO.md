# Configuração e operação do portfólio

**Rascunho suspenso:** o site público voltou a usar os arquivos locais. A área administrativa está incompleta e não deve ser disponibilizada: a revisão em `.specs/features/portfolio-restante/review.md` identificou falhas de segurança e de gestão de imagens. Não há publicação autorizada; as instruções abaixo são apenas referência para uma futura retomada.

O painel depende de um projeto Supabase e de uma instalação Vercel. O código local não cria contas nem publica o site. Antes de executar qualquer migração, confirme que está usando um projeto e ambiente destinados a este portfólio.

1. Crie um projeto Supabase, execute `supabase/schema.sql` no editor SQL e confirme que o bucket `portfolio-private` é privado. Não permita cadastros públicos; crie a conta da administradora por convite ou pelo painel do Supabase e confirme seu UUID.
2. Configure as variáveis mostradas em `.env.example` no ambiente de servidor: URL e chave pública do Supabase, chave de serviço secreta, UUID da única administradora e origem exata do site. Nunca coloque a chave de serviço no HTML ou em arquivos versionados. Em produção, a origem deve usar HTTPS.
3. Configure no Supabase os endereços de redirecionamento de recuperação, incluindo `https://SEU-DOMINIO/admin-reset.html`, e configure um serviço de e-mail adequado. Teste o primeiro acesso e a recuperação de senha antes de liberar o painel.
4. Instale dependências com `npm install`. Com as variáveis de servidor carregadas, execute `npm run migrate:projects` uma vez no ambiente autorizado. A importação mantém os quatro identificadores atuais, usa até cinco imagens por projeto e deixa de fora a imagem da copa. O comando pode ser repetido após falhas; projetos já importados ou existentes não são sobrescritos.
5. Execute `npm test`. Confira login, logout, recuperação, bloqueio sem autorização, upload, publicação com quatro projetos, edição pendente, retirada e retorno de projetos no histórico, inclusive em telas pequenas. Revise limites de autenticação e configure HTTPS na hospedagem.

## Backup e recuperação

Configure backups do banco e cópias consistentes do bucket privado conforme o plano e as ferramentas disponíveis no ambiente contratado. Documente frequência, retenção e responsáveis. Teste a restauração do banco **e** dos arquivos em um ambiente separado e confirme que os caminhos das imagens correspondem aos registros antes de considerar a operação pronta. O repositório e a migração inicial não substituem backups dos projetos criados posteriormente.

Imagens de projetos são servidas somente pela aplicação após verificar o estado de publicação ou a sessão administrativa. Não torne o bucket público. Não publique o painel antes de configurar a conta, e-mail, políticas de segurança e backups e de executar as verificações no ambiente real.
