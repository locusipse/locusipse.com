# Writing for Locus Ipse

Locus Ipse publishes technical accounts of its software. A reader should be
able to describe what a project does, how it works and the limits of its
results, even if they never install it. Leave the judgement of its usefulness
to the reader.

This guide governs public prose, including headings, descriptions, captions,
links and text in templates. The [visual style guide](style-guide.md) covers
composition, typography and illustrations.

## Begin with the subject

A project description identifies the software and describes an operation
in terms a reader can follow. An article may begin with an observation,
a design decision or a result that requires explanation. Give the reader
enough context to understand what is at stake before introducing related
projects.

Consider these possible openings.

### Centurion

> Centurion runs agent workflows written in Lua. The workflow specifies
> which operations depend on earlier results and which may proceed
> concurrently. Centurion Engine schedules those operations and stores
> the execution history in SQLite.
>
> During replay, the engine supplies the recorded results of earlier
> calls to models and tools. This allows the workflow’s decisions to be
> checked against the original run. A second invocation of the model
> might produce a different result. Replay leaves that question open.

### Forma

> Forma is a plugin for Claude Code and Codex. Authors use it to write
> and review specifications in Markdown. A specification describes the required
> behaviour and the checks by which a reviewer can assess an implementation.
> Forma retains earlier versions so that a reviewer can trace a requirement
> and its checks through successive revisions.

### Planar

> Planar maintains a ledger of work across development sessions. A task
> records its owner, the next action and the commits associated with it.
> A change may already have been committed while its review remains open.
> In that case the commit identifies the change, and the task records the
> outstanding review.

These examples illustrate the voice. Check the current project documentation
before using any description in a published page.

## Give an explanation the space it requires

There is no preferred word count. A paragraph earns its place by advancing
the account. Keep the intermediate step that makes a conclusion intelligible,
the alternative explanation that the evidence rules out, or the qualification
that changes how a result can be interpreted. Cut repeated promises,
announcements of what the next paragraph will say and conclusions that
merely restate the heading.

The Forma shopping-list example illustrates the difference. “A revised check
detects an ordering error” reports the outcome. The interesting part is how
the first check allowed the error to pass.

> The exporter must preserve the order in which entries were added. The
> first version of the check supplied `Tea` followed by `apples`. In UTF-8
> byte order, uppercase `T` precedes lowercase `a`. An exporter that sorted
> the entries therefore produced exactly the expected file.
>
> Replacing `Tea` with `tea` leaves the requirement unchanged. Lowercase
> `t` follows `a`, so the sorting exporter now writes `apples` first.
> The revised check distinguishes the two implementations.

If that passage crowds a layout, revise the layout or give the example its
own section. Keep the reasoning intact.

## State what the evidence permits

Distinguish a general property of the software from an observation about a
particular run. Identify the source of a measurement and describe what it
establishes. Keep a material limitation beside the claim it qualifies.

> In the parallel workflow recorded for Colours, the three sessions
> overlapped for 9.525 seconds. The interval begins when the last session
> starts and ends when the first finishes. The execution history also
> shows that the parent collected the results after all three sessions
> had finished. The same files could have been produced in sequence.

A schematic may explain the relationship between events. Label it as a
schematic. Identify footage from an earlier interface as such where the
reader encounters it. Separate design aims from implemented behaviour.
Give reasons for a design decision when there is a documented basis for
them. Avoid attributing motives to a project or its users.

## Use a formal, direct voice

- Name the actor. Distinguish the workflow author, the engine, the agent
  and the reviewer whenever their responsibilities differ. Define a term
  at its first consequential use.
- Use “we” when taking responsibility for a decision, an experiment or a
  limitation. Use “you” for instructions when it clarifies who acts.
  Avoid telling readers what they need, feel or ought to value.
- Prefer ordinary verbs such as “records”, “schedules” and “compares”.
  Avoid superlatives, promises of ease, manufactured urgency and claims
  of superiority. Formal prose can use plain words.
- Let the engravings carry the classical allusions. Keep technical terms
  consistent with the software, including the spelling of commands and
  interface labels.

## Make headings and links informative

Headings should form a useful table of contents when read in isolation.
Avoid “Why you need…”, “…and why it matters”, teaser questions and strings
of rhetorical questions. A genuine research question belongs where the
text gives a method and an answer. A documented rationale belongs alongside
the decision.

| Existing wording | Possible revision |
| --- | --- |
| Why we build these tools | The work of Locus Ipse |
| What difference does one letter make? | Insertion order and byte order |
| What passed? | Results of the ten checks |
| Get Forma | Forma on GitHub |

Name the actual destination. Use “Installation instructions” for a link
to those instructions and “Forma on GitHub” for the repository root.
Reserve commands for procedures and controls. A technical article may end
with its conclusion or an unresolved question.

## Review before publication

Read the opening without its illustration and the section headings without
their paragraphs. Can a reader identify the subject and follow the account?
Check each claim against the relevant public documentation, run record or
example. Read the longest passage again. If removing a sentence breaks the
reasoning, keep it. If the sentence merely asks for the reader’s approval,
remove it.
