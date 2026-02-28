import React, { useState } from "react";
import { worldCupData } from "./data";

const flagUrls = {
  "India": "https://flagcdn.com/w40/in.png",
  "Pakistan": "https://flagcdn.com/w40/pk.png",
  "Sri Lanka": "https://flagcdn.com/w40/lk.png",
  "England": "https://flagcdn.com/w40/gb-eng.png",
  "South Africa": "https://flagcdn.com/w40/za.png",
  "Zimbabwe": "https://flagcdn.com/w40/zw.png",
  "New Zealand": "https://flagcdn.com/w40/nz.png",
  "West Indies": "https://flagcdn.com/w40/jm.png" 
};

function renderFlag(team) {
  const url = flagUrls[team.name];
  if (url) {
    return <img src={url} alt={`${team.name} flag`} className="team-flag" />;
  }
  return <span className="team-text-flag">{team.flag}</span>;
}



function App() {
  const [continent, setContinent] = useState(null);
  const [team, setTeam] = useState(null);
  const [player, setPlayer] = useState(null);

  return (
    <div className="container">
      <div className="main-header flex-center">
        <img src="/head-img.png" alt="T20 WC" className="header-icon" />
        <h1>T20 World Cup 2026 - Super 8</h1>
      </div>

      {!continent && (
        <div className="homepage-layout">
          <div className="central-logo-container">
            <img src="/t20-wc.png" alt="T20 WC Central Logo" className="central-logo" />
          </div>
          <div className="continents-wrapper">
            {worldCupData.map((c, index) => (
              <div
                className={`card continent-card card-${index}`}
                key={c.continent}
                onClick={() => setContinent(c)}
              >
                {c.continent}
              </div>
            ))}
          </div>
        </div>
      )}

      {continent && !team && (
        <>
          <button onClick={() => setContinent(null)}>⬅ Back</button>
          <h2>{continent.continent}</h2>
          {continent.teams.map((t) => (
            <div className="card" key={t.name} onClick={() => setTeam(t)}>
              {renderFlag(t)} {t.name}
            </div>
          ))}
        </>
      )}

      {team && !player && (
        <>
          <button onClick={() => setTeam(null)}>⬅ Back</button>
          <h2 className="flex-center">{renderFlag(team)} {team.name} Squad</h2>
          {team.players.map((p) => (
            <div className="card" key={p.name} onClick={() => setPlayer(p)}>
              {p.name} - {p.role}
            </div>
          ))}
        </>
      )}

      {player && (
        <>
          <button onClick={() => setPlayer(null)}>⬅ Back</button>
          <div className="stats">
            <h2>{player.name}</h2>
            <p>Role: {player.role}</p>
            <p>Matches: {player.stats.matches}</p>

            {player.stats.runs && (
              <>
                <p>Runs: {player.stats.runs}</p>
                <p>Average: {player.stats.average}</p>
                <p>Strike Rate: {player.stats.strikeRate}</p>
              </>
            )}

            {player.stats.wickets && (
              <>
                <p>Wickets: {player.stats.wickets}</p>
                <p>Economy: {player.stats.economy}</p>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default App;