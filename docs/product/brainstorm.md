# Statson brainstorm

Working notes for product discovery. Every proposal here is open for discussion.

## First pass

**Candidate sports.** Football (soccer), cricket, basketball, tennis, and volleyball. This is a proposed lineup, with cricket included for its strength in South Asia. The first competition and target audience are open. [GWI global sports survey](https://www.gwi.com/blog/worlds-most-popular-sports?hs_amp=true) · [Nielsen Fan Insights](https://www.nielsen.com/news-center/2024/nielsen-sports-japan-report-ranking-the-popularity-of-17-sports-in-21-countries/)

**Chatbot name.** Tally. Use “Ask Tally” for plain-language questions about recorded results and stats.

1. **Catch me up.** Build a recap around the teams and players a fan follows. Show results since their last visit, recurring lineup changes, and the implications for standings. Link to each match or table.
2. **Play the turning point.** Give fans a spoiler-free decision from a finished game. Show the score, wickets, and batters with four overs left in a cricket match, then ask what happened next. Reveal the recorded sequence and explain the stakes. Let AI select the moment and write choices against the event record. This is the first feature I'd prototype for trivia and streaks.
3. **Make the case.** After a fan votes for player of the match, show a stats-backed case for each contender. If comments become available, surface recurring arguments alongside the event or stat that supports them. Let fans revisit their votes.

## Ideas to explore next

| Idea | What the fan gets | First test |
| --- | --- | --- |
| Match fingerprints | “Find me three games that unfolded like this.” Match games by score progression and event sequences, then explain where the parallels end. | Build a small set of candidate matches from a single competition and ask fans to pick the genuinely similar ones. |
| The invisible contribution | A case for a player whose contribution gets buried by the headline stats. In basketball, show how possessions changed during a reserve's stint, alongside lineup and opponent context. | Compare human-picked examples with AI-selected ones using the same data. Label associations and their sample sizes. |
| Rivalry memory | A comparison to the last few meetings, grounded in what changed. A football recap might show that a team finally stopped conceding from set pieces in the matchup. | Build a five-meeting history for one rivalry and let fans inspect the supporting events. |
| Chart requests you can keep | Turn a fan question into a saveable chart with editable filters. “Show every service break across the last five matches between these two players.” | Render requests through a catalog of chart components and supported stats. Every chart should show its filters, definitions, and source. |
| Prediction report card | A record of previous forecasts and how they performed once games finished. Show what the model knew when it published the forecast. | Backtest one simple probability forecast on past fixtures and compare it with a baseline using calibration and Brier score. |

## Questions for the next discussion

- Who should the first match page serve, a fan catching up quickly or a fan looking for deeper analysis?
- Which single competition has the final scores, event detail, historical depth, and usage rights to support an initial prototype?
- How much of a recap should someone see before they risk encountering a spoiler?
- Should the first streak reward daily participation, correct trivia answers, or both?
- What should Tally show when a requested stat is unavailable or an official result gets corrected?
- Which first experiment would justify more investment, repeat trivia play, repeat recap visits, or deeper use of match stats?
