
## Estado verificado em 29/11/2026 — prevalece sobre o histórico 5.94

- Release atual 6.02 / código 221; release-request.json confirma. Próximo código deve ser >=222, após conferir releases.
- Último APK completo disponível: 6.00 / 219. 6.01 e 6.02 são pacotes de assets assinados, não APKs novos.
- Workflow .github/workflows/codex-release.yml dispara por alteração de release-request.json em main; publica release, manifesto assinado e GitHub Pages a partir de web-source/dist. Cinco últimas execuções concluídas com sucesso; build e deploy da 6.02 confirmados no run 46299468843.
- A partir da 6.09, o workflow publica o APK completo assinado como Codex.apk em cada release junto com o pacote do atualizador interno. Nos avisos de publicação, forneça o link direto do APK para Android. O link permanente é https://github.com/pedrocavalcante7/Codex/releases/latest/download/Codex.apk.
- Fontes Android: project/android-codice/assets; web: web-source/dist. Atualizar ambas quando pertinente. Preservar assinatura e whitelist. Secrets já funcionaram no pipeline; não tentar extrair seus valores.
- 6.01 adicionou Elfo do Mar; 6.02 ajustou proficiência em Percepção no recalc e wizard em ambas as plataformas. Validação funcional ainda não executada nesta auditoria.
- web-source/dist/version.json ainda informa 5.95-web.1: metadado desatualizado, não fonte confiável da versão atual. Defaults manuais do workflow também antigos (5.97/215).
- Workflow de release valida whitelist e empacotamento, mas não executa a suíte DOM de qa/. Sucesso de publicação não equivale a QA funcional ou instalação física.
- Repositório público: não publicar chaves, backups privados ou conteúdo sem direitos de distribuição.

---
# Códice do Aventureiro / Adventurer's Codex 5.80
Leia LEIA-PRIMEIRO.md e tools/build-codice-novo.py. A linha Android ativa é br.com.codice.aventureiro.novo, assinada com o backup separado Codice-Novo-assinatura-backup.json (Library libfile_dd07df089ee881918a5b80286a7ecdeb). O APK5.80/code198 atualiza Códice Novo5.79. Próximo code>=199. Não use a antiga assinatura indisponível. Preserve pacote novo, origem local, armazenamento e chave NOVA existente. Não gere outra chave. Android aceita apenas os 37 nomes existentes de assets: patch573 está anexado em spell-ui434.js. Não inclua chaves ou node_modules nos fontes. Não use agentes paralelos sem solicitação.
Sempre entregue web e APK juntos. Site appgprj_6af9aa52b5108191a5573582917356b4; não recrie. APK com link sandbox direto.
Android mantém índices 3/0/1/2, nesta ordem visual e de gestos. Personagem é primeiro/default. Preserve cache limitado de páginas572 e sua invalidação por save/render. Modo selecionável nas Configurações: navigation579=vertical ou tabs. Android usa tabs por padrão. Na web,580 força dashboard579()=true e grade responsiva lado a lado, sem abas nem seletor de navegação. dashboard579() determina o modo e substitui os antigos checks fixos de WEB573 no módulo573. Preserve a limpeza do grid ao voltar às abas e o cache limitado572. Preservar origem e fichas existentes.
Equipment manager é opt-in explícito: migration equipmentOptIn573 desativa uma vez. Seletor antigo permanece no DOM por dependências legadas, mas oculto; menu unificado usa botão de personagem.
Batch573 faz matching entre opções elegíveis de slots e aplica escolhas com um rebuild. Point-buy atualiza controles no lugar, posterga wapply170ms e descarrega pendências ao avançar/fechar; bônus a/b trocam ao colidir.
Avatar base está no spell-ui434 nativo e update571.js web; helpers573 fornecem cabelos/roupas/expressões/idade. Não substituir render base sem preservar novas propriedades. Hex deve ser lido explicitamente no Apply. Cores/nomes de usuário não passam por tradução textual.
Execute qa579.cjs, qa579-web.cjs, qa578.cjs, qa578-web.cjs, qa577.cjs, qa577-web.cjs, qa576.cjs, qa576-web.cjs, qa575.cjs, qa575-web.cjs, qa574.cjs, qa574-web.cjs, qa573.cjs, qa573-web.cjs e regressões relevantes; qa580.cjs, qa580-web.cjs, qa570.cjs e qa568.cjs. QA569 deve navegar para overview antes de procurar features, pois default mudou para Personagem. Não reintroduzir traduções globais duplicadas/timers em elementos ocultos.

5.79: coluna vertical usa display:contents nas seções e overview-side para que o gap de20px seja o único espaço entre quadros. Loop opt-in verticalLoop579 usa gesto novo no fim, scrollTo smooth, ignora diálogos e listas internas. As alterações de integração em update573.js são necessárias além do módulo579. A assinatura NOVA está disponível no backup separado.

