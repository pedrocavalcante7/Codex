# Arquitetura

Base documentada: 5.94 (confirmar versão real antes de editar). HTML/CSS/JS sem framework, wrappers globais versionados. Android WebView e web estática. Fontes Android em project/android-codice/assets/; app.js (CRUD/persistência), rules.js (regras), play.js (sessão), wizard.js (criador), progression47.js (progressão), catalog.js (catálogo), spell-ui434.js (extensões), style.css e fantasy-theme.js (tema). Módulos legíveis em docs/update*.js.

## Invariantes
- Pacote br.com.codice.aventureiro.novo, origem https://appassets.androidplatform.net/, assinatura existente. Nunca publicar segredos ou gerar chave substituta.
- Android permite 37 nomes de assets; patches anexados ao JS existente. Web pode carregar módulos separados.
- localStorage codice2024 (fichas), codice-settings48 (preferências), x.play (sessão), avatar571 (avatar), panelPositions593 (posições web por ficha e número de colunas). Sem sincronização automática; preservar importação/exportação.
- Preservar IDs, handlers, escolhas, origem e formatos; não limpar armazenamento para corrigir bugs.
- Build: tools/build-codice-novo.py, exige APK base, SDK e backup privado de assinatura. Conferir versionCode monotônico e assinatura v2/v3. Não presumir acesso aos materiais privados.
- Web: preservar Site existente e URL; verificar acesso ao repositório web antes de publicar.
- QA: testes específicos da versão, navegação, startup, persistência e regressões pertinentes. Não declarar testes executados sem evidência.

Referências: AGENTS.md, LEIA-PRIMEIRO.md, RESUMO-TECNICO-5.94.md. A documentação histórica contém decisões substituídas.

## Estado verificado em 29/11/2026 — prevalece sobre o histórico 5.94

- Release atual 6.02 / código 221; release-request.json confirma. Próximo código deve ser >=222, após conferir releases.
- Último APK completo disponível: 6.00 / 219. 6.01 e 6.02 são pacotes de assets assinados, não APKs novos.
- Workflow .github/workflows/codex-release.yml dispara por alteração de release-request.json em main; publica release, manifesto assinado e GitHub Pages a partir de web-source/dist. Cinco últimas execuções concluídas com sucesso; build e deploy da 6.02 confirmados no run 46299468843.
- O workflow só gera APK completo na condição explícita 6.00/219. Mudanças Java exigem adaptar e validar o builder/workflow. Não alterar essa condição nem disparar release sem necessidade.
- Fontes Android: project/android-codice/assets; web: web-source/dist. Atualizar ambas quando pertinente. Preservar assinatura e whitelist. Secrets já funcionaram no pipeline; não tentar extrair seus valores.
- 6.01 adicionou Elfo do Mar; 6.02 ajustou proficiência em Percepção no recalc e wizard em ambas as plataformas. Validação funcional ainda não executada nesta auditoria.
- web-source/dist/version.json ainda informa 5.95-web.1: metadado desatualizado, não fonte confiável da versão atual. Defaults manuais do workflow também antigos (5.97/215).
- Workflow de release valida whitelist e empacotamento, mas não executa a suíte DOM de qa/. Sucesso de publicação não equivale a QA funcional ou instalação física.
- Repositório público: não publicar chaves, backups privados ou conteúdo sem direitos de distribuição.
