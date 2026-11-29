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
