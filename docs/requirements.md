# Requirements: ShizuCode

## Overview
ShizuCode is an app for beginners to learn JavaScript and Python through short lessons done entirely by tapping. The MVP is an Android app in Portuguese (`pt-BR`) and English (`en`), with Spanish (`es`) planned for after the MVP, offering linear paths, exercises, hints, streak and account, plus a landing page with legal pages. It does not execute code. Launch is by February 2027, with one person developing.

**Priority:** Must ships at launch. Should comes right after. Could ships if there is time left. Won't is out of the MVP.

## Actors
- **Visitor:** uses the app without an account or visits the website.
- **Student:** has an account and saved progress.
- **Administrator:** creates and publishes content. At launch, does so through seed files.

## Functional Requirements (RF)
| ID | Feature | Requirement | Actor | Priority |
|---|---|---|---|---|
| RF01 | First lesson without sign-up | The system must allow the visitor to take the first lesson without an account | Visitor | Must |
| RF02 | First lesson without sign-up | The system must transfer the visitor's progress to the account they create | Visitor | Must |
| RF03 | SaaS basics | The system must allow the visitor to create an account with Google | Visitor | Must |
| RF04 | SaaS basics | The system must allow the visitor to create an account with email | Visitor | Must |
| RF05 | SaaS basics | The system must allow the student to sign in | Student | Must |
| RF06 | SaaS basics | The system must allow the student to sign out | Student | Must |
| RF07 | SaaS basics | The system must allow a student with an email account to recover access | Student | Must |
| RF08 | Saved progress | The system must save the student's progress at the end of each lesson | Student | Must |
| RF09 | Personal goal | The system must ask on entry why the person wants to learn | Visitor | Must |
| RF10 | Personal goal | The system must allow the student to choose the daily goal: light, normal or intense | Student | Must |
| RF11 | Paths | The system must allow the student to choose between JavaScript and Python | Student | Must |
| RF12 | Paths | The system must allow the student to switch paths without losing progress | Student | Must |
| RF13 | Paths | The system must show the units in order, marking the locked and completed ones | Student | Must |
| RF14 | Concept card | The system must show a concept card before the exercises about it | Student | Must |
| RF15 | Exercises | The system must allow the student to answer multiple-choice exercises | Student | Must |
| RF16 | Exercises | The system must allow the student to answer predict-the-output exercises | Student | Must |
| RF17 | Exercises | The system must allow the student to fill in blanks by choosing options | Student | Must |
| RF18 | Exercises | The system must allow the student to point out the bug in a code snippet | Student | Must |
| RF19 | Blocks | The system must allow the student to build code by tapping blocks | Student | Must |
| RF20 | Blocks | The system must allow the student to undo a block choice before confirming | Student | Must |
| RF21 | Match the pairs | The system must allow the student to match concepts to examples | Student | Could |
| RF22 | Grading | The system must report whether the answer is right after confirmation | Student | Must |
| RF23 | Explanation | The system must show why when the student gets it wrong | Student | Must |
| RF24 | Layered hints | The system must allow the student to ask for help in levels: hint, example and solution | Student | Must |
| RF25 | Streak and XP | The system must add XP when the student completes a lesson | Student | Must |
| RF26 | Streak and XP | The system must show the current streak and the day's goal | Student | Must |
| RF27 | Report exercise | The system must allow the student to report a problem in an exercise | Student | Must |
| RF28 | Failures | The system must warn when it cannot load a lesson and allow trying again | Student | Must |
| RF29 | Failures | The system must resend progress when the connection returns | Student | Should |
| RF30 | Account deletion | The system must allow the student to delete the account in the app | Student | Must |
| RF31 | Account deletion | The system must allow the student to request account deletion on the web | Student | Must |
| RF32 | Privacy | The system must record acceptance of the terms and the privacy policy | Visitor | Must |
| RF33 | Landing | The system must present the product on a page with a link to the Play Store | Visitor | Must |
| RF34 | Legal pages | The system must publish the terms of use and the privacy policy | Visitor | Must |
| RF35 | Content | The system must load content from seed files | Administrator | Must |
| RF36 | Content | The system must reject a seed with an invalid exercise, stating the error | Administrator | Must |
| RF37 | Metrics | The system must record lesson start and completion events | Student | Must |
| RF38 | Mistake review | The system must bring back wrongly answered exercises on following days | Student | Should |
| RF39 | Daily reminder | The system must allow the student to turn on a notification at a chosen time | Student | Should |
| RF40 | Minimal admin | The system must allow the administrator to create and edit units and exercises | Administrator | Should |
| RF41 | Minimal admin | The system must allow the administrator to order and publish content | Administrator | Should |
| RF42 | Minimal admin | The system must allow the administrator to see reported problems | Administrator | Should |
| RF43 | Project per unit | The system must allow the student to build a project at the end of the unit | Student | Should |
| RF44 | Post-MVP | The system will not have in the MVP an AI tutor, code execution, iOS, or lessons and account management on the web | Student | Won't |
| RF45 | Post-MVP | The system will not have in the MVP leagues, friends, duels, discussions, portfolio, achievements or certificates | Student | Won't |
| RF46 | Post-MVP | The system will not have in the MVP billing, a premium plan or a dashboard for schools | Student | Won't |
| RF47 | Post-MVP | The system will not have in the MVP the other ideas marked as Post-MVP in the features file | Student | Won't |

