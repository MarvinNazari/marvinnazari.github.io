*Version 1. Last updated 11 December 2026.*

Cadence keeps strength workouts in intervals.icu, with no server of its own. There are two places, described here so other tools can read and write them:

- A planned workout is Cadence's own JSON in the event's description.
- The sets you did are in intervals.icu's own `strength` on the activity, from Cadence 1.3 (on TestFlight since December 2026). Before that they were in a custom field, `CadenceStrength`, which is the only place Cadence 1.2 and older look.

The JSON Schema is at [wavio.co/cadence/strength-v1.schema.json](/cadence/strength-v1.schema.json). It covers Cadence's own JSON: `#/$defs/plan` for a planned workout and `#/$defs/done` for done sets in the older field. The schema itself accepts either. It doesn't cover intervals.icu's `strength`. For language models and scripts, this page is also plain Markdown at [strength-format.md](/cadence/strength-format.md), and the exercises are listed one per line at [exercises.txt](/exercises/exercises.txt).

## Planned workouts

A planned strength workout is a calendar event (or a workout in the library) of type `WeightTraining`. Its description is the workout's notes, then the plan as JSON inside an HTML comment:

```
Workout B. Keep the carries heavy.

<!-- cadence-strength: {"cadence":"strength","exercises":[…],"v":1} -->
```

- The JSON is on one line. Write `<` and `>` inside it as `\u003c` and `\u003e`, so a name or note can't close the comment.
- Cadence reads the last `cadence-strength` comment. Everything outside comments is the notes. Other comments are kept as they are.
- intervals.icu keeps the comment as written and makes no workout steps from it. Both the website and Cadence hide it, so you only see the notes.

To add one through the API, create the event as usual (`POST /api/v1/athlete/{id}/events`) with `"category": "WORKOUT"`, `"type": "WeightTraining"` and the description above.

## Done sets

