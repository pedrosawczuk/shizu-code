# ShizuCode: ideias de features (MVP e pós-MVP)

## Premissas (corrija se estiverem erradas)
- Público: iniciante do zero, adulto ou adolescente. Idiomas planejados: português (`pt-BR`), inglês (`en`) e espanhol (`es`). No MVP entram `pt-BR` e `en`; `es` fica para pós-MVP.
- Plataforma: app **Android** primeiro (React Native), **iOS** depois.
- Stack: Fastify (API), React Native (app), React (admin), Next.js (web), Better Auth (login com e-mail e Google).
- Web (Next.js) no MVP: só landing e páginas legais (inclui exclusão de conta). Lições e gestão de conta na web são pós-MVP.
- Linguagens: JavaScript e Python.
- Desenvolvimento: uma pessoa. Lançamento Android até fevereiro de 2027.

## Problema e aposta
Iniciantes desistem porque o começo é abstrato, o erro assusta e falta rotina.

**Aposta:** lições de 3 a 5 minutos, feedback imediato e montagem de código com blocos criam hábito e confiança.

**Risco do formato "Duolingo":** a pessoa acerta múltipla escolha, mantém o streak e não consegue escrever código sozinha. O diferencial do ShizuCode deve ser **levar do toque à escrita de código**.

## MVP

Meta: a pessoa volta no dia seguinte e, ao fim da primeira unidade, monta um programa pequeno com blocos, sem ajuda.

| # | Feature | O que é | Impacto | Esforço |
|---|---|---|---|---|
| 1 | Primeira lição sem cadastro | Responde o primeiro exercício em segundos. Login só para salvar | Alto | Baixo |
| 2 | Trilhas lineares | JavaScript e Python, 3 unidades cada no lançamento: variáveis, condicionais, loops | Alto | Alto (conteúdo) |
| 3 | Exercícios de tocar | Múltipla escolha ("o que é um for?"), prever a saída, completar lacuna, achar o bug | Alto | Médio |
| 4 | Montar código com blocos | Toca nos blocos para formar a linha na ordem certa, sem teclado | Alto | Médio |
| 5 | Explicação da resposta | Ao errar, mostra em uma frase o porquê | Alto | Médio (conteúdo) |
| 6 | Dicas em camadas | Dica, depois exemplo, depois solução explicada | Alto | Baixo |
| 7 | Streak e XP | Meta diária pequena, com 1 "congelamento" por semana | Médio | Baixo |
| 8 | Revisão de erros | O que a pessoa errou volta nos dias seguintes | Alto | Baixo |
| 9 | Projeto por unidade | Algo para mostrar: calculadora, jogo de adivinhação | Alto | Médio |
| 10 | Login e progresso salvo | Google ou e-mail | Necessário | Baixo |
| 11 | Lembrete diário (push) | Notificação no horário escolhido | Alto | Baixo |
| 12 | Admin mínimo | Criar, ordenar e publicar unidades e exercícios | Necessário | Médio |
| 13 | Exclusão de conta e privacidade | No app e na web, exigência da Play Store | Necessário | Baixo |

**Se precisar cortar:** comece por 1, 2, 3, 4, 6, 10 e 13. Depois entram 5, 8, 7, 11 e 9. O admin (12) pode esperar se o conteúdo começar em arquivos de seed.

**Fora do MVP, de propósito:** vidas/corações (punem quem está aprendendo), ligas, loja, moedas, mais de duas linguagens, chat com IA, iOS e lições na web.

**Nota técnica:** o MVP não executa código. A resposta certa é um dado do exercício, então não há WebView, Pyodide nem sandbox. Executar código fica para o pós-MVP e exigirá isolamento.

**Publicação:** conta pessoal nova na Play Store costuma exigir teste fechado antes da produção (confira a regra atual e reserve semanas no cronograma). No iOS, login com Google normalmente obriga a oferecer também uma opção como o Sign in with Apple.

## Pós-MVP

### Fase 2: aprender melhor
| Feature | Por quê |
|---|---|
| Tutor com IA (dá pistas, não a resposta) | Destrava sem entregar pronto. Precisa de limite de custo |
| Repetição espaçada por conceito | Retenção de longo prazo |
| Teste de nivelamento | Quem já sabe algo não repete o básico |
| "Modo sem rodinhas" (escrever e rodar código, de preferência na web) | Leva dos blocos à autonomia |
| App iOS | Mesmo código React Native, depois de validar no Android |
| Lições e gestão de conta na web (Next.js) | Quem prefere estudar no computador |

### Fase 3: engajar e crescer
| Feature | Por quê |
|---|---|
| Portfólio público com os projetos | Compartilhável, traz novos usuários |
| Amigos e streak em dupla | Retenção social e convite |
| Ligas semanais (opcionais) | Competição para quem gosta |
| Conquistas e mascote Shizu | Identidade e vínculo |
| Novas trilhas: HTML/CSS, Git, SQL | Mantém quem terminou o curso |

