window.workflowRuns = {
  "temporary": {
    "id": "01a27afa-3279-7a62-82f4-0eb314de6749",
    "status": "completed",
    "fork": 6,
    "join": 309,
    "end": 311,
    "lanes": {
      "trace": {
        "id": "01a27afa-3281-778d-92f9-0ba141030e93",
        "attempts": [
          {
            "start": 18,
            "end": 295,
            "exit": 0,
            "output": "T5 replay.1 1:2:P 2:2:P 3:2:G 4:2:G\nT6 replay.1 1:1:G 2:4:G"
          }
        ],
        "status": "completed",
        "end": 301,
        "replay": "consistent"
      },
      "pause": {
        "id": "01a27afa-3281-778d-92f9-0b9fae78d9d8",
        "attempts": [
          {
            "start": 18,
            "end": 121,
            "exit": 75,
            "output": "Simulated fixture unavailable"
          },
          {
            "start": 125,
            "end": 297,
            "exit": 0,
            "output": "T3 order.2 1:2:P 2:2:P 3:2:G\nT4 order.2 1:3:G 2:3:P"
          }
        ],
        "status": "completed",
        "end": 302,
        "replay": "consistent"
      },
      "order": {
        "id": "01a27afa-3280-7f0e-b1cf-4a9db0900fb7",
        "attempts": [
          {
            "start": 17,
            "end": 305,
            "exit": 0,
            "output": "T1 order.1 1:2:P\nT2 order.1 1:2:P"
          }
        ],
        "status": "completed",
        "end": 308,
        "replay": "consistent"
      }
    },
    "replay": "consistent",
    "changed": "diverged"
  },
  "persistent": {
    "id": "01a27afa-3489-7364-af30-bf2241f88ffa",
    "status": "failed",
    "fork": 4,
    "join": 157,
    "end": 159,
    "lanes": {
      "trace": {
        "id": "01a27afa-3490-7560-a4dd-e4032332c085",
        "attempts": [
          {
            "start": 15,
            "end": 94,
            "exit": 0,
            "output": "T5 replay.1 1:2:P 2:2:P 3:2:G 4:2:G\nT6 replay.1 1:1:G 2:4:G"
          }
        ],
        "status": "completed",
        "end": 99,
        "replay": "consistent"
      },
      "pause": {
        "id": "01a27afa-348f-756e-8138-30df8dde8e60",
        "attempts": [
          {
            "start": 14,
            "end": 85,
            "exit": 75,
            "output": "Simulated fixture unavailable"
          },
          {
            "start": 90,
            "end": 152,
            "exit": 75,
            "output": "Simulated fixture unavailable"
          }
        ],
        "status": "failed",
        "end": 156,
        "replay": "consistent"
      },
      "order": {
        "id": "01a27afa-348e-732c-97c3-874f4e8c3653",
        "attempts": [
          {
            "start": 14,
            "end": 99,
            "exit": 0,
            "output": "T1 order.1 1:2:P\nT2 order.1 1:2:P"
          }
        ],
        "status": "completed",
        "end": 105,
        "replay": "consistent"
      }
    },
    "replay": "consistent",
    "changed": "diverged"
  },
  "clean": {
    "id": "01a27afa-35ff-7176-969d-fc1cd9d63330",
    "status": "completed",
    "fork": 4,
    "join": 100,
    "end": 102,
    "lanes": {
      "trace": {
        "id": "01a27afa-3606-7d58-92cc-ab899bf186f0",
        "attempts": [
          {
            "start": 16,
            "end": 94,
            "exit": 0,
            "output": "T5 replay.1 1:2:P 2:2:P 3:2:G 4:2:G\nT6 replay.1 1:1:G 2:4:G"
          }
        ],
        "status": "completed",
        "end": 99,
        "replay": "consistent"
      },
      "pause": {
        "id": "01a27afa-3605-71e1-8be1-e448efed9f77",
        "attempts": [
          {
            "start": 15,
            "end": 89,
            "exit": 0,
            "output": "T3 order.2 1:2:P 2:2:P 3:2:G\nT4 order.2 1:3:G 2:3:P"
          }
        ],
        "status": "completed",
        "end": 95,
        "replay": "consistent"
      },
      "order": {
        "id": "01a27afa-3605-71e1-8be1-e4461fa16443",
        "attempts": [
          {
            "start": 15,
            "end": 93,
            "exit": 0,
            "output": "T1 order.1 1:2:P\nT2 order.1 1:2:P"
          }
        ],
        "status": "completed",
        "end": 98,
        "replay": "consistent"
      }
    },
    "replay": "consistent",
    "changed": "diverged"
  }
}
;
