export default function Cards({ card, handleChoice, flipped, disabled }) {
  const handleClick = () => {
    if (!disabled) {
      handleChoice(card);
    }
  };
  return (
    <div className="box">
      <div className={flipped ? "flipped" : ""}>
        <img className="front" src={card.img} />
        {console.log(card.img)}
        <img
          onClick={handleClick}
          className="back"
          src="src/image/flowers.jpg"
        />
      </div>
    </div>
  );
}
