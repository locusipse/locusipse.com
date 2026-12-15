window.undoRun = {
  "note": "Replay R / P / Z. Confirm tick 3, square 3, running.",
  "rule": "accept \"Undo restores position and pause state while the tick advances once.\" id=\"undo.1\"",
  "commit": "12aac72cb9cc0c5f2df9e3a8cb95fbf04c402033",
  "before": {
    "run": "01a27b86-ea6b-7e63-9cc3-720472c892fb",
    "status": "failed",
    "checks": [
      "T1 order.1 PASS 1:2:P",
      "T2 order.1 PASS 1:2:P",
      "T3 order.2 PASS 1:2:P 2:2:P 3:2:G",
      "T4 order.2 PASS 1:3:G 2:3:P",
      "T5 replay.1 PASS 1:2:P 2:2:P 3:2:G 4:2:G",
      "T6 replay.1 PASS 1:1:G 2:4:G",
      "T7 undo.1 FAIL 1:3:G 1:2:G",
      "T8 undo.1 FAIL 1:3:G 2:3:P 2:3:G",
      "T9 undo.1 FAIL 1:2:P 2:3:G 2:2:P",
      "T10 undo.2 FAIL 1:3:G 1:2:G 2:2:G",
      "T11 undo.2 PASS 1:2:G",
      "T12 undo.2 FAIL 1:3:G 2:3:G 2:3:G",
      "7 of 12 passed"
    ]
  },
  "after": {
    "run": "01a27b87-05d5-7584-b6ee-a7725d171649",
    "status": "completed",
    "checks": [
      "T1 order.1 PASS 1:2:P",
      "T2 order.1 PASS 1:2:P",
      "T3 order.2 PASS 1:2:P 2:2:P 3:2:G",
      "T4 order.2 PASS 1:3:G 2:3:P",
      "T5 replay.1 PASS 1:2:P 2:2:P 3:2:G 4:2:G",
      "T6 replay.1 PASS 1:1:G 2:4:G",
      "T7 undo.1 PASS 1:3:G 2:2:G",
      "T8 undo.1 PASS 1:3:G 2:3:P 3:3:G",
      "T9 undo.1 PASS 1:2:P 2:3:G 3:2:P",
      "T10 undo.2 PASS 1:3:G 2:2:G 3:2:G",
      "T11 undo.2 PASS 1:2:G",
      "T12 undo.2 PASS 1:3:G 2:3:G 3:3:G",
      "12 of 12 passed"
    ]
  },
  "item": "#1 [done] Undo one tick without rewinding time",
  "centurion": "centurion 0.2.2\ncenturion-engine 0.1.0",
  "planar": "planar 0.1.0-native.8"
}
;
