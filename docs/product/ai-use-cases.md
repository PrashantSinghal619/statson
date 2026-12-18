# Statson AI use cases

All 41 use cases are retained for exploration. The features, names, data requirements and suggested release order need further discussion.

Statson helps fans understand completed games, examine the past, look ahead to upcoming fixtures and play with sports data. The initial sports are football, cricket, basketball, tennis and Formula 1 (F1). Match and race information may arrive hours after the final result. Forecasts concern future sporting events and are presented without wagering, odds or financial incentives.

## 1. Understanding completed games

| Use case | Example fan experience | What AI adds |
| --- | --- | --- |
| **Match breakdown** | Find out how a football team won 3–2 despite trailing late. | Select consequential events from the match record and explain the sequence at an appropriate level of detail. |
| **Catch me up** | Return after a week and get a 60-second recap of followed teams and players. | Rank relevant matches, lineup changes, milestones and standings implications. Fans can choose a short or detailed recap. |
| **Turning points** | See the three most consequential overs, possessions, rallies or plays in a completed match. | Rank recorded events by their contribution to the observed score progression or change in a historical outcome model. |
| **Invisible contribution** | Discover the reserve whose basketball lineup won the crucial stretch, or the F1 pit crew whose quick stop helped a driver gain track position. | Search for contributions that headline stats may overlook and explain them using context, opportunity and sample size. |
| **Tactical decoder** | Understand how a football press, a cricket field placement or a tennis return pattern changed the match. | Interpret supported event sequences or licensed tracking data and translate them into a structured explanation. |
| **Stat detective** | Find an unusual combination, such as a team winning with fewer shots but a higher proportion of clear chances. | Explore patterns within a statistically defined comparison population and surface the most informative exceptions. |
| **Match importance** | Learn what a completed result means for the table, playoffs, qualification or a rivalry. | Choose the consequences that matter to the fan and explain the competition rules and calculated scenarios. |
| **Match report for you** | A new tennis fan reads a simple recap while a regular follows the detailed return and break-point analysis. | Adapt terminology, length, sport knowledge, language and spoiler preferences. |

## 2. History, discovery and cross-sport exploration

| Use case | Example fan experience | What AI adds |
| --- | --- | --- |
| **Match fingerprints** | “Find other games where the eventual winner recovered from a large deficit in the last quarter.” | Retrieve similar score trajectories, event sequences and context, then explain why each match was selected. |
| **Rivalry memory** | Revisit the past five meetings and discover the tactical or player matchup that repeatedly mattered. | Find repeated patterns, changes in personnel and comparable events across meetings. |
| **Historical lookalikes** | Find players whose early careers resembled a current breakout player's profile. | Match comparable ages, roles, opportunities and performance trajectories. |
| **Compare across sports** | Compare a tennis comeback from a set down with a basketball fourth-quarter comeback using historical rarity. | Explain sport-specific outcome definitions and convert each event into a comparable percentile or frequency. |
| **Record radar** | Discover whether a performance established or approached a personal, team or competition record. | Search contextual records and identify relevant milestones from complete historical coverage. |
| **Story trails** | Follow the chain from a season-opening loss to a later qualification or title decider. | Connect related results, players and changes in the table across a season. |

## 3. Predictions and scenarios

| Use case | Example fan experience | What AI adds |
| --- | --- | --- |
| **Next-match outlook** | See estimated win, draw and loss probabilities for an upcoming football fixture. | A calibrated model combines relevant historical performance, context and available pre-match information. |
| **Player and event probabilities** | Estimate the likelihood that a basketball player scores 20+ points, a batter reaches a fifty, a tennis player wins a set, or an F1 driver finishes on the podium. | Generate distributions of supported player or event outcomes with uncertainty and eligibility assumptions. |
| **Forecast explainer** | Understand why a forecast changed after a team's last match or confirmed squad announcement. | Show which input changes contributed to the new estimate and distinguish model estimates from observed facts. |
| **What-if sandbox** | Explore how an upcoming football forecast might change if a regular defender is absent, or how a different F1 pit-stop lap might affect a simulated race outcome. | Recalculate a conditional scenario using documented assumptions. A historical alternative is an explicitly hypothetical illustration. |
| **Season simulator** | Explore possible standings or qualification outcomes through the remaining scheduled matches. | Simulate fixtures and apply official competition rules, show outcome ranges and identify pivotal upcoming games. |
| **Prediction report card** | Look back at whether Statson estimated outcomes well over the last month. | Publish timestamped forecasts, outcomes, sample sizes, calibration and performance against simple baselines. |