Cadence saves the sets in `strength` on the activity. It belongs to intervals.icu ([API docs](https://intervals.icu/api-docs.html)), so other apps can write it too and the sets show on the website. Cadence shows sets from any app that writes it.

Write it with `PUT /api/v1/activity/{id}`, or with the activity when you create it (`POST /api/v1/athlete/{id}/activities/manual`):

```json
{
  "strength": {
    "exercises": [
      {
        "id": "trap-bar-deadlift",
        "name": "Deadlift (Trap Bar)",
        "measure": "weight_reps",
        "note": "Grip slipped on the last set.",
        "sets": [
          { "type": "warmup", "reps": 8, "kg": 40 },
          { "reps": 5, "kg": 60, "rpe": 7 },
          { "reps": 4, "kg": 60, "rpe": 9.5 }
        ]
      },
      {
        "id": "benchpress-dumbbells",
        "name": "Bench Press (Dumbbell)",
        "measure": "weight_reps",
        "implements": 2,
        "sets": [
          { "reps": 10, "kg": 20 },
          { "reps": 10, "kg": 20 }
        ]
      }
    ]
  }
}
```

The measures, set types, `per_side`, `implements`, `superset` and `note` mean the same as in Cadence's JSON below. What differs:

- There is no `cadence` or `v`, and `id` and `name` are directly on the exercise.
- `id` is the id in the [exercise list](/exercises/). intervals.icu fills in the muscles and category from it. Leave `id` out for an exercise that isn't in the list, and send its `name`.
- `external_id` on an exercise is its id in the app the sets came from.
- A set can have `rpe`.
- `start_at`, `done_at` and `rest_end_at` on a set are seconds from the activity's start.
- There is no `bodyweight`.

Good to know when writing it:

- A `PUT` replaces all the sets. To add some, read the activity first and send the old ones too. A `PUT` without `strength` leaves them alone.
- `{"strength": {}}` removes the sets. `null` does nothing.
- A `measure` other than the eight below gets the whole request refused.
- 100 exercises at most.
- intervals.icu works out `kg_lifted` from the sets, so there's no need to send it. It adds up weight × reps × `implements` for `weight_reps` sets, warm-ups included.

### The older field

Cadence 1.2 and older save the sets in a custom text activity field with the code `CadenceStrength` (it shows as Strength under Customize › Activity Fields on the website). Cadence 1.3 still reads it: when an activity has the field and no `strength`, it shows those sets and copies them to `strength`. It keeps the field up to date for athletes who have it, but no longer creates it, so newer athletes don't have one.

A new tool should write `strength`. Use the field for athletes still on Cadence 1.2, or when your tool can only write custom fields. Write one of them, not both. When an activity has both, Cadence shows `strength`.

The field's value is the same JSON as a plan, with a few differences:

- It holds only the sets that were done. An exercise with no done sets is left out.
- It has none of the plan's own keys: no `rest`, no `rep_range` and no `reps_max`. A set's `reps` is what was done.
- `bodyweight` is the athlete's weight in kilograms that Weight lifted counted bodyweight sets with. It's left out when no bodyweight set counted.
- Notes are what the athlete wrote while logging, not the plan's notes.
- A session logged live also says when things happened: `started_at` when it started, and on each set `done_at`, when it was ticked, and `rest_end_at`, when the rest after it ended. Both are seconds from `started_at`. Sets ticked within seconds of each other were ticked together, so their times don't say when each was done.

A plan has none of these keys: no `bodyweight`, `started_at`, `done_at` or `rest_end_at`. Done sets saved without times, as Mark done saves them, fit both shapes.

intervals.icu only keeps the field when the athlete has it, so a tool writing it should check for it first. `POST …/activities/manual` drops custom fields, so set it with a `PUT` on the activity afterwards.

## Cadence's JSON

This is the JSON of a plan, and of done sets in the older field. Keys marked plan only or done only belong to that shape, and its part of the schema refuses them in the other.

| Key | Type | |
| --- | --- | --- |
| `cadence` | `"strength"` | Required. |
| `v` | `1` | Required. The version. |
| `exercises` | array | Required. In the order they're done. |
| `bodyweight` | number | Done only, see above. |
| `started_at` | string | Done only, logged live: when the session started, ISO 8601 in UTC, such as `"2026-11-17T18:02:11Z"`. |

Each exercise:

| Key | Type | |
| --- | --- | --- |
| `exercise` | object | Required. `id` and `name`, see Exercises below. |
| `measure` | one of 8 | Required. What a set records: `weight_reps`, `assisted_reps`, `weighted_reps`, `reps`, `time`, `weight_time`, `distance_time` or `weight_distance`, see Measures below. |
| `sets` | array | Required. |
| `per_side` | `true` | Each side counts on its own: 8 reps is 8 a side. Leave it out otherwise. |
| `implements` | `2` | Two dumbbells, kettlebells or cable stacks at once. A set's `kg` is then one of them. Leave it out for one. |
| `rep_range` | `true` | Plan only. The reps are a range, `reps` to `reps_max`. Leave it out otherwise. |
| `rest` | integer | Plan only. Seconds of rest after each set. In a superset, after each round. None before a drop set, which follows straight away. |
| `superset` | string | A letter, starting at `"A"`. Exercises next to each other with the same letter are done in turn, one set of each per round. A drop set goes in the round of the set before it, straight after it. |
| `note` | string | Shown under the exercise. In a plan, a note for the athlete; in done sets, what the athlete wrote while logging. |

Each set:

| Key | Type | |
| --- | --- | --- |
| `type` | `"warmup"`, `"drop"`, `"failure"` | The kind of set; leave it out for a normal working set. `warmup` is a warm-up, not counted with the working sets. `drop` is a drop set: the weight dropped and done straight after the set before, without rest. `failure` is a set taken to failure. Drop sets and sets to failure are working sets. Only the types listed here; more may come, see Versions. |
| `reps` | integer | |
| `reps_max` | integer | Plan only. The top of a rep range. |
| `seconds` | integer | |
| `meters` | number | |
| `kg` | number | Always positive. The measure says whether it's lifted, added to the body or taken off it. |
| `done_at` | integer | Done only, logged live: seconds from `started_at` when the set was ticked. |
| `rest_end_at` | integer | Done only, logged live: seconds from `started_at` when the rest after the set ended, by its timer, Skip or the next set. Left out when no rest ran. |

Leave out a key rather than writing `null`.

## Measures

| Measure | A set has | For example |
| --- | --- | --- |
| `weight_reps` | `kg`, `reps` | Barbell squat |
| `assisted_reps` | `kg` taken off the body, `reps` | Assisted pull-up |
| `weighted_reps` | `kg` added to the body, `reps` | Weighted pull-up |
| `reps` | `reps` | Push-up |
| `time` | `seconds` | Plank |
| `weight_time` | `kg`, `seconds` | Weighted hold |
| `distance_time` | `meters`, `seconds` | Row |
| `weight_distance` | `kg`, `meters` | Farmer's carry |

## Exercises

Exercises are named by their id in the exercise list at [wavio.co/exercises](/exercises/) ([exercises.json](/exercises/exercises.json), CC BY-SA 4.0, built on [wger](https://wger.de)). Take `measure`, `per_side` and `implements` from the list's entry, so the plan reads the same without it. Look ids up there rather than making them from a name: they never change and are never reused, so some read differently from today's name. An id Cadence doesn't know is shown by its `name`, without a how-to or alternatives.

## Example

A plan: a warm-up and three sets of trap bar deadlifts with a 2½ minute rest, then dumbbell bench press and assisted pull-ups as a superset:

```json
{
  "cadence": "strength",
  "v": 1,
  "exercises": [
    {
      "exercise": {
        "id": "trap-bar-deadlift",
        "name": "Deadlift (Trap Bar)"
      },
      "measure": "weight_reps",
      "rest": 150,
      "note": "Bar close to the legs.",
      "sets": [
        { "type": "warmup", "reps": 8, "kg": 40 },
        { "reps": 5, "kg": 60 },
        { "reps": 5, "kg": 60 },
        { "reps": 5, "kg": 60 }
      ]
    },
    {
      "exercise": {
        "id": "benchpress-dumbbells",
        "name": "Bench Press (Dumbbell)"
      },
      "measure": "weight_reps",
      "implements": 2,
      "rep_range": true,
      "rest": 90,
      "superset": "A",
      "sets": [
        { "reps": 8, "reps_max": 10, "kg": 20 },
        { "reps": 8, "reps_max": 10, "kg": 20 }
      ]
    },
    {
      "exercise": {
        "id": "pull-ups-on-machine",
        "name": "Assisted Pull-Up (Machine)"
      },
      "measure": "assisted_reps",
      "superset": "A",
      "sets": [
        { "reps": 6, "kg": 28 },
        { "reps": 6, "kg": 28 }
      ]
    }
  ]
}
```

And done sets in the older field, from a session logged live, counted with a bodyweight of 69.9 kg: the deadlifts with the last set one rep short, then two sets of assisted pull-ups.

```json
{
  "cadence": "strength",
  "v": 1,
  "bodyweight": 69.9,
  "started_at": "2026-11-17T18:02:11Z",
  "exercises": [
    {
      "exercise": {
        "id": "trap-bar-deadlift",
        "name": "Deadlift (Trap Bar)"
      },
      "measure": "weight_reps",
      "note": "Grip slipped on the last set.",
      "sets": [
        { "type": "warmup", "reps": 8, "kg": 40, "done_at": 95, "rest_end_at": 180 },
        { "reps": 5, "kg": 60, "done_at": 262, "rest_end_at": 412 },
        { "reps": 5, "kg": 60, "done_at": 480, "rest_end_at": 630 },
        { "reps": 4, "kg": 60, "done_at": 701 }
      ]
    },
    {
      "exercise": {
        "id": "pull-ups-on-machine",
        "name": "Assisted Pull-Up (Machine)"
      },
      "measure": "assisted_reps",
      "sets": [
        { "reps": 6, "kg": 28, "done_at": 840, "rest_end_at": 930 },
        { "reps": 6, "kg": 28, "done_at": 1004 }
      ]
    }
  ]
}
```

## Writing a planned session

The steps a script or a language model follows to add a workout Cadence can show:

1. Pick each exercise from [exercises.txt](/exercises/exercises.txt): its id, name and measure, and `per_side` or `implements` where the line has them. Use only ids from the list.
2. Give each set the numbers its measure needs, in kilograms, seconds and metres.
3. Write the JSON on one line and check it against the plan in the [schema](/cadence/strength-v1.schema.json), `#/$defs/plan`. Write `<` and `>` as `\u003c` and `\u003e`.
4. Put it after the notes: `<!-- cadence-strength: {…} -->`.
5. Create the event with `"category": "WORKOUT"`, `"type": "WeightTraining"`, its date in `start_date_local`, a `name`, and that `description`.

The schema can also be given to a model as a tool's input or for structured output: point it at `#/$defs/plan`, which has no done keys for the model to fill in. Use a provider's non-strict mode: strict modes require every key and forbid others, and this format has optional keys and lets others be added.

## Versions

Cadence reads version 1 and will keep reading it.

Within version 1, new keys and new set types may be added. A writer uses only what this page and the schema list. The schema allows keys it doesn't know, so it won't catch a misspelt key; check the names against this page. A reader that doesn't know a key ignores it and keeps it when it saves, and one that doesn't know a set's `type` treats it as a working set and keeps the type (Cadence 1.2 and later). That way new set types can come without locking out an older Cadence, as drop sets and sets to failure did (Cadence reads them from 1.2).

A change that an older reader would get wrong gets a new `v`, for example a new measure or a change to what a number means. Cadence leaves a version it can't read untouched. Write version 1 as long as it can say what you need, so every Cadence can read it.

Questions or a format you'd like Cadence to read: [cadence@wavio.co](mailto:cadence@wavio.co).
