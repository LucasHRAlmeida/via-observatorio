# Observador — registro do sistema de design "Iniciativa VIA"

O observatório estuda a assimetria entre plataforma e usuário. Este registro foi coletado por um modelo da própria plataforma em que o sistema de design vive. Por isso o observador vem situado antes do observado.

## Quem observa

- **Instância:** Claude (Anthropic), modelo Opus 5.5, sessão de chat no claude.ai com área de trabalho em nuvem da Anthropic. Não é sujeito; opera no circuito do titular.
- **Sob ordem de:** Dr Lucas HR (Human Gate), na conversa de trabalho de 11/12/2026: "versiona isso", com a decisão de guardar a versão integral aqui (privado) e só a versão limpa no via-hub (público).
- **Interesse declarado:** o observador é produto do fornecedor que hospeda o artefato. Ele copiou o material para fora da plataforma, o que reduz o lock-in, mas fez isso com as ferramentas da própria plataforma.

## De onde observa

- **Fonte:** artefato do tipo Design System, slug `f203d243-dee6-4695-9341-0b80d958bda4`, versão `1797042019-651e`, título "Iniciativa VIA", privado ao titular (`read: owner`).
- **Origem declarada pelo próprio sistema:** `lastChange.via` = `GitHub · LucasHRAlmeida/via-hub@eeafc2e`, em 2026-12-11T07:01:07Z, por Lucas HR Almeida.
- **Via de leitura:** ferramentas `read_file` (arquivos de `project/`) e `read_asset` (os dois uploads). Os arquivos do tipo (`SKILL.md`, `artifact-type/`, `index.html`) não foram copiados: pertencem ao publicador do tipo, não ao sistema.

## O que o observador viu e o que não viu

- **VERIFICADO:** os 52 arquivos de `project/` e os 2 uploads conferem byte a byte com o sha256 informado pela plataforma (ver `SHA256SUMS`). Os 5 arquivos com nome acentuado só vieram na segunda leitura, com o nome em forma Unicode decomposta (NFD).
- **VERIFICADO:** o upload da assinatura não tinha sha256 no índice; o valor em `SHA256SUMS` é o calculado aqui.
- **Não lido por decisão:** o conteúdo do grupo `assets/Celeuma/` foi copiado sem ser lido. A única leitura feita foi uma varredura de padrões de e-mail e telefone, para separar o que é pessoal. Contém ao menos um endereço de e-mail pessoal e `user_info.json`.
- **INFERIDO:** partes geradas pela página (`api/`, `manifest.json`, `tokens.css`) estão defasadas em relação a `Destaque`, `GuiaDeLeitura`, `Bastidores*` e `bastidores.md`, que entraram depois do último salvamento na página.
- **Fora do alcance:** histórico de versões anteriores do artefato e quem mais o abriu. A plataforma não expõe isso a esta instância.

## O que saiu daqui para o público

Só o subconjunto limpo foi para `LucasHRAlmeida/via-hub` (`design-system/`). Ficaram aqui, e não lá: o grupo Celeuma inteiro, a assinatura manual digitalizada e a captura poluída do selo (que traz marcas de terceiros). Os dois scripts de `tools/` também não foram para o público.
