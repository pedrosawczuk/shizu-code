# ShizuCode: formato dos exercícios

Base para o seed, o banco, a API e o app.

## Organização
Um arquivo JSON por lição e idioma: `content/<idioma>/<linguagem>/<unidade>/<lição>.json`, por exemplo `content/pt-br/python/03-loops/01.json` ou `content/en/python/03-loops/01.json`. No MVP os idiomas são `pt-br` e `en`, com `es` previsto para pós-MVP.

```json
{
  "id": "py-loops-01",
  "language": "python",
  "unit": "loops",
  "order": 1,
  "title": "O que é um for",
  "published": true,
  "concept": {
    "title": "Repetir sem copiar",
    "text": "O for repete um trecho uma vez para cada item.",
    "code": "for i in range(3):\n    print(i)"
  },
  "exercises": []
}
```

`language` é `javascript` ou `python`. `exercises` tem 8 itens (RN04), na ordem de exibição.

## Campos comuns a todo exercício
| Campo | Obrigatório | Descrição |
|---|---|---|
| `id` | Sim | Único e permanente, ex.: `py-loops-01-03`. Nunca reutilizar |
| `type` | Sim | `choice`, `output`, `blank`, `bug`, `blocks` ou `pairs` |
| `prompt` | Sim | Enunciado |
| `code` | Depende | Trecho mostrado ao aluno |
| `hint` | Sim | Primeiro nível de dica |
| `example` | Sim | Segundo nível |
| `explanation` | Sim | Mostrada ao errar e junto da solução (terceiro nível) |

A solução mostrada é gerada a partir da resposta certa. Não se escreve à parte.

## Tipos

### `choice`: múltipla escolha
```json
{
  "id": "js-loops-01-01",
  "type": "choice",
  "prompt": "O que um for faz?",
  "options": ["Guarda um valor", "Repete um trecho de código", "Toma uma decisão"],
  "answer": 1,
  "hint": "Pense em fazer algo várias vezes.",
  "example": "for (let i = 0; i < 3; i++) escreve algo 3 vezes.",
  "explanation": "O for repete um bloco enquanto a condição for verdadeira."
}
```

### `output`: prever a saída
```json
{
  "id": "py-loops-01-02",
  "type": "output",
  "prompt": "O que este código mostra?",
  "code": "for i in range(3):\n    print(i)",
  "options": ["1 2 3", "0 1 2", "0 1 2 3"],
  "answer": 1,
  "hint": "Em que número o range começa?",
  "example": "range(2) gera 0 e 1.",
  "explanation": "range(3) gera 0, 1 e 2. O 3 não entra."
}
```
`options` mostra as linhas da saída separadas por espaço quando couber.

### `blank`: completar a lacuna
A lacuna é `___`, uma por exercício.
```json
{
  "id": "js-loops-01-03",
  "type": "blank",
  "prompt": "Complete para mostrar 0, 1 e 2.",
  "code": "for (let i = 0; i ___ 3; i++) {\n  console.log(i);\n}",
  "options": ["<", "<=", ">"],
  "answer": 0,
  "hint": "O 3 não deve aparecer.",
  "example": "i < 2 mostra 0 e 1.",
  "explanation": "Com < o loop para antes de chegar a 3."
}
```

### `bug`: achar o bug
`answer` é o número da linha com erro, começando em 1.
```json
{
  "id": "py-loops-01-04",
  "type": "bug",
  "prompt": "Toque na linha com erro.",
  "code": "total = 0\nfor n in range(3)\n    total = total + n",
  "answer": 2,
  "hint": "Olhe o final das linhas.",
  "example": "if x > 0: termina com dois pontos.",
  "explanation": "A linha do for precisa terminar com dois pontos."
}
```

### `blocks`: montar com blocos
`answer` é a sequência certa. `distractors` são blocos que sobram. O app junta e embaralha.
```json
{
  "id": "py-loops-01-05",
  "type": "blocks",
  "prompt": "Monte o loop que passa pelos números de 0 a 4.",
  "answer": ["for", "i", "in", "range(5):"],
  "distractors": ["range(4):", "if"],
  "hint": "Comece pela palavra que repete.",
  "example": "for x in range(2):",
  "explanation": "A ordem é for, nome da variável, in e a sequência."
}
```
A correção compara o texto na ordem, então blocos repetidos funcionam.

### `pairs`: ligar os pares (Could)
```json
{
  "id": "js-loops-01-06",
  "type": "pairs",
  "prompt": "Ligue cada palavra ao que ela faz.",
  "pairs": [["for", "Repete"], ["if", "Decide"], ["let", "Guarda um valor"]],
  "hint": "Comece pela que você tem certeza.",
  "example": "return devolve um resultado.",
  "explanation": "for repete, if decide e let cria uma variável."
}
```
Os textos de cada lado não podem se repetir. Só implementar se sobrar tempo.

## Correção
| Tipo | Está certo quando |
|---|---|
| `choice`, `output`, `blank` | Índice escolhido é igual a `answer` (contagem começa em 0) |
| `bug` | Linha tocada é igual a `answer` |
| `blocks` | Sequência de textos é igual a `answer` |
| `pairs` | Todos os pares conferem |

- O app corrige no aparelho, sem esperar a rede.
- Exercício errado volta ao fim da lição (RN05).
- O app pode embaralhar `options`, mas compara pelo índice original.

## Envio do resultado
```json
{
  "attemptId": "uuid gerado no app",
  "lessonId": "py-loops-01",
  "mistakes": 2,
  "usedSolution": false,
  "finishedAt": "2027-01-10T20:15:00-03:00"
}
```
- O servidor calcula o XP (RN07, RN08). O app nunca envia XP.
- `attemptId` repetido não conta de novo (RN13).
- O servidor confia em `mistakes` e `usedSolution`. Isso basta sem ranking. Antes de criar ligas, a correção precisa passar para o servidor.

## Validação do seed (RF36)
O seed é recusado, com o arquivo e o `id` no erro, quando:
- falta campo obrigatório ou o `type` não existe;
- há `id` repetido;
- `answer` aponta para opção ou linha que não existe;
- `blank` não tem exatamente um `___`;
- `blocks` tem `answer` vazio;
- `pairs` tem texto repetido em um dos lados.
