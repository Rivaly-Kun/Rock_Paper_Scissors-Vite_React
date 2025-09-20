import React, { useState } from "react";
import EndScreen from "./endScreen";

export function Rps() {

const RockIcon = () => (
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 72 72"><path fill="#d0cfce" d="M55.785 34.99a1 1 0 0 1 .106 1.041l-3.895 8.063a1 1 0 0 1-.706.546l-10.798 2.138a1 1 0 0 1-.794-.18L16.214 29.02a1 1 0 0 1-.176-1.432l2.438-2.997a1 1 0 0 1 .326-.262l18.305-9.222a1 1 0 0 1 .658-.085l3.819.807a1 1 0 0 1 .637.442l2.673 4.144l1.62 2.49Z"/><path fill="#3f3f3f" d="M26.692 56h20.096l-6.471-10.181l-23.374-17.6l-1.129 4.827z"/><path fill="#9b9b9a" d="m54.78 36.031l1.348 11.513L54.469 56h-7.681l-6.471-10.181l10.622-1.879z"/><g fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m45.797 23.608l9.193 11.989l1.138 11.642L54.469 56H26.692L16 32.86l.813-4.641l2.439-2.997L37.558 16l3.819.807l2.643 4.11l-5.012 3.353"/><path d="m47.359 56l-7.061-10.203l-23.485-17.578m38.177 7.378l-3.895 8.062l-10.797 2.138"/></g></svg>
);

// Placeholder Paper & Scissors icons (replace with real SVGs later)
const PaperIcon = () => (
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" fill-rule="evenodd"><path d="m12.594 23.258l-.012.002l-.071.035l-.02.004l-.014-.004l-.071-.036q-.016-.004-.024.006l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.016-.018m.264-.113l-.014.002l-.184.093l-.01.01l-.003.011l.018.43l.005.012l.008.008l.201.092q.019.005.029-.008l.004-.014l-.034-.614q-.005-.019-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.003-.011l.018-.43l-.003-.012l-.01-.01z"/><path fill="#ffa700" d="M18.35 2c.781 0 1.557.47 1.825 1.305l.076.246l.079.28l.08.316l.077.346l.073.376l.034.198l.061.417c.23 1.79.157 4.23-1.122 6.705l-.159.297c-1.342 2.415-1.245 4.846-.942 6.425l.074.349l.038.162l.077.3l.077.262c.274.89-.318 1.922-1.327 2.01l-.14.006H5.65c-.78 0-1.557-.47-1.825-1.305l-.075-.246l-.08-.28l-.08-.316l-.077-.346l-.073-.376q-.036-.195-.066-.403l-.055-.43l-.042-.454c-.127-1.704.065-3.855 1.19-6.033l.159-.297C5.968 9.1 5.87 6.668 5.568 5.09l-.073-.349l-.039-.162l-.077-.3l-.077-.262c-.274-.89.318-1.922 1.327-2.01L6.77 2zM12 12H9a1 1 0 1 0 0 2h3a1 1 0 1 0 0-2m4-4h-6a1 1 0 0 0-.117 1.993L10 10h6a1 1 0 0 0 .117-1.993z"/></g></svg>
);

const ScissorsIcon = () => (
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#ffa700" d="m19 3l-6 6l2 2l7-7V3m-10 9.5a.5.5 0 0 1-.5-.5a.5.5 0 0 1 .5-.5a.5.5 0 0 1 .5.5a.5.5 0 0 1-.5.5M6 20a2 2 0 0 1-2-2a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2M6 8a2 2 0 0 1-2-2a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2m3.64-.36c.23-.5.36-1.05.36-1.64a4 4 0 0 0-4-4a4 4 0 0 0-4 4a4 4 0 0 0 4 4c.59 0 1.14-.13 1.64-.36L10 12l-2.36 2.36C7.14 14.13 6.59 14 6 14a4 4 0 0 0-4 4a4 4 0 0 0 4 4a4 4 0 0 0 4-4c0-.59-.13-1.14-.36-1.64L12 14l7 7h3v-1z"/></svg>
);


  const choices = [
  { name: "Rock", icon: <RockIcon /> },
  { name: "Paper", icon: <PaperIcon /> },
  { name: "Scissors", icon: <ScissorsIcon /> },
];


  const [playerOneChoice, setPlayerOneChoice] = useState(null);
  const [turn, setTurn] = useState(1); // 1 = Player One's turn, 2 = Player Two's turn
  const [result, setResult] = useState("");
  const [gameOver, setGameOver] = useState(false);

  const handleChoice = (choice) => {
    if (turn === 1) {
      setPlayerOneChoice(choice);
      setTurn(2);
    } else if (turn === 2) {
      determineWinner(playerOneChoice, choice);
      setGameOver(true);
    }
  };

  const determineWinner = (p1, p2) => {
    if (p1 === p2) {
      setResult(`Draw! Both chose ${p1}`);
      return;
    }

    const playerOneWins =
      (p1 === "Rock" && p2 === "Scissors") ||
      (p1 === "Paper" && p2 === "Rock") ||
      (p1 === "Scissors" && p2 === "Paper");

    if (playerOneWins) {
      setResult(`Player One wins! ${p1} beats ${p2}`);
    } else {
      setResult(`Player Two wins! ${p2} beats ${p1}`);
    }
  };

  const restartGame = () => {
    setPlayerOneChoice(null);
    setTurn(1);
    setResult("");
    setGameOver(false);
  };

  if (gameOver) {
    return <EndScreen result={result} onRestart={restartGame} />;
  }

  return (
<div style={{ textAlign: "center" }}>
  <h2>{turn === 1 ? "Player One's Turn" : "Player Two's Turn"}</h2>

  <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginTop: "1rem" }}>
    {choices.map((c) => (
      <div
        key={c.name}
        onClick={() => handleChoice(c.name)}
   style={{
  display: "flex",
  flexDirection: "column", // stack icon and text
  alignItems: "center",    // center horizontally
  justifyContent: "center",// center vertically
  padding: "1rem",
  border: "2px solid black",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  userSelect: "none",
  textAlign: "center",
  width: "100px",
  height: "100px", // ensures square and vertical centering
}}

      >
        {c.icon}
        <div>{c.name}</div>
      </div>
    ))}
  </div>
</div>

  );
}

export default Rps;