## Business Rules (RN)
| ID | Rule | Applies to |
|---|---|---|
| RN01 | Without an account, only the first lesson is available. Continuing requires sign-up `(assumption)` | RF01, RF02 |
| RN02 | A unit is only unlocked after the previous one in the same path is completed | RF13 |
| RN03 | Each path's progress is independent | RF11, RF12 |
| RN04 | Launch has 3 units per language (variables, conditionals and loops), with 5 lessons per unit and 8 exercises per lesson | RF13, RF35 |
| RN05 | A lesson is completed when all exercises have been answered correctly. Wrong ones return at the end of the lesson `(assumption)` | RF08, RF22 |
| RN06 | There are no lives and no limit on attempts | RF22 |
| RN07 | Completing a lesson is worth 10 XP, with a 5 XP bonus if there is no mistake. Redoing is worth 5 XP, once per lesson per day | RF25 |
| RN08 | Hint and example do not reduce XP. Seeing the solution removes the 5 XP bonus | RF24, RF25 |
| RN09 | The daily goal is measured in completed lessons: light 1, normal 2, intense 3 | RF10, RF26 |
| RN10 | The streak adds 1 per day with the goal met and resets on a missed day without a freeze | RF26 |
| RN11 | The student has 1 streak freeze per week, without accumulating `(assumption)` | RF26 |
| RN12 | The streak day follows the student's time zone | RF26 |
| RN13 | The same lesson submitted more than once does not duplicate XP | RF08, RF25, RF29 |
| RN14 | Only published content appears to the student | RF13, RF41 |
| RN15 | The minimum age is 13, informed by date of birth. How it is verified depends on legal validation | RF03, RF04, RF32 |
| RN16 | Account deletion erases personal data within 15 days, except for retention required by law | RF30, RF31 |
| RN17 | The whole MVP is free | RF46 |

