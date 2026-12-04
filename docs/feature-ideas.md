# ShizuCode: feature ideas (MVP and post-MVP)

## Premises (correct them if wrong)
- Audience: beginner from zero, adult or teenager. Planned languages: Portuguese (`pt-BR`), English (`en`) and Spanish (`es`). The MVP includes `pt-BR` and `en`; `es` stays for after the MVP.
- Platform: **Android** app first (React Native), **iOS** later.
- Stack: Fastify (API), React Native (app), React (admin), Next.js (web), Better Auth (email and Google sign-in).
- Web (Next.js) in the MVP: only landing and legal pages (includes account deletion). Lessons and account management on the web are post-MVP.
- Programming languages: JavaScript and Python.
- Development: one person. Android launch by February 2027.

## Problem and bet
Beginners give up because the start is abstract, mistakes are scary and there is no routine.

**Bet:** 3 to 5 minute lessons, immediate feedback and building code with blocks create habit and confidence.

**Risk of the "Duolingo" format:** the person gets multiple choice right, keeps the streak and cannot write code on their own. ShizuCode's differentiator must be **taking people from tapping to writing code**.

## MVP

Goal: the person comes back the next day and, at the end of the first unit, builds a small program with blocks, without help.

| # | Feature | What it is | Impact | Effort |
|---|---|---|---|---|
| 1 | First lesson without sign-up | Answers the first exercise in seconds. Sign-in only to save | High | Low |
| 2 | Linear paths | JavaScript and Python, 3 units each at launch: variables, conditionals, loops | High | High (content) |
| 3 | Tapping exercises | Multiple choice ("what is a for?"), predict the output, fill in the blank, find the bug | High | Medium |
| 4 | Build code with blocks | Taps the blocks to form the line in the right order, no keyboard | High | Medium |
| 5 | Answer explanation | On a mistake, shows why in one sentence | High | Medium (content) |
| 6 | Layered hints | Hint, then example, then explained solution | High | Low |
| 7 | Streak and XP | Small daily goal, with 1 "freeze" per week | Medium | Low |
| 8 | Mistake review | What the person got wrong comes back on the following days | High | Low |
| 9 | Project per unit | Something to show: calculator, guessing game | High | Medium |
| 10 | Sign-in and saved progress | Google or email | Necessary | Low |
| 11 | Daily reminder (push) | Notification at the chosen time | High | Low |
| 12 | Minimal admin | Create, order and publish units and exercises | Necessary | Medium |
| 13 | Account deletion and privacy | In the app and on the web, a Play Store requirement | Necessary | Low |

**If something has to be cut:** start with 1, 2, 3, 4, 6, 10 and 13. Then come 5, 8, 7, 11 and 9. The admin (12) can wait if content starts in seed files.

**Out of the MVP, on purpose:** lives/hearts (they punish people who are learning), leagues, shop, coins, more than two programming languages, AI chat, iOS and lessons on the web.

**Technical note:** the MVP does not execute code. The right answer is data in the exercise, so there is no WebView, Pyodide or sandbox. Executing code is left for after the MVP and will require isolation.

**Publishing:** a new personal account on the Play Store usually requires a closed test before production (check the current rule and reserve weeks in the schedule). On iOS, Google sign-in normally requires also offering an option such as Sign in with Apple.

## Post-MVP

### Phase 2: learn better
| Feature | Why |
|---|---|
| AI tutor (gives clues, not the answer) | Unblocks without handing over the solution. Needs a cost limit |
| Spaced repetition by concept | Long-term retention |
| Placement test | Whoever already knows something does not repeat the basics |
| "Training wheels off mode" (write and run code, preferably on the web) | Takes people from blocks to autonomy |
| iOS app | Same React Native code, after validating on Android |
| Lessons and account management on the web (Next.js) | For those who prefer studying on a computer |

