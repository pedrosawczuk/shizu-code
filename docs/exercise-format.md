# ShizuCode: exercise format

Basis for the seed, the database, the API and the app. The JSON examples show `pt-br` lesson content.

## Organization
One JSON file per lesson and locale: `content/<locale>/<language>/<unit>/<lesson>.json`, for example `content/pt-br/python/03-loops/01.json` or `content/en/python/03-loops/01.json`. In the MVP the locales are `pt-br` and `en`, with `es` planned for after the MVP.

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

`language` is `javascript` or `python`. `exercises` has 8 items (RN04), in display order.

## Fields common to every exercise
| Field | Required | Description |
|---|---|---|
| `id` | Yes | Unique and permanent, e.g. `py-loops-01-03`. Never reuse |
| `type` | Yes | `choice`, `output`, `blank`, `bug`, `blocks` or `pairs` |
| `prompt` | Yes | Question text |
| `code` | Depends | Snippet shown to the student |
| `hint` | Yes | First level of help |
| `example` | Yes | Second level |
| `explanation` | Yes | Shown on a mistake and along with the solution (third level) |

The solution shown is generated from the right answer. It is not written separately.

## Types

### `choice`: multiple choice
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

### `output`: predict the output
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
`options` shows the output lines separated by spaces when they fit.

### `blank`: fill in the blank
The blank is `___`, one per exercise.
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

### `bug`: find the bug
`answer` is the number of the wrong line, starting at 1.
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

### `blocks`: build with blocks
`answer` is the right sequence. `distractors` are leftover blocks. The app joins and shuffles them.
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
Grading compares the text in order, so repeated blocks work.

### `pairs`: match the pairs (Could)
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
The texts on each side cannot repeat. Only implement if there is time left.

## Grading
| Type | It is right when |
|---|---|
| `choice`, `output`, `blank` | The chosen index equals `answer` (counting starts at 0) |
| `bug` | The tapped line equals `answer` |
| `blocks` | The sequence of texts equals `answer` |
| `pairs` | All pairs match |

- The app grades on the device, without waiting for the network.
- A wrong exercise returns at the end of the lesson (RN05).
- The app may shuffle `options`, but compares by the original index.

## Sending the result
```json
{
  "attemptId": "uuid gerado no app",
  "lessonId": "py-loops-01",
  "mistakes": 2,
  "usedSolution": false,
  "finishedAt": "2027-01-10T20:15:00-03:00"
}
```
- The server calculates XP (RN07, RN08). The app never sends XP.
- A repeated `attemptId` does not count again (RN13).
- The server trusts `mistakes` and `usedSolution`. That is enough without a ranking. Before creating leagues, grading has to move to the server.

## Seed validation (RF36)
The seed is rejected, with the file and the `id` in the error, when:
- a required field is missing or the `type` does not exist;
- there is a repeated `id`;
- `answer` points to an option or line that does not exist;
- `blank` does not have exactly one `___`;
- `blocks` has an empty `answer`;
- `pairs` has repeated text on one of the sides.
