# Locus Ipse website design brief

Explore three homepage concepts for developers who already use coding
agents. Keep the example and copy consistent across concepts so we can
judge the design. Show each at 1440 and 390 pixels wide. Leave room to
change the wordmark, typefaces, palette and illustration style.

The visitor has a practical question. Three agents produced the right
files. Did they actually run in parallel, and did the next step wait for
all three? Make it easy to find the answer and inspect the evidence.

## First screen

**Agent work you can inspect, replay and verify.**

Centurion runs agent workflows and records each step. See which tasks
overlapped, what each agent produced and when the workflow continued.

- **Watch the run · 1 min 27 sec** opens the [Colours demo](https://locusipse.com/writing/colours/).
- **How Centurion works** opens the [introduction](https://locusipse.com/writing/centurion-overview/).

Pair the headline with a legible detail from the run. A developer should
be able to tell what happened before pressing play. Keep the navigation
compact on phones and keep “long-running” together if used.

## Tell the story of one run

1. **Order matters.** Two Codex sessions edited the same file. The first
   wrote `red`. The second appended `blue`. Explain how the recorded
   order and the final file were checked.
2. **Did the work overlap?** In a separate workflow, three sessions wrote
   `red`, `green` and `2` in separate directories. All three ran together
   for **9.525 seconds**. Show the shared interval and the point where the
   parent collected all three results. Label a schematic as such. Use
   recorded values for any time axis.
3. **What passed?** All ten checks passed across the two workflows.
   Explain that the files alone cannot establish concurrency. Let readers
   open the recording at **0:42** to inspect the runs in Explorer.

Use the [demo folder](../content/writing/colours/) for the video, poster,
captions and account of the checks. Offer playback on demand, preserve
captions and include the conclusion in text. Avoid autoplay.

## Help visitors choose a tool

Organize the page around tasks. These tools can be used independently
where appropriate. A developer can bring an existing specification.

| Visitor's task | Suggested copy | Next step |
|---|---|---|
| Define acceptance checks | Forma helps you write a reviewed Markdown specification. | Read the introduction |
| Hand off work | Planar records the owner, next step and related commits so another session can pick up the work. | [Get Planar](https://github.com/locusipse/planar#getting-started) |
| Run a workflow | Centurion runs Lua workflows and records the outcomes of model and tool calls. | Watch Colours |
| Investigate a run | Explorer shows the steps and recorded activity logs. | See the recording at 0:42 |

Explain replay on the Centurion page. It uses recorded results to check
workflow decisions without calling the model again. Comparing new model
runs across workflows remains a goal. Verify availability per tool before
offering downloads or describing source access.

Keep Projects, Writing and About reachable. Follow the homepage example
with the two published technical pieces. Remove filler posts from public
lists, feeds and tags when implementing. Replace the About placeholder
with an account of why the work exists. Keep existing article URLs.

## Three visual directions

- **Classical editorial.** Treat the run as a case study. Try a strong
  serif headline, marginal annotations and an engraved plate beside the
  evidence. The [ink](../assets/images/centurion-ink.webp) and
  [paper](../assets/images/centurion-paper.webp) masks are available.
- **Engineering instrument.** Give the execution timeline the most space.
  Align session names, outputs and checks on a common grid. Use a selected
  interval to explain concurrency. On a phone, stack the tracks with a
  shared scale and place the explanation underneath.
- **Contemporary Roman.** Try a restrained inscription for the wordmark,
  warm paper and a single vermilion accent. Pair a large, plainspoken
  question with an annotated Explorer detail. Reserve illustration for
  chapter openings.

## Choosing a direction

Show the first screen and the full page for each concept. Can a reader
explain what Centurion does, find the evidence of overlap and locate a
tool they can use today? Which design makes those tasks easiest on a
phone? Which feels recognizable with the logo covered?

Carry the selected direction into a Centurion page and a reading page.
Check light and dark themes, keyboard focus, reduced motion, readable
contrast and a 320-pixel viewport. Use labels as well as colour for
states. Keep the core story readable without JavaScript or video.
Build the chosen design in Hugo and update the [site spec](spec.md)
and [architecture](architecture.md) as the implementation changes.
