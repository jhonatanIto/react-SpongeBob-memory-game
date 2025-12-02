export default function ScoreContainer(props) {
  const { shuffleCards, turns } = props;
  return (
    <div className="scoreContainer">
      <div className="scoreTitle">
        <div>Turn</div>
        <div className="scoreNumber">{turns}</div>
      </div>
      <div>
        <button onClick={shuffleCards} className="restart">
          New Game
        </button>
        <button className="ranking">Ranking</button>
      </div>
    </div>
  );
}
