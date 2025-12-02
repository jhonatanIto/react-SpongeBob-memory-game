import { useEffect, useState } from "react";
import ScoreContainer from "./components/ScoreContainer";
import Cards from "./components/cards";

function App() {
  const cardImages = [
    {
      img: "./src/image/SpongeBob_SquarePants_character.png",
      state: false,
    },

    { img: "./src/image/Patrick.png", state: false },
    { img: "./src/image/lula.png", state: false },
    { img: "./src/image/Mr_Krabs.png", state: false },
    { img: "./src/image/plankton.jpg", state: false },
    { img: "./src/image/Gary_in_2018.webp", state: false },
    { img: "./src/image/Sandy_Cheeks_(transparent).png", state: false },
    { img: "./src/image/Pearl_the_Whale.svg", state: false },
    { img: "./src/image/King_Neptune_model_pose.webp", state: false },
    { img: "./src/image/Karen_Plankton.webp", state: false },
    { img: "./src/image/Mrs._Puff.svg.png", state: false },
    {
      img: "./src/image/LarrytheLobsterTransparent.webp",
      state: false,
    },
    { img: "./src/image/Mermaid_Man_stock_art.webp", state: false },
    { img: "./src/image/Flying_Dutchman.webp", state: false },
    { img: "./src/image/lulabrother.png", state: false },
    { img: "./src/image/Man_ray_model.webp", state: false },
    { img: "./src/image/Fred_29.webp", state: false },
    { img: "./src/image/hansome.png", state: false },
    { img: "./src/image/DoodleBob_Stock_Art.webp", state: false },
    { img: "./src/image/carteiro.jpg", state: false },
  ];

  const [cards, setCards] = useState([]);
  const [turns, setTurns] = useState(0);
  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  const [disabled, setDisabled] = useState(false);

  const shuffleCards = () => {
    const shuffleCards = [...cardImages, ...cardImages]
      .sort(() => Math.random() - 0.5)
      .map((card) => ({ ...card, id: Math.random() }));

    setChoiceOne(null);
    setChoiceTwo(null);
    setCards(shuffleCards);
    setTurns(0);
  };

  const handleChoice = (card) => {
    choiceOne ? setChoiceTwo(card) : setChoiceOne(card);
  };

  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true);
      if (choiceOne.img === choiceTwo.img) {
        setCards((prevCards) => {
          return prevCards.map((card) => {
            if (card.img === choiceOne.img) {
              return { ...card, state: true };
            } else {
              return card;
            }
          });
        });

        resetTurn();
      } else {
        setTimeout(() => resetTurn(), 800);
      }
    }
  }, [choiceOne, choiceTwo]);

  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setTurns((prevTurns) => prevTurns + 1);
    setDisabled(false);
  };

  const checkWin = () => {
    if (cards.length > 0) {
      const won = cards.every((card) => card.state === true);
      if (won) {
        alert(`you won the game, your score was ${turns + 1}`);
      }
    }
  };
  useEffect(() => {
    checkWin();
  }, [cards]);

  useEffect(() => {
    shuffleCards();
  }, []);

  return (
    <>
      <div className="boxContainer">
        {cards.map((card) => (
          <Cards
            key={card.id}
            card={card}
            handleChoice={handleChoice}
            flipped={card === choiceOne || card === choiceTwo || card.state}
            disabled={disabled}
          />
        ))}
      </div>
      <ScoreContainer turns={turns} shuffleCards={shuffleCards} />
    </>
  );
}

export default App;
