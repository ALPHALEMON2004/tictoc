import { useState, useEffect } from 'react'
import './App.css'

// Scary Background Component - Dog and Cat Fighting
function ScenicBackground() {
  return (
    <div className="scenic-container absolute top-0 left-0 w-full h-screen pointer-events-none overflow-hidden">
      {/* Dark scary sky */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-black"></div>
      
      {/* Lightning flashes */}
      <div className="lightning-flash"></div>
      
      {/* Spooky moon */}
      <div className="absolute top-16 right-32 w-32 h-32 bg-yellow-200 rounded-full opacity-50 blur-2xl"></div>
      
      {/* Red glow effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-900 to-transparent opacity-20"></div>

      {/* Scary Cat (Left side) */}
      <div className="absolute bottom-24 left-1/4 scary-cat">
        {/* Head */}
        <div className="absolute w-16 h-16 bg-orange-700 rounded-full -top-12 left-2" style={{boxShadow: '0 0 20px rgba(255, 100, 0, 0.6)'}}>
          {/* Eyes - glowing red */}
          <div className="absolute w-3 h-3 bg-red-600 rounded-full top-4 left-3" style={{boxShadow: '0 0 10px #ff0000'}}></div>
          <div className="absolute w-3 h-3 bg-red-600 rounded-full top-4 right-3" style={{boxShadow: '0 0 10px #ff0000'}}></div>
          {/* Ears */}
          <div className="absolute w-2 h-4 bg-orange-900 top-0 left-2 transform -rotate-45"></div>
          <div className="absolute w-2 h-4 bg-orange-900 top-0 right-2 transform rotate-45"></div>
        </div>
        {/* Body */}
        <div className="absolute w-12 h-14 bg-orange-800 rounded-lg -top-6 left-4" style={{boxShadow: '0 0 15px rgba(255, 100, 0, 0.4)'}}></div>
        {/* Leg */}
        <div className="absolute w-3 h-12 bg-orange-900 bottom-0 left-6 attack-limb"></div>
      </div>

      {/* Scary Dog (Right side) */}
      <div className="absolute bottom-24 right-1/4 scary-dog">
        {/* Head */}
        <div className="absolute w-16 h-16 bg-blue-900 rounded-full -top-12 left-2" style={{boxShadow: '0 0 20px rgba(0, 100, 255, 0.6)'}}>
          {/* Eyes - glowing yellow */}
          <div className="absolute w-3 h-3 bg-yellow-400 rounded-full top-4 left-3" style={{boxShadow: '0 0 10px #ffff00'}}></div>
          <div className="absolute w-3 h-3 bg-yellow-400 rounded-full top-4 right-3" style={{boxShadow: '0 0 10px #ffff00'}}></div>
          {/* Snout */}
          <div className="absolute w-4 h-2 bg-blue-800 bottom-2 left-1/2 -ml-2 rounded-sm"></div>
        </div>
        {/* Body */}
        <div className="absolute w-12 h-14 bg-blue-800 rounded-lg -top-6 left-4" style={{boxShadow: '0 0 15px rgba(0, 100, 255, 0.4)'}}></div>
        {/* Leg */}
        <div className="absolute w-3 h-12 bg-blue-900 bottom-0 left-6 attack-limb-reverse"></div>
      </div>

      {/* Impact effects between them */}
      <div className="absolute bottom-32 left-1/2 -ml-12 impact-effect"></div>

      {/* Floating scary particles */}
      {[...Array(6)].map((_, i) => (
        <div
          key={`particle-${i}`}
          className="scary-particle absolute"
          style={{
            left: `${30 + i * 10}%`,
            top: `${40 + i * 5}%`,
            animation: `particle-float ${3 + i * 0.4}s ease-in-out infinite`,
            animationDelay: `${i * 0.2}s`,
          }}
        >
          💥
        </div>
      ))}

      {/* Blood splats */}
      {[...Array(4)].map((_, i) => (
        <div
          key={`splat-${i}`}
          className="absolute text-red-600 opacity-40"
          style={{
            left: `${25 + i * 15}%`,
            top: `${35 + i * 8}%`,
            fontSize: '2rem',
            animation: `splat-appear ${4}s ease-out infinite`,
            animationDelay: `${i * 1}s`,
          }}
        >
          ✦ ✦
        </div>
      ))}

      {/* Ominous aura */}
      <div className="ominous-aura"></div>
    </div>
  )
}

// Hero Section Component
function HeroSection() {
  const [petType, setPetType] = useState('Cat')

  useEffect(() => {
    const interval = setInterval(() => {
      setPetType(prev => prev === 'Cat' ? 'Dog' : 'Cat')
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="mb-12 text-center relative z-20">
      <div className="flex items-center justify-center gap-6 mb-6">
        {/* Roaring Cat/Dog on left */}
        <div className="roaring-emoji text-6xl">
          {petType === 'Cat' ? '🐱' : '🐶'}
        </div>

        {/* Main text with switching word */}
        <div className="text-center">
          <h2 className="text-5xl font-black text-cyan-400 mb-2 hero-text" style={{textShadow: '0 0 20px #00ffff, 0 0 40px #0088ff'}}>
            I am a
          </h2>
          <div className="h-16 flex items-center justify-center">
            <span className={`text-6xl font-black hero-text transition-all duration-500 transform ${petType === 'Cat' ? 'scale-100 opacity-100' : 'scale-95 opacity-80'}`} style={{color: '#ff00ff', textShadow: '0 0 20px #ff00ff, 0 0 40px #ff0088'}}>
              {petType}
            </span>
          </div>
          <h2 className="text-5xl font-black text-cyan-400 hero-text" style={{textShadow: '0 0 20px #00ffff, 0 0 40px #0088ff'}}>
            Person
          </h2>
        </div>

        {/* Roaring Cat/Dog on right */}
        <div className="roaring-emoji text-6xl">
          {petType === 'Cat' ? '🐱' : '🐶'}
        </div>
      </div>
    </div>
  )
}

function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [isXNext, setIsXNext] = useState(true)
  const [gameOver, setGameOver] = useState(false)
  const [winner, setWinner] = useState(null)

  // Calculate winner
  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ]
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i]
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]
      }
    }
    return null
  }

  // Check if board is full (draw)
  const isBoardFull = (squares) => squares.every(square => square !== null)

  // Handle square click
  const handleClick = (index) => {
    if (board[index] || gameOver) return

    const newBoard = [...board]
    newBoard[index] = isXNext ? 'cat' : 'dog'
    setBoard(newBoard)

    const gameWinner = calculateWinner(newBoard)
    if (gameWinner) {
      setWinner(gameWinner)
      setGameOver(true)
    } else if (isBoardFull(newBoard)) {
      setGameOver(true)
    } else {
      setIsXNext(!isXNext)
    }
  }

  // Reset game
  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setIsXNext(true)
    setGameOver(false)
    setWinner(null)
  }

  return (
    <div className="min-h-screen animated-bg flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Scenic Background */}
      <ScenicBackground />
      
      {/* Animated background elements */}
      <div className="animated-gradient"></div>
      <div className="animated-orb orb-1"></div>
      <div className="animated-orb orb-2"></div>
      <div className="animated-orb orb-3"></div>
      
      <div className="w-full max-w-2xl relative z-10">
        {/* Hero Section */}
        <HeroSection />

        {/* Game Card */}
        <div className="game-card rounded-lg shadow-2xl p-8">
          {/* Title */}
          <h1 className="text-5xl font-black text-center mb-8 title-text" style={{color: '#00ffff', textShadow: '0 0 30px #00ffff, 0 0 60px #0088ff'}}>
            TIC TAC TOE
          </h1>
        
        {/* Current Turn / Result */}
        <div className="text-center mb-12">
          {!gameOver ? (
            <p className="text-xl font-bold text-cyan-300" style={{textShadow: '0 0 10px #00ffff'}}>
              CURRENT TURN:{' '}
              <span className="text-3xl ml-2">
                {isXNext ? '🐱' : '🐶'}
              </span>
            </p>
          ) : winner ? (
            <div className="text-center winner-animation">
              <p className="text-2xl font-black text-pink-400 mb-3" style={{textShadow: '0 0 20px #ff00ff'}}>
                ⚡ WINNER ⚡
              </p>
              <p className="text-6xl animate-bounce">
                {winner === 'cat' ? '🐱' : '🐶'}
              </p>
            </div>
          ) : (
            <p className="text-xl font-black text-purple-400" style={{textShadow: '0 0 10px #ff00ff'}}>
              ☆ IT'S A DRAW ☆
            </p>
          )}
        </div>

        {/* Game Board */}
        <div className="flex justify-center mb-32">
          <div className="grid grid-cols-3 gap-4 bg-opacity-20 bg-black p-6 rounded-lg border-2 border-cyan-500" style={{boxShadow: '0 0 30px rgba(0, 255, 255, 0.3), inset 0 0 30px rgba(0, 255, 255, 0.05)'}}>
            {board.map((value, index) => (
              <Square
                key={index}
                value={value}
                onClick={() => handleClick(index)}
                isCurrentPlayer={isXNext && value === null}
                nextPlayer={isXNext ? 'cat' : 'dog'}
              />
            ))}
          </div>
        </div>

        {/* Reset Button */}
        <button
          onClick={resetGame}
          className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-black py-3 px-4 rounded-lg transition duration-200 transform hover:scale-105 active:scale-95 border-2 border-cyan-400 button-glow text-lg"
          style={{textShadow: '0 0 10px rgba(0,255,255,0.5)'}}
        >
          ⚡ RESET GAME ⚡
        </button>

        {/* Stats */}
        <div className="mt-8 text-center text-sm font-bold text-cyan-300" style={{textShadow: '0 0 10px #00ffff'}}>
          <p>🐱 CAT vs 🐶 DOG</p>
        </div>
        </div>
      </div>
    </div>
  )
}

// Square Component
function Square({ value, onClick, isCurrentPlayer, nextPlayer }) {
  return (
    <button
      onClick={onClick}
      className="square w-20 h-20 bg-gray-900 bg-opacity-50 rounded-lg font-black text-4xl hover:bg-opacity-70 transition duration-150 border-2 border-cyan-500 relative overflow-hidden square-glow"
      data-player={nextPlayer}
      data-is-current={isCurrentPlayer}
      style={{boxShadow: isCurrentPlayer ? '0 0 15px rgba(0,255,255,0.6), inset 0 0 10px rgba(0,255,255,0.2)' : '0 0 10px rgba(0,255,255,0.3)'}}
    >
      {/* Display value if square is filled */}
      {value && (
        <span className="inline-block">
          {value === 'cat' ? '🐱' : '🐶'}
        </span>
      )}

      {/* Hover effect - blurry preview of next player */}
      {!value && isCurrentPlayer && (
        <span className="hover-preview absolute inset-0 flex items-center justify-center text-4xl pointer-events-none">
          {nextPlayer === 'cat' ? '🐱' : '🐶'}
        </span>
      )}
    </button>
  )
}

export default App
