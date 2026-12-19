export const sports = ['Football', 'Cricket', 'Basketball', 'Tennis', 'F1'];

export const days = [
  { id: '2026-12-16', label: 'Wed, 16 Dec' },
  { id: '2026-12-17', label: 'Thu, 17 Dec' },
  { id: '2026-12-18', label: 'Fri, 18 Dec' },
];

export const latestDay = days.at(-1).id;

const northbridge = { name: 'Northbridge FC', short: 'NFC', color: 'green' };
const westport = { name: 'Westport City', short: 'WES', color: 'blue' };
const southbank = { name: 'Southbank United', short: 'SBU', color: 'orange' };
const team = (name, short, color) => ({ name, short, color });
const rao = team('Asha Rao', 'RAO', 'green');
const moretti = team('Luca Moretti', 'MOR', 'red');

export const matches = [
  {
    id: 'northbridge-westport', day: latestDay, sport: 'Football', league: 'Premier Division',
    venue: 'Northbridge Arena', home: northbridge, away: westport, score: ['3', '2'], winner: 0,
    title: 'Northbridge win it late',
    recap: 'Trailing 2–1 after the break, Northbridge scored twice in the final 18 minutes to claim all three points at home.',
    insight: 'The high press changed the game',
    evidence: 'Northbridge won the ball back seven times in the final third after the 65th minute, compared with two recoveries before it. One of those turnovers started the move for the winner.',
    stats: [['Possession', 54, 46, '%'], ['Shots', 17, 11], ['Shots on target', 7, 4], ['Expected goals', 2.64, 1.42], ['Final-third recoveries', 9, 5]],
    events: [['19′', 'Northbridge open the scoring', '1–0'], ['39′', 'Westport level before halftime', '1–1'], ['58′', 'Duarte puts Westport ahead', '1–2'], ['72′', 'Ito equalises from close range', '2–2'], ['88′', 'Khan scores the winner', '3–2']],
  },
  {
    id: 'harbour-deccan', day: latestDay, sport: 'Cricket', league: 'Metro T20 Cup', venue: 'Harbour Oval',
    home: team('Harbour Kings', 'HBK', 'orange'), away: team('Deccan Strikers', 'DCS', 'purple'), score: ['176/5', '169/8'], winner: 0,
    title: 'Harbour defend seven in a tense finish',
    recap: 'Harbour Kings defended 176 with two wickets in the final over, leaving Deccan seven runs short.',
    insight: 'The closing overs decided the chase', evidence: 'Deccan faced 13 dot balls in the last five overs. Harbour’s bowlers made them chase boundaries and took four wickets in that stretch.',
    stats: [['Runs', 176, 169], ['Wickets lost', 5, 8], ['Fours', 17, 14], ['Sixes', 6, 7], ['Dot balls faced', 37, 45]],
    events: [['20.0 ov', 'Harbour set a target of 177', '176/5'], ['15.0 ov', 'Deccan need 43 from 30 balls', '134/4'], ['20.0 ov', 'Harbour close it out', '169/8']],
  },
  {
    id: 'baywood-summit', day: latestDay, sport: 'Basketball', league: 'National Hoops League', venue: 'Baywood Forum',
    home: team('Baywood Breakers', 'BWB', 'gold'), away: team('Summit Wolves', 'SMW', 'blue'), score: ['112', '105'], winner: 0,
    title: 'Baywood’s bench makes the difference',
    recap: 'Baywood held Summit to 20 points in the fourth quarter after entering it tied at 85.',
    insight: 'Second chances sustained the late run', evidence: 'Baywood collected 14 offensive rebounds to Summit’s eight and turned them into 18 second-chance points.',
    stats: [['Points', 112, 105], ['Offensive rebounds', 14, 8], ['Second-chance points', 18, 9], ['Assists', 25, 22], ['Turnovers', 11, 13]],
    events: [['Q1', 'Summit lead after the first quarter', '26–29'], ['HT', 'Baywood take a narrow lead', '55–54'], ['Q3', 'The scores are tied going into the fourth', '85–85'], ['FT', 'Baywood close with a 27–20 quarter', '112–105']],
  },
  {
    id: 'santos-chen', day: latestDay, sport: 'Tennis', league: 'Winter Open', venue: 'Courtside Centre',
    home: team('Maya Santos', 'MS', 'pink'), away: team('Leah Chen', 'LC', 'green'), score: ['2', '1'], winner: 0,
    title: 'Santos takes the decider', recap: 'Maya Santos beat Leah Chen 7–5, 3–6, 6–2 to reach the Winter Open final.',
    insight: 'Santos attacked the second serve', evidence: 'Santos won 61% of points returning Chen’s second serve. She converted two break points in the deciding set.',
    stats: [['Sets', 2, 1], ['Games', 16, 13], ['Aces', 6, 4], ['Breaks won', 5, 3], ['First serves in', 67, 63, '%']],
    events: [['Set 1', 'Santos takes the opener', '7–5'], ['Set 2', 'Chen forces a deciding set', '3–6'], ['Set 3', 'Santos seals the match', '6–2']],
  },
  {
    id: 'harbour-grand-prix', day: latestDay, sport: 'F1', league: 'Harbour Grand Prix', venue: 'Harbour Street Circuit',
    home: rao, away: moretti, winner: 0,
    podium: [[rao, '1:32:15.480'], [moretti, '+4.806s'], [team('Theo Martin', 'MAR', 'blue'), '+11.293s']],
    title: 'Rao takes victory after an early pit stop', recap: 'Asha Rao started second and took the lead after an early tyre change, finishing 4.806 seconds clear of Luca Moretti.',
    insight: 'The undercut changed the race', evidence: 'Rao pitted five laps earlier than Moretti and gained track position during the pit-stop cycle. A 2.3-second tyre change helped reduce time lost in the pits.',
    stats: [['Grid position', 2, 1], ['Pit stops', 1, 1], ['Tyre change', 2.3, 2.8, 's'], ['Fastest lap', 91.284, 91.746, 's'], ['Laps led', 34, 24]],
    events: [['Lap 1', 'Moretti leads; Rao holds second', 'P1 MOR'], ['Lap 19', 'Rao makes her only pit stop', 'P4 RAO'], ['Lap 24', 'Moretti enters the pits', 'P1 MOR'], ['Lap 25', 'Rao leads after the pit-stop cycle', 'P1 RAO'], ['Lap 58', 'Rao crosses the finish line first', '+4.806s']],
  },
  {
    id: 'southbank-hillcrest', day: days[1].id, sport: 'Football', league: 'Premier Division', venue: 'Southbank Park',
    home: southbank, away: team('Hillcrest Rovers', 'HCR', 'red'), score: ['2', '0'], winner: 0,
    title: 'Southbank keep a clean sheet', recap: 'Southbank scored either side of halftime and held Hillcrest to two shots on target.',
    insight: 'Southbank protected the middle', evidence: 'Hillcrest took six of their eight shots from outside the penalty area.',
    stats: [['Possession', 49, 51, '%'], ['Shots', 12, 8], ['Shots on target', 5, 2], ['Expected goals', 1.71, 0.48]],
    events: [['28′', 'Southbank score from a corner', '1–0'], ['66′', 'Southbank double their lead', '2–0']],
  },
  {
    id: 'chen-morgan', day: days[0].id, sport: 'Tennis', league: 'Winter Open', venue: 'Courtside Centre',
    home: team('Leah Chen', 'LC', 'green'), away: team('Ella Morgan', 'EM', 'red'), score: ['2', '0'], winner: 0,
    title: 'Chen wins in straight sets', recap: 'Chen beat Morgan 6–4, 6–3 to advance.',
    insight: 'Chen held her serve under pressure', evidence: 'Chen saved five of six break points and converted four of her own.',
    stats: [['Sets', 2, 0], ['Games', 12, 7], ['Aces', 8, 3], ['Breaks won', 4, 1]],
    events: [['Set 1', 'Chen takes the opener', '6–4'], ['Set 2', 'Chen closes out the match in straight sets', '6–3']],
  },
];

