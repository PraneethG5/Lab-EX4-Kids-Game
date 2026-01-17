import { useState } from 'react'
import './App.css'

function App() {
  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [result, setResult] = useState(null)
  const [score, setScore] = useState(0)
  const [quizMode, setQuizMode] = useState(false)
  const [question, setQuestion] = useState(null)
  const [userAnswer, setUserAnswer] = useState('')
  const [feedback, setFeedback] = useState('')
  const [level, setLevel] = useState(1)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [streak, setStreak] = useState(0)

  const operations = [
    { symbol: '+', name: 'Add', emoji: '➕', color: '#4CAF50' },
    { symbol: '-', name: 'Subtract', emoji: '➖', color: '#FF9800' },
    { symbol: '×', name: 'Multiply', emoji: '✖️', color: '#2196F3' },
    { symbol: '÷', name: 'Divide', emoji: '➗', color: '#9C27B0' }
  ]

  // Basic Calculator Operations
  const calculate = (operation) => {
    const n1 = parseFloat(num1)
    const n2 = parseFloat(num2)

    if (isNaN(n1) || isNaN(n2)) {
      setFeedback('🤔 Please enter valid numbers!')
      return
    }

    let res
    switch (operation) {
      case '+':
        res = n1 + n2
        break
      case '-':
        res = n1 - n2
        break
      case '×':
        res = n1 * n2
        break
      case '÷':
        if (n2 === 0) {
          setFeedback('⚠️ Cannot divide by zero!')
          return
        }
        res = n1 / n2
        break
      default:
        return
    }

    setResult(res)
    setFeedback(`🎉 Great job! ${n1} ${operation} ${n2} = ${res}`)
    setScore(score + 10)
  }

  // Generate Quiz Question
  const generateQuiz = () => {
    const maxNum = 10 * level
    const n1 = Math.floor(Math.random() * maxNum) + 1
    const n2 = Math.floor(Math.random() * maxNum) + 1
    const op = operations[Math.floor(Math.random() * operations.length)]

    let correctAnswer
    switch (op.symbol) {
      case '+':
        correctAnswer = n1 + n2
        break
      case '-':
        correctAnswer = n1 - n2
        break
      case '×':
        correctAnswer = n1 * n2
        break
      case '÷':
        const divisor = n2
        const dividend = n2 * n1
        return {
          num1: dividend,
          num2: divisor,
          operation: op,
          answer: n1
        }
      default:
        correctAnswer = 0
    }

    return {
      num1: n1,
      num2: n2,
      operation: op,
      answer: correctAnswer
    }
  }

  const startQuiz = () => {
    setQuizMode(true)
    setQuestion(generateQuiz())
    setUserAnswer('')
    setFeedback('')
  }

  const checkAnswer = () => {
    if (userAnswer === '') {
      setFeedback('🤔 Please enter your answer!')
      return
    }

    const answer = parseFloat(userAnswer)
    if (answer === question.answer) {
      const newStreak = streak + 1
      setStreak(newStreak)
      setFeedback(`🌟 Correct! Amazing work! Streak: ${newStreak} 🔥`)
      setScore(score + (20 * level))
      setCorrectAnswers(correctAnswers + 1)

      if ((correctAnswers + 1) % 5 === 0) {
        setLevel(level + 1)
        setFeedback(`🎊 Level Up! You're now at Level ${level + 1}! 🚀`)
      }

      setTimeout(() => {
        setQuestion(generateQuiz())
        setUserAnswer('')
        setFeedback('')
      }, 2000)
    } else {
      setStreak(0)
      setFeedback(`❌ Oops! The correct answer is ${question.answer}. Try again!`)
      setTimeout(() => {
        setQuestion(generateQuiz())
        setUserAnswer('')
        setFeedback('')
      }, 2500)
    }
  }

  const getBadge = () => {
    if (score >= 300) return { text: '🏆 Math Champion', color: '#FFD700' }
    if (score >= 200) return { text: '🥇 Gold Star', color: '#FFA500' }
    if (score >= 100) return { text: '🥈 Silver Star', color: '#C0C0C0' }
    if (score >= 50) return { text: '🥉 Bronze Star', color: '#CD7F32' }
    return { text: '⭐ Beginner', color: '#87CEEB' }
  }

  return (
    <div className="kids-calc-container">
      <div className="header">
        <h1>🎮 Math Adventure Calculator 🎮</h1>
        <div className="stats">
          <div className="stat-item">
            <span className="stat-label">Score</span>
            <span className="stat-value">{score}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Level</span>
            <span className="stat-value">{level}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Streak</span>
            <span className="stat-value">{streak} 🔥</span>
          </div>
          <div className="stat-item badge-item" style={{ backgroundColor: getBadge().color }}>
            <span className="badge-text">{getBadge().text}</span>
          </div>
        </div>
      </div>

      <div className="mode-selector">
        <button
          onClick={() => setQuizMode(false)}
          className={`mode-btn ${!quizMode ? 'active' : ''}`}
        >
          🧮 Calculator Mode
        </button>
        <button
          onClick={startQuiz}
          className={`mode-btn ${quizMode ? 'active' : ''}`}
        >
          🎯 Quiz Mode
        </button>
      </div>

      {!quizMode ? (
        <div className="calculator-mode">
          <div className="input-row">
            <input
              type="number"
              value={num1}
              onChange={(e) => setNum1(e.target.value)}
              placeholder="First number"
              className="number-input"
            />
            <input
              type="number"
              value={num2}
              onChange={(e) => setNum2(e.target.value)}
              placeholder="Second number"
              className="number-input"
            />
          </div>

          <div className="operation-buttons">
            {operations.map((op) => (
              <button
                key={op.symbol}
                onClick={() => calculate(op.symbol)}
                className="op-button"
                style={{ background: `linear-gradient(135deg, ${op.color}, ${op.color}dd)` }}
              >
                <span className="emoji">{op.emoji}</span>
                <span className="op-name">{op.name}</span>
              </button>
            ))}
          </div>

          {result !== null && (
            <div className="result-box">
              <h2>Result:</h2>
              <div className="answer">{result}</div>
            </div>
          )}
        </div>
      ) : (
        <div className="quiz-mode">
          {question && (
            <>
              <div className="question-card">
                <h2>🤔 Solve This!</h2>
                <div className="question-text">
                  {question.num1} {question.operation.emoji} {question.num2} = ?
                </div>
                <div className="level-indicator">Level {level}</div>
              </div>

              <input
                type="number"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && checkAnswer()}
                placeholder="Your answer"
                className="answer-input"
              />

              <button onClick={checkAnswer} className="check-button">
                ✅ Check Answer
              </button>
            </>
          )}
        </div>
      )}

      {feedback && (
        <div className={`feedback ${feedback.includes('Correct') || feedback.includes('Great') || feedback.includes('Level') ? 'success' : 'error'}`}>
          {feedback}
        </div>
      )}
    </div>
  )
}

export default App