5.80: mantenha os ids internos das etapas. Ordem visual=-1,0,1,2,3,4,6,5,7 (Spells antes de Skills and Features). invocationEditor558 agora é tabela; openInvocations580 faz seleção em conjunto, openInvocation580 reúne regras+escolhas+talento. Red+? marca pendências. choices580 armazena Tome/familiar/arma/movimento; grants570 preserva feats. Livro concede3truques+2rituais; Corrente concede Find Familiar; Lâmina gera ataque fonte pact580, removido ao retirar a invocação. Todas28 opções são visíveis com pré-requisitos, não ocultar Investment of the Chain Master. Novos diálogos usam tema580. Nome/logo e manifesto PWA em inglês são Adventurer's Codex.

5.81: versão/code199, próximo>=200. brand580 deve comparar aria-label antes de setAttribute para impedir ciclo infinito de tradução. Execute qa581-startup.cjs permitindo callbacks assíncronos.

5.82 user override: branding Codex in both languages and Android launcher. Only eligible Invocations appear; prerequisite changes remove invalid dependent draft selections. Twenty pixel shared panel gap; web independent masonry items, 1px rows, span measured height+20, no row gap; original wrappers display contents to preserve selectors. Gear-only feature button, editor inside settings. Inventory sort controls in settings, plus/gear/weight in title, no order arrows in rows. Native themed selectors must hide native select AND display fantasy-select. Preserve asynchronous branding guard. Native vertical must not add margins on top of parent gap. Next code>=201. Run qa582 and qa582-web, qa579, startup and persistence.

5.83: consulte LEIA-PRIMEIRO.md e docs/update583.js. Invocações individuais apenas no diálogo. Summary contém persistent-abilities471 no topo; render deve reintegrar após mountCharacter571. Arraste web via pointer events, ignorando controles, com chaves estáveis e armazenamento por ficha. Próximo versionCode >=202. Execute qa583 nativo e web. qa570 valida as barras dentro do diálogo de Invocações.

5.84: ver LEIA-PRIMEIRO.md e docs/update584.js. Hero contém summary, chave hero:0 preservada. Novo HP editor mantém seletores hp-current550/hp-temp550 e hp-control-amount560. Spell order445 aplicado após sorts legados e editável por grupos. Criador web estático com roda isolada. Execute qa584 Android/web e persistência. Próximo code>=203.

5.85: skill groups in two independent columns (0,1,3)/(4,5,2), retaining all six saves and18skills. Compact inline ability modifier, hide decorative SVG only in skill headers. Balanced summary/HP-AC row and coin wallet, equal Inventory/Features title, heart number translateY(-5px). Run qa585 plus qa584/persistence. Next code>=204.

5.86 user override: restore separate hero/abilities/HP panels. Core preparePanels583 via panelsBefore584; no unified class. Full panel-hidden469 takes precedence over grid. All panel titles26px, skills/saves700, same SVG+, inventory query/state filter saved per sheet without mutating items.20px gaps, web row-gap0 for1px masonry. Run qa586 and navigation/persistence; historic unification assertions superseded. Next code>=205.

5.87 user override: attributes inside session-header; hero remains separate. docs/update587.js owns integration. Preserve handlers and IDs, one masonry item session-header:0; hidden ruby crest retained for live HP updates. Run qa587 native/web and navigation/persistence. Next code>=206.

5.88: compact HP Panel, no Attributes/Coins headings. update588 wraps integrateReference587; keep aliases/current DOM handlers. Wallet shop static sixth column restored. CA number fitting; scoped readable Defense theme. Run qa588 native/web, navigation/startup and persistence. Next code>=207.

5.89: consultar docs/update589.js e continuidade. HP sem divisórias/headings/+temporário; wallet100% sem padding reservado. Drag450ms em listas, toque rápido detalhes, delete apenas settings com confirmação. Preservar grupos de magias, owners e stablekeys. QA589/drag e regressões. Próximo code>=208.

5.92: docs/update592.js owns explicit web grid placement, proficiency dots, invocation purple and dialog translations. Next code211. QA592 plus navigation/persistence. QA568 now selects name sort explicitly because default changed to level in590.

5.93: docs/update593.js persistent spatial layout supersedes592 automatic row packing and legacy drag. Keep fixed positions on content edits; scroll overflowing content instead of moving neighbors. Test real inventoryQuantity, free-space drop, save/reload. Native unaffected by spatial layout. Next212.


5.94/code212: 100 generated avatar assets integrated offline. Read RESUMO-TECNICO-5.94.md for current consolidated requirements, tests, limitations and rebuild instructions. docs/avatar-assets594.js and docs/update594.js replace avatarSvg571; options and portrait persistence preserved. Art extraction in tools/prepare_avatar594.py; install via tools/install_avatar594.py --web-dist PATH/dist. Web commit16b427649f592345882f54401b376170207b48b4, Site34 deployed. Next versionCode>=213. No physical Android install test.