export const featured = matches[0];

export const quiz = {
  question: 'What happened next at 72′?',
  context: 'Northbridge trail 2–1. An attack is building on the right.',
  choices: ['Ito equalised from close range', 'Westport scored on the counter', 'Northbridge won a penalty'],
  answer: 0,
  explanation: 'Ren Ito met a low cross at the near post to make it 2–2. Northbridge found the winner 16 minutes later.',
};

export const players = [
  { name: 'Ayaan Khan', case: 'Scored the winner and created three chances.' },
  { name: 'Ren Ito', case: 'Scored the equaliser and recovered the ball five times.' },
  { name: 'Leo Duarte', case: 'Put Westport ahead and completed four dribbles.' },
];

export const forecast = {
  home: northbridge, away: southbank, date: 'Tue, 22 Dec', league: 'Premier Division',
  probabilities: [49, 27, 24],
  evidence: 'The illustrative forecast weighs recent chance creation and home advantage. Southbank’s clean sheet and low chances conceded make this a close fixture.',
};

export const resultParticipants = (match) => match.podium
  ? match.podium.map(([driver, gap], index) => ({ team: driver, score: `P${index + 1}`, gap }))
  : [match.home, match.away].map((team, index) => ({ team, score: match.score[index] }));

export const scoreText = (match) => match.podium ? `P1 ${match.home.short}` : `${match.score[0]}–${match.score[1]}`;
export const eventName = (match) => match.podium ? match.league : `${match.home.name} vs ${match.away.name}`;
export const resultText = (match) => match.podium
  ? `${match.league}: ${match.podium.map(([driver, gap], index) => `P${index + 1} ${driver.name} (${gap})`).join(', ')}.`
  : `${match.home.name} ${scoreText(match)} ${match.away.name}.`;

console.assert(forecast.probabilities.reduce((sum, value) => sum + value, 0) === 100, 'Forecast outcomes must sum to 100%.');
console.assert(matches.every((match) => {
  if (match.podium) return match.podium.length === 3 && match.winner === 0 && match.podium[0][0] === match.home && match.podium[1][0] === match.away;
  const [home, away] = match.score.map((value) => Number.parseInt(value, 10));
  return home !== away && match.winner === Number(away > home);
}), 'Match winners must agree with the final scores.');
