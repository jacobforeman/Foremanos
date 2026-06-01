# Foreman Pulse Log

Every Claude Code session writes a pulse to this directory on completion.

## Purpose

Pulses are the activity record of what changed in the Foreman environment. They answer: what session ran, what was it trying to do, what did it actually do, what is still open.

## File naming

```
YYYY-MM-DD-session-NN.json
```

`NN` is a two-digit sequence number per day starting at 01.

## Schema

```json
{
  "session_id": "string — Claude session URL or hash",
  "date": "YYYY-MM-DD",
  "sequence": 1,
  "branch": "git branch this session worked on",
  "phase": "Foreman phase at time of session",
  "goal": "one sentence — what this session was trying to accomplish",
  "completed": ["list of things that were done"],
  "committed": ["list of files committed to the repo"],
  "blocked": ["list of things that could not be done and why"],
  "gaps_found": ["new gaps identified during this session"],
  "next": ["ordered list of what should happen in the next session"],
  "env": "mac-mini | cloud-sandbox"
}
```

## Reading the pulse log

Start with the most recent file. `next` from the last session is the starting point for the current one. `blocked` items persist until resolved and should be called out in the next session's pulse.
