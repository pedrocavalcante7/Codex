# Codex — guia de continuidade

Aplicativo de fichas D&D 2024/5.5e, em português e inglês, para Android e web. Nome: Codex. Funcionalidades: criação guiada, multiclasse, atributos, perícias, HP/CA, magias, invocações, inventário, recursos, dados e avatar.

## Fluxo de trabalho
1. Ler AGENTS.md, este índice e os documentos relevantes à tarefa.
2. Conferir a versão real nos fontes e releases antes de editar; o resumo histórico 5.94 não garante a versão atual.
3. Fazer alterações pequenas e focadas; preservar dados e compatibilidade.
4. Executar QA relevante e registrar resultados reais, limitações e commit.
5. Entregar web e APK juntos quando houver mudança de produto, conforme AGENTS.md; documentação isolada não exige nova versão.
6. Atualizar CHANGELOG.md e TODO.md quando pertinente.

GitHub é a fonte de verdade. ChatGPT normal é o fluxo preferido; Work é opcional para tarefas complexas. Não depender de uma conversa longa. Ver ARCHITECTURE.md, DESIGN.md, CHANGELOG.md, TODO.md e RESUMO-TECNICO-5.94.md. Requisitos posteriores explícitos prevalecem sobre registros antigos.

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
