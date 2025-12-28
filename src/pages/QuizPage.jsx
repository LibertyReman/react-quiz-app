import Button from "../components/Button/Button";
import Display from "../components/Display/Display"
import quizData from "../data/quiz"

export default function QuizPage() {
  const quizIndex = 0;
  const handleClick = (clickeIndex) => {
    console.log("clickeIndex:", clickeIndex);
  }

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
