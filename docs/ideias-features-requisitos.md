# Requisitos: ShizuCode

## Visão geral
ShizuCode é um app para iniciantes aprenderem JavaScript e Python com lições curtas, feitas só no toque. O MVP é um app Android em português (`pt-BR`) e inglês (`en`), com espanhol (`es`) previsto para pós-MVP, trazendo trilhas lineares, exercícios, dicas, streak e conta, além de uma landing com páginas legais. Ele não executa código. O lançamento é até fevereiro de 2027, com uma pessoa desenvolvendo.

**Prioridade:** Must entra no lançamento. Should vem logo depois. Could entra se sobrar tempo. Won't fica fora do MVP.

## Atores
- **Visitante:** usa o app sem conta ou acessa o site.
- **Aluno:** tem conta e progresso salvo.
- **Administrador:** cria e publica conteúdo. No lançamento, faz isso por arquivos de seed.

## Requisitos Funcionais (RF)
| ID | Feature | Requisito | Ator | Prioridade |
|---|---|---|---|---|
| RF01 | Primeira lição sem cadastro | O sistema deve permitir que o visitante faça a primeira lição sem conta | Visitante | Must |
| RF02 | Primeira lição sem cadastro | O sistema deve transferir o progresso do visitante para a conta criada | Visitante | Must |
| RF03 | Base do SaaS | O sistema deve permitir que o visitante crie conta com Google | Visitante | Must |
| RF04 | Base do SaaS | O sistema deve permitir que o visitante crie conta com e-mail | Visitante | Must |
| RF05 | Base do SaaS | O sistema deve permitir que o aluno entre na conta | Aluno | Must |
| RF06 | Base do SaaS | O sistema deve permitir que o aluno saia da conta | Aluno | Must |
| RF07 | Base do SaaS | O sistema deve permitir que o aluno com conta de e-mail recupere o acesso | Aluno | Must |
| RF08 | Progresso salvo | O sistema deve salvar o progresso do aluno ao fim de cada lição | Aluno | Must |
| RF09 | Meta pessoal | O sistema deve perguntar na entrada por que a pessoa quer aprender | Visitante | Must |
| RF10 | Meta pessoal | O sistema deve permitir que o aluno escolha a meta diária: leve, normal ou intensa | Aluno | Must |
| RF11 | Trilhas | O sistema deve permitir que o aluno escolha entre JavaScript e Python | Aluno | Must |
| RF12 | Trilhas | O sistema deve permitir que o aluno troque de trilha sem perder o progresso | Aluno | Must |
| RF13 | Trilhas | O sistema deve mostrar as unidades em ordem, indicando as bloqueadas e concluídas | Aluno | Must |
| RF14 | Cartão de conceito | O sistema deve mostrar um cartão de conceito antes dos exercícios sobre ele | Aluno | Must |
| RF15 | Exercícios | O sistema deve permitir que o aluno responda exercícios de múltipla escolha | Aluno | Must |
| RF16 | Exercícios | O sistema deve permitir que o aluno responda exercícios de prever a saída | Aluno | Must |
| RF17 | Exercícios | O sistema deve permitir que o aluno complete lacunas escolhendo opções | Aluno | Must |
| RF18 | Exercícios | O sistema deve permitir que o aluno aponte o bug em um trecho de código | Aluno | Must |
| RF19 | Blocos | O sistema deve permitir que o aluno monte código tocando em blocos | Aluno | Must |
| RF20 | Blocos | O sistema deve permitir que o aluno desfaça a escolha de um bloco antes de confirmar | Aluno | Must |
| RF21 | Ligar os pares | O sistema deve permitir que o aluno ligue conceitos a exemplos | Aluno | Could |
| RF22 | Correção | O sistema deve informar se a resposta está certa após a confirmação | Aluno | Must |
| RF23 | Explicação | O sistema deve mostrar o porquê quando o aluno errar | Aluno | Must |
| RF24 | Dicas em camadas | O sistema deve permitir que o aluno peça dicas em níveis: dica, exemplo e solução | Aluno | Must |
| RF25 | Streak e XP | O sistema deve somar XP quando o aluno concluir uma lição | Aluno | Must |
| RF26 | Streak e XP | O sistema deve mostrar o streak atual e a meta do dia | Aluno | Must |
| RF27 | Reportar exercício | O sistema deve permitir que o aluno reporte um problema em um exercício | Aluno | Must |
| RF28 | Falhas | O sistema deve avisar quando não conseguir carregar uma lição e permitir tentar de novo | Aluno | Must |
| RF29 | Falhas | O sistema deve reenviar o progresso quando a conexão voltar | Aluno | Should |
| RF30 | Exclusão de conta | O sistema deve permitir que o aluno exclua a conta pelo app | Aluno | Must |
| RF31 | Exclusão de conta | O sistema deve permitir que o aluno peça a exclusão da conta pela web | Aluno | Must |
| RF32 | Privacidade | O sistema deve registrar o aceite dos termos e da política de privacidade | Visitante | Must |
| RF33 | Landing | O sistema deve apresentar o produto em uma página com link para a Play Store | Visitante | Must |
| RF34 | Páginas legais | O sistema deve publicar os termos de uso e a política de privacidade | Visitante | Must |
| RF35 | Conteúdo | O sistema deve carregar o conteúdo a partir de arquivos de seed | Administrador | Must |
| RF36 | Conteúdo | O sistema deve recusar um seed com exercício inválido, indicando o erro | Administrador | Must |
| RF37 | Métricas | O sistema deve registrar eventos de início e conclusão de lição | Aluno | Must |
| RF38 | Revisão de erros | O sistema deve trazer de volta exercícios errados em dias seguintes | Aluno | Should |
| RF39 | Lembrete diário | O sistema deve permitir que o aluno ative uma notificação no horário escolhido | Aluno | Should |
| RF40 | Admin mínimo | O sistema deve permitir que o administrador crie e edite unidades e exercícios | Administrador | Should |
| RF41 | Admin mínimo | O sistema deve permitir que o administrador ordene e publique o conteúdo | Administrador | Should |
| RF42 | Admin mínimo | O sistema deve permitir que o administrador veja os problemas reportados | Administrador | Should |
| RF43 | Projeto por unidade | O sistema deve permitir que o aluno monte um projeto ao fim da unidade | Aluno | Should |
| RF44 | Pós-MVP | O sistema não terá no MVP tutor com IA, execução de código, iOS nem lições e gestão de conta na web | Aluno | Won't |
| RF45 | Pós-MVP | O sistema não terá no MVP ligas, amigos, duelos, discussões, portfólio, conquistas nem certificados | Aluno | Won't |
| RF46 | Pós-MVP | O sistema não terá no MVP cobrança, plano premium nem painel para escolas | Aluno | Won't |
| RF47 | Pós-MVP | O sistema não terá no MVP as demais ideias marcadas como Pós-MVP no arquivo de features | Aluno | Won't |