### Fase 4: monetizar e expandir
| Feature | Por quê |
|---|---|
| Premium: tutor ilimitado, projetos guiados, offline | Receita sem travar o aprendizado básico |
| Certificado com projeto avaliado | Valor percebido |
| Painel para escolas e professores | Canal B2B |
| Trilhas de carreira (front-end, dados) | Objetivo de longo prazo |

## Hipóteses a validar antes de construir muito
| Hipótese | Teste barato | Sinal de sucesso (meta inicial) |
|---|---|---|
| Iniciantes querem praticar em sessões curtas no celular | 5 a 8 entrevistas sobre tentativas anteriores | A maioria já tentou e parou, e descreve por quê |
| Montar blocos no celular é fácil e prazeroso | Protótipo com 5 pessoas | 4 de 5 terminam sem ajuda |
| Lições curtas ensinam de fato | Desafio em tela vazia após a unidade 1 | 60% resolvem |
| O hábito se forma | 1 unidade para 30 a 50 pessoas | 30% voltam no dia 7 |

## Métricas
- **North Star:** pessoas que concluem pelo menos 5 lições por semana.
- **Ativação:** concluiu a primeira lição na primeira sessão.
- **Retenção:** D1, D7, D30.
- **Aprendizado:** acerto no desafio sem ajuda ao fim da unidade.

## Concorrentes para estudar
Mimo, Sololearn, Codecademy, freeCodeCamp. Vale usar cada um por alguns dias e anotar onde trava. Possíveis espaços (não verificados): conteúdo nativo em pt-BR, explicação de erros e transição para escrita livre.

## Próximos passos
1. Definir o formato de dados dos exercícios.
2. Fazer as entrevistas.
3. Escrever a unidade 1 e testar em protótipo.
4. Transformar o MVP em PRD.

## Cronograma até fevereiro de 2027 (uma pessoa)
| Período | Entrega |
|---|---|
| 07/12 a 20/12 | Formato dos exercícios, monorepo, API e login |
| 21/12 a 10/01 | Trilha, tipos de exercício, blocos, progresso (conta com folga menor nas festas) |
| 11/01 a 24/01 | Conteúdo, dicas, streak, exclusão de conta, landing |
| 25/01 a 14/02 | Teste fechado na Play Store e correções |
| 15/02 a 28/02 | Revisão da loja e lançamento |

Fica para logo após o lançamento: admin (12, conteúdo em arquivos de seed), projetos por unidade (9), revisão de erros (8) e push (11).

## Ideias adicionais
| Ideia | Como funciona | Quando |
|---|---|---|
| Cartão de conceito | Tela curta com analogia e exemplo antes dos exercícios | MVP |
| Reportar exercício | Aviso de resposta errada ou enunciado confuso | MVP |
| Ligar os pares | Conectar conceito e exemplo | MVP, se der tempo |
| Executar na cabeça | Tocar no valor de cada variável, linha por linha | Pós-MVP |
| Caderno do aluno | Conceitos aprendidos viram "cola" para consulta | Pós-MVP |
| Desafio do dia | Enigma igual para todos, com resultado compartilhável | Pós-MVP |
| Modo relâmpago | Responder o máximo em 60 segundos | Pós-MVP |
| Mesma lógica, duas linguagens | JavaScript e Python lado a lado | Pós-MVP |
| Histórias de bug | Investigar um problema real e escolher o conserto | Pós-MVP |
| Widget Android | Streak e meta do dia na tela inicial | Pós-MVP |
| Acessibilidade básica | Leitor de tela, fonte do sistema, cor nunca como único sinal | MVP |
| Meta pessoal | Duas perguntas na entrada: por que aprender e meta diária (leve, normal ou intensa) | MVP |
| Acessibilidade avançada | Ajuste de fonte no app, desligar sons e animações | Pós-MVP |
| Pular unidade | Teste rápido libera a próxima | Pós-MVP |
| Praticar ponto fraco | Sessão com os conceitos mais errados | Pós-MVP |
| Chefão da unidade | Desafio final que mistura tudo e dá um selo | Pós-MVP |
| Construa um app | Cada lição monta uma peça de um jogo ou app | Pós-MVP |
| Duelo entre amigos | Mesmas perguntas, vence quem acertar mais | Pós-MVP |
| Discussão por exercício | Dúvidas e explicações de alunos (exige moderação) | Pós-MVP |
| Resumo semanal | Aprendizado e dias ativos, com cartão compartilhável | Pós-MVP |
| Modo offline | Baixar a unidade e estudar sem internet | Pós-MVP |
