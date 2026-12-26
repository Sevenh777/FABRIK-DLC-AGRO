# Integração LAB 0.1.144 — FABRIK Agro

PR #3: integra o protótipo LAB 0.1.143 (V-01, mobilidade, superpulo e reset) à main LAB 0.1.141 (aspersor da Carreira, commit `6df9697`). A integração foi autorizada pelo proprietário após o teste em celular.

- Mantém o aspersor, receitas, rega e economia da Carreira.
- O MECA só nasce no Sandbox. A ferramenta V-01 e o reset verificam `isSandbox`; o estado de destruição e a lista de objetos eliminados são persistidos apenas no save Sandbox.
- Regressão na entrada da Carreira confirma que o MECA está ausente, tentativa de acesso direto é recusada, os campos de destruição do Sandbox não são gravados e a chave de save Sandbox permanece intacta.
- Cache e identificador da versão atualizados. Nenhum arquivo do FABRIK 2D ou FABRIK 3D original foi alterado.

A fase de integração não muda a aparência nem o comportamento do MECA aprovado: as mudanças adicionais são a resolução dos conflitos, o versionamento e o teste de isolamento.
