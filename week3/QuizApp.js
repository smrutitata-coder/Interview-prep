
const { useState } = React;

const QUESTIONS = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyperlinks Text Mark Language",
    ],
    answer: 0,
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: 3,
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Central Style Sheets",
      "Cascading Style Sheets",
      "Creative Style System",
      "Computer Style Sheets",
    ],
    answer: 1,
  },
  {
    question: "What year was JavaScript created?",
    options: ["1990", "1995", "2000", "2005"],
    answer: 1,
  },
  {
    question: "Which is not a JavaScript framework?",
    options: ["React", "Angular", "Django", "Vue"],
    answer: 2,
  },
];

export default function App() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showScore, setShowScore] = useState(false);

  const handleNext = ()=>{
    setScore(prev=>  QUESTIONS[currentQ].answer === selected ? prev+1 : prev)
    if(currentQ === QUESTIONS.length -1 ){
      setShowScore(true)
    }else{
    setCurrentQ(prev=>prev+1)
    setSelected(null)
    }
  }

  const resetQuiz = ()=>{
    setScore(0)
    setCurrentQ(0)
    setSelected(null)
  }

  return (
    <>
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h2>Quiz App</h2>
      <p>{currentQ+1} / {QUESTIONS.length}</p>
      {currentQ+1}. {QUESTIONS[currentQ].question}
      {QUESTIONS[currentQ].options.map((option, index)=>(
        <>
        <div style={{border: selected === index ? '1px solid red' : 'none'}} onClick={()=>setSelected(index)}>
          <input type="radio" checked={selected === index} onChange={()=>setSelected(index)} />
          <span>{option}</span>
        </div>
        </>
      ))}
      <button onClick={()=>handleNext()}>{currentQ === QUESTIONS.length -1 ? 'Finish' : 'Next'}</button>
    </div>
    {showScore && <p>Score: {score}</p>}
    <button onClick={()=> resetQuiz()}>Restart</button>
    </>
  );
}