### Phase 3: engage and grow
| Feature | Why |
|---|---|
| Public portfolio with the projects | Shareable, brings new users |
| Friends and two-person streak | Social retention and invitations |
| Weekly leagues (optional) | Competition for those who like it |
| Achievements | Identity and bond |
| New paths: HTML/CSS, Git, SQL | Keeps those who finished the course |

### Phase 4: monetize and expand
| Feature | Why |
|---|---|
| Premium: unlimited tutor, guided projects, offline | Revenue without locking basic learning |
| Certificate with an assessed project | Perceived value |
| Dashboard for schools and teachers | B2B channel |
| Career paths (front-end, data) | Long-term objective |

## Hypotheses to validate before building much
| Hypothesis | Cheap test | Success signal (initial target) |
|---|---|---|
| Beginners want to practice in short sessions on the phone | 5 to 8 interviews about previous attempts | Most have already tried and stopped, and describe why |
| Building blocks on the phone is easy and enjoyable | Prototype with 5 people | 4 out of 5 finish without help |
| Short lessons actually teach | Blank-screen challenge after unit 1 | 60% solve it |
| The habit forms | 1 unit for 30 to 50 people | 30% return on day 7 |

## Metrics
- **North Star:** people who complete at least 5 lessons per week.
- **Activation:** completed the first lesson in the first session.
- **Retention:** D1, D7, D30.
- **Learning:** success in the unaided challenge at the end of the unit.

## Competitors to study
Mimo, Sololearn, Codecademy, freeCodeCamp. It is worth using each for a few days and noting where you get stuck. Possible openings (not verified): native pt-BR content, explanation of mistakes and the transition to free writing.

## Next steps
1. Define the exercise data format.
2. Run the interviews.
3. Write unit 1 and test it as a prototype.
4. Turn the MVP into a PRD.

## Schedule until February 2027 (one person)
| Period | Delivery |
|---|---|
| Dec 7 to Dec 20 | Exercise format, monorepo, API and sign-in |
| Dec 21 to Jan 10 | Path, exercise types, blocks, progress (with less slack over the holidays) |
| Jan 11 to Jan 24 | Content, hints, streak, account deletion, landing |
| Jan 25 to Feb 14 | Closed test on the Play Store and fixes |
| Feb 15 to Feb 28 | Store review and launch |

Left for right after launch: admin (12, content in seed files), projects per unit (9), mistake review (8) and push (11).

## Additional ideas
| Idea | How it works | When |
|---|---|---|
| Concept card | Short screen with an analogy and example before the exercises | MVP |
| Report exercise | Flag for a wrong answer or confusing question | MVP |
| Match the pairs | Connect concept and example | MVP, if there is time |
| Run it in your head | Tap the value of each variable, line by line | Post-MVP |
| Student notebook | Learned concepts become a "cheat sheet" for reference | Post-MVP |
| Challenge of the day | Same puzzle for everyone, with a shareable result | Post-MVP |
| Lightning mode | Answer as many as possible in 60 seconds | Post-MVP |
| Same logic, two languages | JavaScript and Python side by side | Post-MVP |
| Bug stories | Investigate a real problem and pick the fix | Post-MVP |
| Android widget | Streak and the day's goal on the home screen | Post-MVP |
| Basic accessibility | Screen reader, system font, color never as the only signal | MVP |
| Personal goal | Two questions on entry: why learn and daily goal (light, normal or intense) | MVP |
| Advanced accessibility | In-app font adjustment, turn off sounds and animations | Post-MVP |
| Skip unit | A quick test unlocks the next one | Post-MVP |
| Practice weak spot | Session with the most missed concepts | Post-MVP |
| Unit boss | Final challenge that mixes everything and gives a badge | Post-MVP |
| Build an app | Each lesson builds a piece of a game or app | Post-MVP |
| Duel between friends | Same questions, whoever gets more right wins | Post-MVP |
| Discussion per exercise | Questions and explanations from students (requires moderation) | Post-MVP |
| Weekly summary | Learning and active days, with a shareable card | Post-MVP |
| Offline mode | Download the unit and study without internet | Post-MVP |