## Non-Functional Requirements (RNF)
| ID | Category | Requirement | Metric / Criterion |
|---|---|---|---|
| RNF01 | Compatibility | Run on Android, on a React Native base that allows iOS later | Android 8 or higher (suggestion) |
| RNF02 | Performance | Open quickly on a modest device | Up to 3 s on a device with 3 GB of RAM (suggestion) |
| RNF03 | Performance | Respond to confirmation without a noticeable wait | Feedback within 300 ms (suggestion) |
| RNF04 | Performance | Fast API | 95% of requests within 500 ms (suggestion) |
| RNF05 | Availability | Available API | 99.5% per month (suggestion) |
| RNF06 | Availability | Protect data against loss | Daily backup, with restore tested before launch (suggestion) |
| RNF07 | Security | Transfer data only over an encrypted channel | HTTPS with TLS 1.2 or higher |
| RNF08 | Security | Protect credentials with Better Auth | Passwords with scrypt (Better Auth default), Argon2id or bcrypt. Tokens in the device's secure storage |
| RNF09 | Security | Validate input and authorization on the server | Every route validates the schema. No student accesses another's data, with an automated test |
| RNF10 | Security | Limit sign-in and recovery attempts | 5 per minute per IP and account (suggestion) |
| RNF11 | Security | Restrict the admin | Its own role and a record of who published and when |
| RNF12 | Privacy/LGPD | Collect the minimum | Only email, name and usage data. Each data item listed in the policy |
| RNF13 | Usability | Be accessible | TalkBack in the main flows, system font up to 200%, color never as the only signal |
| RNF14 | Usability | Use only touch in exercises | No exercise opens a keyboard. Touch targets of 48 dp or more |
| RNF15 | Usability | Have short lessons | Median completion between 3 and 5 minutes |
| RNF16 | Usability | Be clear for beginners in the MVP languages (`pt-BR` and `en`), with a base prepared for `es` | 4 out of 5 people complete the first lesson without help |
| RNF17 | Scalability | Support initial usage | 500 simultaneous students without breaking RNF04 (suggestion) |
| RNF18 | Maintainability | Separate content and XP and goal values from the app code | A new exercise of an existing type, or a change to XP and goal, does not require a new app version |
| RNF19 | Maintainability | Test grading, XP and streak | Automated tests for each exercise type and for RN10 to RN13 |
| RNF20 | Observability | Record errors and failures | Alert for API errors and app crash report. Crash-free sessions above 99% (suggestion) |

## Traceability
| Feature | RFs | RNs | RNFs |
|---|---|---|---|
| First lesson without sign-up | RF01, RF02 | RN01 | RNF16 |
| Account and progress | RF03 to RF08, RF29 | RN13, RN15 | RNF07 to RNF10 |
| Personal goal | RF09, RF10 | RN09 | RNF12 |
| Paths | RF11 to RF13 | RN02 to RN04, RN14 | RNF15 |
| Concept card | RF14 | RN14 | RNF16 |
| Exercises, blocks and pairs | RF15 to RF22 | RN05, RN06 | RNF03, RNF14, RNF19 |
| Explanation and hints | RF23, RF24 | RN08 | RNF16 |
| Streak and XP | RF25, RF26 | RN07 to RN13 | RNF19 |
| Report exercise | RF27, RF42 | | RNF09 |
| Failures | RF28, RF29 | RN13 | RNF04, RNF05, RNF20 |
| Account deletion and privacy | RF30 to RF32, RF34 | RN15, RN16 | RNF12 |
| Landing | RF33 | RN17 | |
| Content and admin | RF35, RF36, RF40, RF41 | RN04, RN14 | RNF11, RNF18 |
| Metrics | RF37 | | RNF12, RNF20 |
| Review, reminder and project | RF38, RF39, RF43 | | |
| Basic accessibility | | | RNF13 |
| Post-MVP | RF44 to RF47 | RN17 | |

## Open questions and assumptions
**Decide before building**
1. Validate with legal counsel the minimum age of 13 and how it is verified, considering LGPD and ECA Digital (RN15). The system also needs to block sign-up below the age.
2. Choose the email sending service for password recovery (RF07).

**Can be decided later**

3. How to confirm the identity of someone requesting deletion on the web (RF31).

**Approved initial values**
XP, daily goal, deletion deadline and content size (RN04, RN07 to RN09, RN16) are starting points, to be adjusted with closed-test data.

**Assumptions**
- Without an account, only the first lesson is available (RN01).
- The lesson ends when everything has been answered correctly (RN05).
- The freeze does not accumulate (RN11).
- The MVP requires internet. Offline mode is post-MVP.
- Layered hints are Must, because they are in the file's minimum cut.
- Sign-in with email and Google at launch, using Better Auth.
- Push, mistake review, projects and admin are Should, according to the schedule.

**Points to review in the features file**
- The risk and the hypothesis "blank-screen challenge" call for free writing, but the MVP is touch only. That test will have to be done outside the app.
- "Offline" appears as a premium item and also as a loose idea. Whether it will be paid is still undecided.
