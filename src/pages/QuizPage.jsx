import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from '../const'
import Button from "../components/Button/Button";
import Display from "../components/Display/Display"
import quizData from "../data/quiz"

export default function QuizPage() {
  const [quizIndex, setQuizIndex] = useState(0);
  const [answerLogs, setAnswerLogs] = useState([]);
  const navigation = useNavigate();
  const MAX_QUIZ_LEN = quizData.length;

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

  // useEffect(処理, [依存値])：依存値が更新されるたびにレンダー後に実行
  useEffect(() => {
    if(answerLogs.length === MAX_QUIZ_LEN) {
      // 正解数だけカウントし配列を作成
      const correctNum = answerLogs.filter((answer) => {
        return answer === true
      })

      // 結果画面へ遷移
      navigation(ROUTES.RESULT, {
        state: {
          maxQuizLen: MAX_QUIZ_LEN,
          correctNum: correctNum
        }
      });
    }
  }, [answerLogs]);

  return (
    <>
      {/* {}はJSX内でJSを書く際に必要 */}
      {/* &&：quizDataが存在する時のみ条件付きレンダリング */}
      {quizData[quizIndex] && <Display>{`Q1. ${quizData[quizIndex].question}`}</Display>}
      {/* option:現在の要素、index：現在のインデックス */}
      {quizData[quizIndex] && quizData[quizIndex].options.map((option, index) => {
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
