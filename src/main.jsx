import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Activity, ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, CalendarDays,
  Check, ChevronLeft, ChevronRight, CircleDot, CircleHelp, Flame, Goal,
  Flag, LayoutGrid, Menu, Search, Send, Sparkles, TrendingUp, X,
} from 'lucide-react';
import '@fontsource-variable/dm-sans';
import '@fontsource/barlow-condensed/700.css';
import { days, eventName, featured, forecast, latestDay, matches, players, quiz, resultParticipants, resultText, scoreText, sports } from './matches';
import './styles.css';

const navigation = [
  ['Scores', LayoutGrid], ['Insights', Activity], ['Predictions', TrendingUp], ['Saved', Bookmark],
];
const sportIcons = { Football: Goal, Cricket: Activity, Basketball: CircleDot, Tennis: CircleDot, F1: Flag };
const teamStyles = { green: 'jade', blue: 'blue', purple: 'purple', orange: 'orange', gold: 'gold', pink: 'pink', red: 'red' };

function useStored(key, fallback) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(`statson:${key}`)) ?? fallback; } catch { return fallback; }
  });

  useEffect(() => {
    try { localStorage.setItem(`statson:${key}`, JSON.stringify(value)); } catch { /* storage unavailable */ }
  }, [key, value]);

  return [value, setValue];
}

function Crest({ team, large = false }) {
  return <span aria-hidden="true" className={`crest ${teamStyles[team.color]} ${large ? 'crest-large' : ''}`}><b>{team.short}</b></span>;
}

function Wordmark() {
  return <><span className="brand-mark" aria-hidden="true"><i /><i /><i /></span><span>Statson<span className="wordmark-period">.</span></span></>;
}

function Sidebar({ page, sport, display, setDisplay, onNavigate, onSport }) {
  return <>
    {display && <button type="button" className="mobile-scrim" aria-label="Close navigation" onClick={() => setDisplay(false)} />}
    <aside className={`sidebar ${display ? 'sidebar-open' : ''}`}>
      <button className="wordmark" onClick={() => onNavigate('Scores')} aria-label="Statson home"><Wordmark /></button>
      <nav aria-label="Main navigation">
        <span className="nav-caption">Explore</span>
        {navigation.map(([label, Icon]) => (
          <button key={label} className={page === label ? 'selected' : ''} aria-current={page === label ? 'page' : undefined} onClick={() => onNavigate(label)}><Icon size={18} />{label}</button>
        ))}
        <span className="nav-caption sports-caption">Sports</span>
        {sports.map((name) => {
          const Icon = sportIcons[name];
          return <button key={name} className={page === 'Scores' && sport === name ? 'sport-selected' : ''} onClick={() => onSport(name)}><Icon size={17} />{name}</button>;
        })}
      </nav>
      <div className="sidebar-foot"><span className="demo-dot" /> Prototype edition</div>
    </aside>
  </>;
}

