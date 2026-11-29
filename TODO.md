# Pendências e validação

## Prioridade de continuidade
- [x] Identificar release atual: 6.02/221; APK completo 6.00/219; publicação Pages confirmada pelo workflow.
- [x] Confirmar fontes web e pipeline existente; assinatura funcionou no último build. Acesso direto ao backup privado não verificado.
- [x] Inspecionar workflow existente e últimos cinco resultados.
- [ ] Corrigir metadado web version.json e defaults manuais antigos em alteração futura.
- [ ] Avaliar QA automatizado antes de publicar; atualmente não roda no workflow de release.
- [ ] Validar instalação/atualização em Android físico e preservação de fichas (não comprovada no resumo 5.94).

## Revisões a confirmar (não são bugs reproduzidos nesta sessão)
- [ ] Regressão de posição dos quadros ao alterar inventário.
- [ ] Recolhimento de Spellcasting, legibilidade de fontes e busca de imagens, relatados em conversas anteriores; verificar se já resolvidos.
- [ ] Ajustes combinatórios de avatar: ombros, mãos, caudas, cabelos e expressões não humanas.

## Checklist de cada alteração funcional
- [ ] QA específico e regressões pertinentes; persistência e troca de ficha.
- [ ] Paridade Android/web; idioma e responsividade.
- [ ] APK: assinatura existente, versionCode, pacote, origem e assets; web: publicação no Site existente.
- [ ] Registrar resultado real e limitações no CHANGELOG; não marcar concluído sem evidência.