## Regras de Negócio (RN)
| ID | Regra | Aplica-se a |
|---|---|---|
| RN01 | Sem conta, só a primeira lição fica disponível. Continuar exige cadastro `(suposição)` | RF01, RF02 |
| RN02 | Uma unidade só é liberada depois que a anterior da mesma trilha for concluída | RF13 |
| RN03 | O progresso de cada trilha é independente | RF11, RF12 |
| RN04 | O lançamento tem 3 unidades por linguagem (variáveis, condicionais e loops), com 5 lições por unidade e 8 exercícios por lição | RF13, RF35 |
| RN05 | Uma lição é concluída quando todos os exercícios forem acertados. Os errados voltam ao fim da lição `(suposição)` | RF08, RF22 |
| RN06 | Não há vidas nem limite de tentativas | RF22 |
| RN07 | Concluir uma lição vale 10 XP, com bônus de 5 XP se não houver erro. Refazer vale 5 XP, uma vez por lição ao dia | RF25 |
| RN08 | Dica e exemplo não reduzem XP. Ver a solução retira o bônus de 5 XP | RF24, RF25 |
| RN09 | A meta diária é medida em lições concluídas: leve 1, normal 2, intensa 3 | RF10, RF26 |
| RN10 | O streak soma 1 por dia com meta cumprida e zera em dia perdido sem congelamento | RF26 |
| RN11 | O aluno tem 1 congelamento de streak por semana, sem acumular `(suposição)` | RF26 |
| RN12 | O dia do streak segue o fuso horário do aluno | RF26 |
| RN13 | A mesma lição enviada mais de uma vez não duplica XP | RF08, RF25, RF29 |
| RN14 | Só conteúdo publicado aparece para o aluno | RF13, RF41 |
| RN15 | A idade mínima é 13 anos, informada pela data de nascimento. A forma de verificação depende de validação jurídica | RF03, RF04, RF32 |
| RN16 | A exclusão da conta apaga os dados pessoais em até 15 dias, salvo retenção exigida por lei | RF30, RF31 |
| RN17 | Todo o MVP é gratuito | RF46 |