function DayPicker({ day, onChange }) {
  const index = days.findIndex((item) => item.id === day);
  return <div className="day-picker" aria-label="Result date">
    <button className="icon-button" aria-label="Previous results day" disabled={index === 0} onClick={() => onChange(days[index - 1].id)}><ChevronLeft size={17} /></button>
    <label><CalendarDays size={15} /><select aria-label="Result date" value={day} onChange={(event) => onChange(event.target.value)}>{days.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
    <button className="icon-button" aria-label="Next results day" disabled={index === days.length - 1} onClick={() => onChange(days[index + 1].id)}><ChevronRight size={17} /></button>
  </div>;
}

function FeaturedMatch({ onOpen }) {
  return <section className="feature" aria-labelledby="feature-title">
    <div className="feature-content">
      <div className="feature-context"><span />Featured match · Football</div>
      <div className="feature-score" aria-label={`Final score ${scoreText(featured)}`}><Crest team={featured.home} large /><b>{featured.score[0]} <i>–</i> {featured.score[1]}</b><Crest team={featured.away} large /></div>
      <h2 id="feature-title">{featured.title}</h2>
      <p>{featured.home.name} vs {featured.away.name}</p>
      <button className="feature-button" onClick={() => onOpen(featured)}>Match centre <ArrowRight size={16} /></button>
    </div>
  </section>;
}

function MatchList({ items, saved, onOpen, onSave }) {
  if (!items.length) return <p className="empty-state">No matches to show here.</p>;

  return <div className="results-list">{items.map((match) => (
    <article key={match.id} className="result-row">
      <button className="result-main" onClick={() => onOpen(match)} aria-label={match.podium ? `${eventName(match)}, final podium` : `${match.home.name} versus ${match.away.name}, final ${scoreText(match)}`}>
        <span className="result-meta"><strong>{match.sport}</strong><small>{match.league}</small></span>
        <span className="result-teams">
          {resultParticipants(match).map(({ team, score }, index) => <span key={team.name} className={`result-team ${match.winner === index ? 'winner' : ''}`}><Crest team={team} /><span>{team.name}</span><b>{score}</b></span>)}
        </span>
        <span className="result-final">Final</span>
      </button>
      <button className={`icon-button result-save ${saved.includes(match.id) ? 'is-saved' : ''}`} aria-label={`${saved.includes(match.id) ? 'Unsave' : 'Save'} ${eventName(match)}`} aria-pressed={saved.includes(match.id)} onClick={() => onSave(match.id)}><Bookmark size={17} /></button>
      <button className="icon-button result-arrow" aria-label={`Open ${eventName(match)}`} onClick={() => onOpen(match)}><ChevronRight size={18} /></button>
    </article>
  ))}</div>;
}

function InsightCard({ onOpen }) {
  return <section className="panel insight-card" aria-labelledby="insight-heading">
    <div className="section-label"><Sparkles size={16} /> Match insight</div>
    <h2 id="insight-heading">{featured.insight}</h2>
    <p>After the 65th minute, Northbridge won the ball back seven times in the final third.</p>
    <div className="insight-figure"><b>7</b><span>Final-third recoveries<small>From 65′ to full time</small></span></div>
    <button className="text-button" onClick={() => onOpen(featured, 'Stats')}>See match stats <ArrowUpRight size={15} /></button>
  </section>;
}

function QuizCard({ choice, onPlay }) {
  return <section className="panel quiz-card" aria-labelledby="quiz-heading">
    <div className="section-label"><CircleHelp size={16} /> Turning point</div>
    <h2 id="quiz-heading">{quiz.question}</h2>
    <p>{quiz.context}</p>
    <div className="quiz-foot"><button className="quiz-button" onClick={onPlay}>{choice === null ? 'Play the moment' : 'See your answer'} <ArrowRight size={16} /></button><span aria-label={`Demo streak: ${choice === quiz.answer ? 1 : 0}`} className="streak"><Flame size={15} /> {choice === quiz.answer ? 1 : 0}</span></div>
  </section>;
}

function PredictionCard({ compact = false, onOpen }) {
  return <section className={`panel prediction ${compact ? 'prediction-compact' : ''}`} aria-label="Northbridge versus Southbank forecast">
    <div className="section-label"><TrendingUp size={17} /> {compact ? 'Next match' : 'Sample forecast'}</div>
    <h2>{forecast.home.name} vs {forecast.away.name}</h2>
    <p>{forecast.date} · {forecast.league}</p>
    <div className="probability-track" aria-hidden="true">{forecast.probabilities.map((value, index) => <span key={index} style={{ flex: value }} />)}</div>
    <div className="probability-labels">{forecast.probabilities.map((value, index) => <div key={index}><b>{value}%</b><small>{[forecast.home.short, 'Draw', forecast.away.short][index]}</small></div>)}</div>
    {compact ? <button className="text-button" onClick={onOpen}>View prediction <ArrowUpRight size={15} /></button> : <p className="forecast-note">{forecast.evidence}</p>}
  </section>;
}

function Modal({ children, title, onClose, drawer = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return <dialog ref={ref} aria-label={title} className={drawer ? 'dialog tally-drawer' : 'dialog'} onCancel={(event) => { event.preventDefault(); onClose(); }} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="dialog-inner">
      <header className="dialog-head"><h2>{title}</h2><button className="icon-button" aria-label="Close dialog" onClick={onClose}><X size={21} /></button></header>
      {children}
    </div>
  </dialog>;
}

function Comparison({ match, index = 0, onIndex, heading = 'Stat comparison' }) {
  const [label, home, away, suffix = ''] = match.stats[index];
  const max = suffix === '%' ? 100 : Math.max(home, away);

  return <section className="chart-block" aria-label={heading}>
    <div className="chart-head"><h3>{heading}</h3>{onIndex && <select aria-label="Chart metric" value={index} onChange={(event) => onIndex(Number(event.target.value))}>{match.stats.map(([name], statIndex) => <option key={name} value={statIndex}>{name}</option>)}</select>}</div>
    {!onIndex && <p>{label}</p>}
    {[home, away].map((value, teamIndex) => <div className="chart-row" key={teamIndex}>
      <span>{[match.home, match.away][teamIndex].name}</span><div aria-hidden="true" className="chart-track"><i style={{ width: `${max ? value / max * 100 : 0}%` }} /></div><b>{value}{suffix}</b>
    </div>)}
  </section>;
}

function MatchDetails({ match, tab, setTab, vote, onVote, onTally, isSaved, onSave }) {
  const [metric, setMetric] = useState(0);
  const tabs = ['Overview', 'Stats', 'Timeline', ...(match.id === featured.id ? ['Poll'] : [])];

  return <>
    <div className="detail-meta">{match.sport} · {match.league} · {match.venue}</div>
    <div className={`detail-score ${match.podium ? 'detail-podium' : ''}`}>
      {resultParticipants(match).map(({ team, score, gap }) => <div key={team.name} className="detail-team"><Crest team={team} large /><span>{team.name}</span><b>{score}</b>{gap && <small>{gap}</small>}</div>)}
    </div>
    <div className="detail-status">{match.podium ? 'Final · Podium' : `Final${match.sport === 'Tennis' ? ' · Sets' : ''}`}</div>
    <div className="detail-tabs" aria-label="Match information">{tabs.map((label) => <button key={label} aria-pressed={tab === label} onClick={() => setTab(label)}>{label}</button>)}</div>
    <div className="detail-content">
      {tab === 'Overview' && <><h3>{match.title}</h3><p>{match.recap}</p><h3>{match.insight}</h3><p>{match.evidence}</p></>}
      {tab === 'Stats' && <><Comparison match={match} index={metric} onIndex={setMetric} heading={match.podium ? 'Top two driver comparison' : 'Stat comparison'} /><ul className="stat-table">{match.stats.map(([label, home, away, suffix = '']) => <li key={label}><b>{home}{suffix}</b><span>{label}</span><b>{away}{suffix}</b></li>)}</ul></>}
      {tab === 'Timeline' && <ol className="event-list">{match.events.map(([time, title, score]) => <li key={time}><strong>{time}</strong><span>{title}</span><b>{score}</b></li>)}</ol>}
      {tab === 'Poll' && <><h3>Who was player of the match?</h3><p>{vote === null ? 'Cast your vote to see the case for each player.' : 'Your vote is saved. You can change it.'}</p><div className="poll-options">{players.map((player, index) => <button key={player.name} aria-pressed={vote === index} onClick={() => onVote(index)}><span><strong>{player.name}</strong>{vote !== null && <small>{player.case}</small>}</span>{vote === index && <Check size={17} />}</button>)}</div></>}
    </div>
    <div className="detail-actions"><button className="secondary-button" onClick={onSave} aria-pressed={isSaved}><Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />{isSaved ? 'Saved' : match.podium ? 'Save race' : 'Save match'}</button><button className="primary-button" onClick={() => onTally(match)}><Sparkles size={16} /> Ask Tally</button></div>
  </>;
}

function QuizDialog({ choice, onChoice }) {
  return <div className="quiz-dialog"><p>{quiz.context}</p><h3>{quiz.question}</h3><div className="poll-options">{quiz.choices.map((option, index) => <button key={option} disabled={choice !== null} aria-pressed={choice === index} className={choice !== null && index === quiz.answer ? 'correct-choice' : undefined} onClick={() => onChoice(index)}>{option}{choice !== null && index === quiz.answer && <Check size={17} />}</button>)}</div>{choice !== null && <div className="quiz-answer" role="status"><b>{choice === quiz.answer ? 'You called it!' : 'The equaliser was next.'}</b><p>{quiz.explanation}</p></div>}</div>;
}

function answerQuestion(question, context) {
  const prompt = question.toLowerCase();
  const race = matches.find((match) => match.podium && (prompt.includes(match.league.toLowerCase()) || /\bf1\b|formula 1|grand prix/.test(prompt)));
  const named = race ?? matches.find((match) => resultParticipants(match).some(({ team }) => prompt.includes(team.name.toLowerCase()) || prompt.includes(team.name.split(' ')[0].toLowerCase())));
  const match = !race && context && resultParticipants(context).some(({ team }) => prompt.includes(team.name.toLowerCase())) ? context : named ?? context;
  if (match?.podium && /forecast|predict|next race|chance to win/.test(prompt)) return { text: 'The demo contains completed F1 race data. There is no upcoming F1 forecast available.' };
  if (/forecast|predict|next match|chance to win/.test(prompt)) return { text: `Sample forecast for ${forecast.home.name} vs ${forecast.away.name} on ${forecast.date}: ${forecast.probabilities[0]}% home win, ${forecast.probabilities[1]}% draw and ${forecast.probabilities[2]}% away win. ${forecast.evidence}` };
  if (/catch me up|all results|daily recap/.test(prompt)) return { text: matches.filter((item) => item.day === latestDay).map((item) => `${item.sport}: ${resultText(item)}`).join('\n') };
  if (match) {
    const requested = match.stats.reduce((best, [label], index) => {
      return prompt.includes(label.toLowerCase()) && (best === -1 || label.length > match.stats[best][0].length) ? index : best;
    }, -1);
    if (/chart|graph|plot|compare|comparison/.test(prompt) || requested >= 0) {
      if (requested < 0 && !/compare|^(chart|graph|plot|show me a chart|show a chart)[?.! ]*$/.test(prompt)) {
        return { text: `I can chart these stats for this match: ${match.stats.map(([label]) => label.toLowerCase()).join(', ')}.`, match };
      }
      const index = requested >= 0 ? requested : 0;
      const [label, home, away, suffix = ''] = match.stats[index];
      return { text: `${label} in ${match.home.name} vs ${match.away.name}: ${home}${suffix} to ${away}${suffix}.`, match, index };
    }
    if (/why|turning|insight|changed|what happened/.test(prompt)) return { text: `${match.insight}. ${match.evidence}`, match };
    if (/score|result|podium|who won|recap|summari[sz]e/.test(prompt) || named) return { text: `${resultText(match)} ${match.recap}`, match };
  }
  return { text: 'Try a match name plus “result”, “turning point”, or “chart”. I can also recap the latest demo results or show the sample forecast.' };
}

function Tally({ context, onOpen }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const log = useRef(null);
  const suggestions = context ? [context.podium ? 'What changed the race?' : 'What changed the game?', `Chart ${context.stats[0][0].toLowerCase()}`, context.podium ? 'Show the podium' : 'Show the final score'] : ['Catch me up', 'Chart Northbridge possession', 'Show the next match forecast'];

  function ask(question) {
    const value = question.trim();
    if (!value) return;
    setMessages((previous) => [...previous, { question: value, response: answerQuestion(value, context) }]);
    setInput('');
  }

  useEffect(() => { log.current.scrollTop = log.current.scrollHeight; }, [messages]);

  return <>
    <div className="tally-context"><Sparkles size={17} />{context ? eventName(context) : 'All sports'}<span>Demo</span></div>
    <div className="tally-log" role="log" aria-label="Tally conversation" aria-live="polite" ref={log}>
      <p className="tally-message">Ask about a completed game, compare stats, or see a sample forecast.</p>
      {messages.map(({ question, response }, index) => <div className="tally-exchange" key={index}>
        <p className="user-message">{question}</p><div className="tally-message"><p>{response.text}</p>{response.index !== undefined && <Comparison match={response.match} index={response.index} heading="Requested chart" />}{response.match && <button className="text-button" onClick={() => onOpen(response.match)}>{response.match.podium ? 'Open race' : 'Open match'} <ArrowUpRight size={14} /></button>}</div>
      </div>)}
    </div>
    <div className="tally-suggestions">{suggestions.map((suggestion) => <button key={suggestion} onClick={() => ask(suggestion)}>{suggestion}</button>)}</div>
    <form className="tally-form" onSubmit={(event) => { event.preventDefault(); ask(input); }}><input aria-label="Ask Tally a question" placeholder="Ask about a match…" value={input} maxLength={250} onChange={(event) => setInput(event.target.value)} /><button className="primary-button" aria-label="Send question" disabled={!input.trim()}><Send size={17} /></button></form>
  </>;
}

function SearchMatches({ onOpen }) {
  const [query, setQuery] = useState('');
  const search = query.trim().toLowerCase();
  const results = search ? matches.filter((match) => [match.sport, match.league, ...(match.podium ? ['Formula 1'] : []), ...resultParticipants(match).map(({ team }) => team.name)].join(' ').toLowerCase().includes(search)) : matches.slice(0, 5);

  return <div className="search-content"><label className="search-field"><Search size={18} /><input autoFocus aria-label="Search teams, sports, or competitions" placeholder="Search teams, sports, or competitions" value={query} onChange={(event) => setQuery(event.target.value)} /></label><div className="search-results">{results.length ? results.map((match) => <button key={match.id} onClick={() => onOpen(match)}><span><strong>{eventName(match)}</strong><small>{match.sport} · {match.podium ? match.venue : match.league}</small></span><b>{scoreText(match)}</b><ArrowRight size={15} /></button>) : <p className="empty-state">No matches found for “{query}”.</p>}</div></div>;
}

function App() {
  const [page, setPage] = useState('Scores');
  const [sport, setSport] = useState('All sports');
  const [day, setDay] = useState(latestDay);
  const [saved, setSaved] = useStored('saved-matches', []);
  const [choice, setChoice] = useStored('turning-point', null);
  const [vote, setVote] = useStored('featured-poll', null);
  const [modal, setModal] = useState(null);
  const [matchTab, setMatchTab] = useState('Overview');
  const [mobileNav, setMobileNav] = useState(false);

  const results = matches.filter((match) => match.day === day && (sport === 'All sports' || match.sport === sport));
  const savedMatches = matches.filter((match) => saved.includes(match.id));
  const showFeature = day === latestDay && (sport === 'All sports' || sport === 'Football');
  const title = { Scores: 'The final whistle', Insights: 'Match insights', Predictions: 'Predictions', Saved: 'Saved matches' }[page];
  const descriptions = { Scores: 'Catch up on the games that are in the books.', Insights: 'Go deeper into the moments that shaped the result.', Predictions: 'Explore sample probabilities for an upcoming fixture.', Saved: 'Return to the matches you saved.' };

  function navigate(nextPage) {
    setPage(nextPage);
    setMobileNav(false);
    if (nextPage === 'Scores') { setSport('All sports'); setDay(latestDay); }
    window.scrollTo(0, 0);
  }

  function pickSport(nextSport) {
    setPage('Scores'); setSport(nextSport); setDay(latestDay); setMobileNav(false);
    window.scrollTo(0, 0);
  }

  function openMatch(match, tab = 'Overview') {
    setMatchTab(tab);
    setModal({ kind: 'match', match });
  }

  function toggleSave(id) {
    setSaved((previous) => previous.includes(id) ? previous.filter((value) => value !== id) : [...previous, id]);
  }

  function openTally(match = null) { setModal({ kind: 'tally', match }); }

  useEffect(() => {
    function handleKey(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setModal({ kind: 'search' });
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return <div className="app-shell">
    <Sidebar page={page} sport={sport} display={mobileNav} setDisplay={setMobileNav} onNavigate={navigate} onSport={pickSport} />
    <div className="app-frame">
      <header className="topbar">
        <button className="icon-button menu-toggle" aria-label="Open navigation" aria-expanded={mobileNav} onClick={() => setMobileNav(true)}><Menu size={23} /></button>
        <button className="wordmark mobile-wordmark" onClick={() => navigate('Scores')}><Wordmark /></button>
        <span className="breadcrumb">Explore <ChevronRight size={14} /> <b>{page}</b></span>
        <div className="header-actions"><button className="search-button" aria-label="Search matches" onClick={() => setModal({ kind: 'search' })}><Search size={17} /><span>Search matches</span><kbd>Ctrl K</kbd></button><button className="primary-button tally-button" onClick={() => openTally()}><Sparkles size={17} /> Ask Tally</button></div>
      </header>

      <main className="workspace">
        <div className="page-heading"><div><h1>{title}</h1><p>{descriptions[page]}</p></div>{page === 'Scores' && <DayPicker day={day} onChange={setDay} />}</div>

        {page === 'Scores' && <>
          <div className="sport-tabs" aria-label="Filter results by sport">{['All sports', ...sports].map((name) => {
            const Icon = sportIcons[name] ?? LayoutGrid;
            return <button key={name} aria-pressed={name === sport} onClick={() => setSport(name)}><Icon size={16} /> {name}</button>;
          })}</div>

          <div className="dashboard-grid">
            <div className="main-column">
              {showFeature && <FeaturedMatch onOpen={openMatch} />}
              <section className="match-section" aria-labelledby="results-heading"><div className="section-head"><div><h2 id="results-heading">Latest results</h2><p>{results.length} completed {results.length === 1 ? (sport === 'F1' ? 'race' : 'event') : 'events'}</p></div><span className="sample-label"><span />Demo data</span></div>
                <MatchList items={results} saved={saved} onOpen={openMatch} onSave={toggleSave} />
              </section>
            </div>
            <aside className="right-column" aria-label="Analysis and games"><InsightCard onOpen={openMatch} /><QuizCard choice={choice} onPlay={() => setModal({ kind: 'quiz' })} /><PredictionCard compact onOpen={() => navigate('Predictions')} /></aside>
          </div>
        </>}

        {page === 'Insights' && <div className="insights-grid">{matches.filter((match) => match.day === latestDay).map((match) => <section className="panel insight-page-card" key={match.id}><div className="section-label"><Activity size={16} />{match.sport}</div><h2>{match.insight}</h2><p>{match.evidence}</p><button className="text-button" onClick={() => openMatch(match, 'Stats')}>View stats <ArrowUpRight size={15} /></button></section>)}</div>}
        {page === 'Predictions' && <div className="standalone"><PredictionCard /><button className="secondary-button" onClick={() => openTally()}><Sparkles size={16} /> Ask Tally about the forecast</button></div>}
        {page === 'Saved' && <div className="standalone">{savedMatches.length ? <MatchList items={savedMatches} saved={saved} onOpen={openMatch} onSave={toggleSave} /> : <div className="empty-state"><p>Save a completed match to see it here.</p><button className="text-button" onClick={() => navigate('Scores')}><ArrowLeft size={16} /> Browse scores</button></div>}</div>}
        <footer className="workspace-footer">Statson prototype · Illustrative results and forecasts</footer>
      </main>
    </div>

    {modal && <Modal key={modal.kind} title={{ match: modal.match?.podium ? 'Race centre' : 'Match centre', tally: 'Ask Tally', quiz: 'Play the turning point', search: 'Find a match' }[modal.kind]} drawer={modal.kind === 'tally'} onClose={() => setModal(null)}>
      {modal.kind === 'match' && <MatchDetails key={modal.match.id} match={modal.match} tab={matchTab} setTab={setMatchTab} vote={vote} onVote={setVote} onTally={openTally} isSaved={saved.includes(modal.match.id)} onSave={() => toggleSave(modal.match.id)} />}
      {modal.kind === 'tally' && <Tally context={modal.match} onOpen={openMatch} />}
      {modal.kind === 'quiz' && <QuizDialog choice={choice} onChoice={setChoice} />}
      {modal.kind === 'search' && <SearchMatches onOpen={openMatch} />}
    </Modal>}
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