## 4. Tally and generative UI

| Use case | Example fan experience | What AI adds |
| --- | --- | --- |
| **Ask Tally** | “Which team had the most shots on target in its last three matches?” | Understand the question, resolve teams, competition and time range, query supported stats and explain the answer with sources. |
| **On-demand charts** | Request a service-break chart for two tennis players or an F1 lap-time comparison across tyre stints. | Choose the query, filters, units and appropriate chart from a controlled component catalogue. |
| **Custom interactive comparisons** | “Compare this batter's powerplay and death-over performance, home and away.” | Compose a table or chart with editable parameters and drill-down to the underlying matches. |
| **Build my dashboard** | Create a persistent page for a favourite team's form, a player's recent performance and fixtures to follow. | Translate an instruction into a saved layout, supported data queries and update preferences. |
| **Conversational exploration** | “Only show away games. Add last season. Why does that point look different?” | Retain the active data context across follow-ups and update the view without making the user restate the filters. |
| **Explain this stat** | Tap expected goals, net rating or first-serve points won to learn what it measures and how to read it. | Provide a sport-aware explanation, formula and appropriate caveats in context. |
| **Shareable stat stories** | Turn a verified stat comparison into a clean social card with the match and source attached. | Choose an informative chart and concise headline, with a reusable accessible layout. |

## 5. Play, polls and community

| Use case | Example fan experience | What AI adds |
| --- | --- | --- |
| **Play the turning point** | Reveal a completed cricket match one over at a time, or guess the next strategic move in an F1 race before revealing what actually happened. | Select meaningful moments and plausible choices tied to the event record. |
| **Daily sports trivia** | Guess the football club or basketball player from progressively revealed stat clues. | Generate and verify questions from historical data, avoiding ambiguous answers. |
| **Adaptive challenge difficulty** | A new fan gets basic result questions. An expert gets unusual lineup or season questions. | Adjust question difficulty, hints, and sport mix based on prior answers. |
| **Make the case** | Vote for player of the match, then examine the evidence for each contender. | Build short arguments for multiple plausible choices and summarize recurring fan reasoning. |
| **Fan predictions** | Guess a result or event before a future game, then compare the guess with the completed result and Tally's forecast. | Select fair prediction questions; score fixed participation or accuracy points and explain the result. |
| **Streak quests** | Complete a daily quiz or a week-long challenge covering the five sports. | Personalize question selection and variety while keeping challenge rules and scoring stable. |
| **Sports literacy journey** | Learn a new sport by completing short puzzles drawn from finished matches. | Teach relevant rules and stats as the fan progresses through examples. |
| **Fan debate brief** | Read the strongest evidence for different interpretations of a match without scrolling through hundreds of comments. | Summarize recurring arguments, attribute factual claims to match data and preserve disagreements. |

## 6. Personal relevance and editorial operations