## Requisitos Não Funcionais (RNF)
| ID | Categoria | Requisito | Métrica / Critério |
|---|---|---|---|
| RNF01 | Compatibilidade | Rodar em Android, com base React Native que permita iOS depois | Android 8 ou superior (sugestão) |
| RNF02 | Desempenho | Abrir rápido em aparelho modesto | Até 3 s em aparelho com 3 GB de RAM (sugestão) |
| RNF03 | Desempenho | Responder à confirmação sem espera perceptível | Retorno em até 300 ms (sugestão) |
| RNF04 | Desempenho | API rápida | 95% das requisições em até 500 ms (sugestão) |
| RNF05 | Disponibilidade | API disponível | 99,5% ao mês (sugestão) |
| RNF06 | Disponibilidade | Proteger os dados contra perda | Backup diário, com restauração testada antes do lançamento (sugestão) |
| RNF07 | Segurança | Trafegar dados só por canal cifrado | HTTPS com TLS 1.2 ou superior |
| RNF08 | Segurança | Proteger credenciais com Better Auth | Senhas com scrypt (padrão do Better Auth), Argon2id ou bcrypt. Tokens em armazenamento seguro do aparelho |
| RNF09 | Segurança | Validar entradas e autorização no servidor | Toda rota valida o esquema. Nenhum aluno acessa dados de outro, com teste automatizado |
| RNF10 | Segurança | Limitar tentativas de login e recuperação | 5 por minuto por IP e conta (sugestão) |
| RNF11 | Segurança | Restringir o admin | Perfil próprio e registro de quem publicou e quando |
| RNF12 | Privacidade/LGPD | Coletar o mínimo | Só e-mail, nome e dados de uso. Cada dado listado na política |
| RNF13 | Usabilidade | Ser acessível | TalkBack nos fluxos principais, fonte do sistema até 200%, cor nunca como único sinal |
| RNF14 | Usabilidade | Usar só o toque nos exercícios | Nenhum exercício abre teclado. Alvos de toque de 48 dp ou mais |
| RNF15 | Usabilidade | Ter lições curtas | Mediana de conclusão entre 3 e 5 minutos |
| RNF16 | Usabilidade | Ser claro para iniciantes nos idiomas do MVP (`pt-BR` e `en`), com base preparada para `es` | 4 de 5 pessoas concluem a primeira lição sem ajuda |
| RNF17 | Escalabilidade | Suportar o uso inicial | 500 alunos simultâneos sem descumprir o RNF04 (sugestão) |
| RNF18 | Manutenibilidade | Separar conteúdo e valores de XP e meta do código do app | Novo exercício de tipo existente ou mudança de XP e meta não exige nova versão do app |
| RNF19 | Manutenibilidade | Testar a correção, o XP e o streak | Testes automatizados para cada tipo de exercício e para RN10 a RN13 |
| RNF20 | Observabilidade | Registrar erros e falhas | Alerta para erro da API e relatório de travamento do app. Sessões sem travamento acima de 99% (sugestão) |

## Rastreabilidade
| Feature | RFs | RNs | RNFs |
|---|---|---|---|
| Primeira lição sem cadastro | RF01, RF02 | RN01 | RNF16 |
| Conta e progresso | RF03 a RF08, RF29 | RN13, RN15 | RNF07 a RNF10 |
| Meta pessoal | RF09, RF10 | RN09 | RNF12 |
| Trilhas | RF11 a RF13 | RN02 a RN04, RN14 | RNF15 |
| Cartão de conceito | RF14 | RN14 | RNF16 |
| Exercícios, blocos e pares | RF15 a RF22 | RN05, RN06 | RNF03, RNF14, RNF19 |
| Explicação e dicas | RF23, RF24 | RN08 | RNF16 |
| Streak e XP | RF25, RF26 | RN07 a RN13 | RNF19 |
| Reportar exercício | RF27, RF42 | | RNF09 |
| Falhas | RF28, RF29 | RN13 | RNF04, RNF05, RNF20 |
| Exclusão de conta e privacidade | RF30 a RF32, RF34 | RN15, RN16 | RNF12 |
| Landing | RF33 | RN17 | |
| Conteúdo e admin | RF35, RF36, RF40, RF41 | RN04, RN14 | RNF11, RNF18 |
| Métricas | RF37 | | RNF12, RNF20 |
| Revisão, lembrete e projeto | RF38, RF39, RF43 | | |
| Acessibilidade básica | | | RNF13 |
| Pós-MVP | RF44 a RF47 | RN17 | |

## Dúvidas e suposições
**Decidir antes de construir**
1. Validar com o jurídico a idade mínima de 13 anos e a forma de verificação, considerando LGPD e ECA Digital (RN15). O sistema precisa também barrar o cadastro abaixo da idade.
2. Escolher o serviço de envio de e-mail para a recuperação de senha (RF07).

**Pode decidir depois**

3. Como confirmar a identidade de quem pede exclusão pela web (RF31).

**Valores iniciais aprovados**
XP, meta diária, prazo de exclusão e tamanho do conteúdo (RN04, RN07 a RN09, RN16) são pontos de partida, a ajustar com os dados do teste fechado.

**Suposições**
- Sem conta, só a primeira lição fica disponível (RN01).
- A lição termina quando tudo for acertado (RN05).
- O congelamento não acumula (RN11).
- O MVP exige internet. O modo offline é pós-MVP.
- Dicas em camadas são Must, porque estão no corte mínimo do arquivo.
- Login com e-mail e Google no lançamento, usando Better Auth.
- Push, revisão de erros, projetos e admin são Should, conforme o cronograma.

**Pontos a revisar no arquivo de features**
- O risco e a hipótese "desafio em tela vazia" pedem escrita livre, mas o MVP é só toque. Esse teste terá de ser feito fora do app.
- "Offline" aparece como item premium e também como ideia solta. Falta decidir se será pago.
