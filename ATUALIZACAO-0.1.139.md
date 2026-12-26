# LAB 0.1.139 — Erro ao abrir e aviso de atualização

26/12/2026 · Base `main` em `ac83608` (LAB 0.1.138) · Aguardando avaliação.

## 1. Erro "Cannot read properties of undefined (reading 'hitchPose')"

O jogo não abria quando o save tinha arado ou semeadeira **engatados** no FABSE7 e ainda não tinha a posição da adubadora, que chegou na LAB 0.1.136. Ao abrir, o jogo procurava vaga para a adubadora e consultava o engate antes de ele existir. Afetava o Sandbox e a Carreira.

Agora a busca de vaga ignora o engate até ele existir. O save não se perdeu: o jogo só grava depois de abrir por completo.

## 2. Atualização

1. O jogo verifica se há versão nova ao abrir, ao voltar para a aba e a cada 2 minutos com a tela visível.
2. Se houver, aparece **Nova versão disponível**, com **Mais tarde** e **Atualizar agora**.
3. **Atualizar agora** salva a partida e recarrega no mesmo modo de jogo. Se não conseguir salvar, cancela e explica o motivo.
4. **Mais tarde** esconde o aviso dessa versão até recarregar ou verificar pelo menu.
5. **Verificar atualização** está no menu do mapa, em Jogo, e no menu de quem está a pé ou dirigindo. O próprio botão responde se já é a versão mais nova ou se faltou conexão.

O verificador (`update-001.js`) roda separado do jogo. Mesmo se o jogo não abrir, dá para receber a correção por ele.

## Verificação

396 testes de regras e os três roteiros de jogo passaram. O erro foi reproduzido antes da correção, e o mesmo save abre depois dela, no Sandbox e na Carreira. No navegador simulado foram conferidos o aviso, a recarga e a atualização com o jogo quebrado. Falta testar em Android.
