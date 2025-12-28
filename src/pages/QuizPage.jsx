import { useState } from "react";
import Button from "../components/Button/Button";
import Display from "../components/Display/Display"
import quizData from "../data/quiz"

export default function QuizPage() {
  const [quizIndex, setQuizIndex] = useState(0);
  const [answerLogs, setAnswerLogs] = useState([]);

  const handleClick = (clickedIndex) => {
    if(clickedIndex === quizData[quizIndex].answerIndex) {
      // 配列更新（...スプレッド構文で全ての既存の配列を並べ、最後にtrueを追加）
      setAnswerLogs((prev) => [...prev, true])
    } else {
      setAnswerLogs((prev) => [...prev, false])
    }
    // 関数型更新：確実に値を更新する
    // useStateの仕様でprevには現在のquizIndexの値が入ってくる
    setQuizIndex((prev) => prev + 1)
  };

  return (
    <>
      <Display>
        {`Q1. ${quizData[quizIndex].question}`}
      </Display>
      {
        // option:現在の要素、index：現在のインデックス
        quizData[quizIndex].options.map((option, index) => {
          return (
            // Reactが各要素を識別できるように key属性を追加
            <Button key={`option-${index}`} onClick={() => handleClick(index)}>
              {option}
            </Button>
          )
        })
      }
    </>
  )
}