| Use case | Example fan or editorial experience | What AI adds |
| --- | --- | --- |
| **Your sports edition** | Receive a personalised daily or weekly digest of followed teams, players, competitions and interesting events. | Rank stories across sports by relevance, novelty and significance, with editable preferences. |
| **Spoiler-aware recap** | Hide a completed match's result while keeping a turning-point challenge available. | Generate result-free previews and maintain spoiler preferences across recap surfaces. |
| **Discover something worth catching up on** | Find an extraordinary comeback or exceptionally close match from a sport the fan rarely follows. | Recommend unusual performances with an explanation of their appeal. |
| **Data-quality assistant** | Flag suspect scores, duplicate fixtures, mismatched names or revisions before publishing. | Identify anomalies and likely matches across feeds, with validation against authoritative records. |
| **Insight editorial queue** | Review potential stories after the day's match feeds arrive. | Rank candidate insights by evidence strength, novelty and relevance. Low-confidence candidates can be reviewed before publication. |
| **Coverage gap detection** | Identify which competitions have insufficient event or historical records for certain features. | Classify available data and suppress expensive or unreliable analysis when required fields are missing. |

## The most interesting differentiators to investigate

- **The invisible contribution:** start with opportunity-adjusted stats and lineups rather than the points or goals leaderboard. Useful examples include cricket dot balls during a defense, basketball offensive rebounds in key possessions and F1 pit-stop performance during strategic battles.
- **Match fingerprints:** retrieve earlier games by how they unfolded, creating a discoverable archive that grows more valuable as coverage expands.
- **Stat detective:** surface unusual but verifiable combinations, supported by comparison size, timeframe and a meaningful denominator. Review candidates for coincidence and misleading cherry-picking before publishing.
- **Play the turning point:** make completed matches replayable as short challenges. This gives fans a reason to return even after they already know the final score.
- **Tally's analytical canvas:** supported natural-language queries produce useful visual components that can be modified, saved and revisited throughout a season.
- **Predict, then revisit:** timestamp an estimate, show the assumptions behind it and explain the observed outcome after the match. Fans can learn where their intuition and the model performed well over time.

These ideas are hypotheses about differentiation. A competitive review and fan tests can establish how distinctive and valuable they are.

## Data and verification

| Available data | Features that become feasible |
| --- | --- |
| Final score, fixture identity, participants, standings | Results queries, simple recaps, basic comparisons, basic historical trivia and table implications. |
| Historical team and player box scores | Form trends, statistical anomalies, player comparisons, record searches and baseline outcome forecasts. |
| Time-stamped event or play-by-play data | Turning points, match fingerprints, spoiler-free puzzles, game-state trajectories and event-specific analysis. |
| Lineups, substitutions, granular event or location data | Opportunity-adjusted contributions and more detailed tactical explanations. |
| Reliable historical and pre-match context | Backtested player and match forecasts, conditional scenarios and season simulations. |
| F1 race classifications, qualifying results, lap times, tyre stints, pit stops and available telemetry | Race evolution, driver and constructor comparisons, tyre strategy analysis, race and season forecasts, and race-specific trivia. |
| Explicit preferences, participation history and comments | Consented personalization, adaptive challenges and evidence-linked debate summaries. |

Use ordinary computation to produce official results, totals, standings, sport-specific metrics, scores and game rules. Use trained statistical models and historical validation for probabilities. Use language models for questions, synthesis, explanations and chart specifications. AI-generated claims should point to the recorded events or statistics that support them. Unsupported requests should produce a clear unavailable-data state. The chart renderer accepts known components and validated data specifications.

Useful evaluation measures include answer accuracy, source correctness and coverage, forecast calibration and proper scoring rules, quiz validity, chart-query agreement and the share of returning fans who choose to explore again.

## Suggested discovery sequence

1. Test post-match insight cards and Tally's data queries using a single well-covered competition. Establish whether fans find the extra analysis worth returning for.
2. Test interactive charts and one turning-point challenge. Measure repeated exploration and replay along with accuracy.
3. Add a simple, timestamped next-match probability baseline and compare it to historical outcomes before attempting deeper player or event forecasts.
4. Explore match fingerprints, invisible contributions, personalized recaps and fan challenges as the underlying data improves. These features may become more compelling with greater coverage.

Decide later whether Statson should lead with its analytical depth, its conversational interface, or its game-like experience. All three share the same match and event data.
