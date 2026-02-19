import React, { useState, useEffect, useCallback, useRef } from 'react'

const GRID_SIZE = 20
const CELL_SIZE = 16
const INITIAL_SPEED = 150

const DIRECTIONS = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
}

function SnakeGame() {
  const [snake, setSnake] = useState([{ x: 10, y: 10 }])
  const [food, setFood] = useState({ x: 15, y: 10 })
  const [nextDirection, setNextDirection] = useState(DIRECTIONS.RIGHT)
  const directionRef = useRef(DIRECTIONS.RIGHT)
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [gameStarted, setGameStarted] = useState(false)
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('snakeHighScore') || '0', 10)
  })

  const spawnFood = useCallback((snakeBody) => {
    let newFood
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      }
    } while (snakeBody.some(seg => seg.x === newFood.x && seg.y === newFood.y))
    return newFood
  }, [])

  const resetGame = useCallback(() => {
    setSnake([{ x: 10, y: 10 }])
    setFood(spawnFood([{ x: 10, y: 10 }]))
    directionRef.current = DIRECTIONS.RIGHT
    setNextDirection(DIRECTIONS.RIGHT)
    setScore(0)
    setGameOver(false)
    setGameStarted(true)
  }, [spawnFood])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === ' ' && !gameStarted) {
        e.preventDefault()
        resetGame()
        return
      }
      if (gameOver && e.key === ' ') {
        e.preventDefault()
        resetGame()
        return
      }
      if (gameOver) return

      if (!gameStarted) {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 's', 'a', 'd'].includes(e.key)) {
          e.preventDefault()
          setGameStarted(true)
        }
      }

      e.preventDefault()
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          setNextDirection(prev => { directionRef.current = prev !== DIRECTIONS.DOWN ? DIRECTIONS.UP : prev; return directionRef.current })
          break
        case 'ArrowDown':
        case 's':
        case 'S':
          setNextDirection(prev => { directionRef.current = prev !== DIRECTIONS.UP ? DIRECTIONS.DOWN : prev; return directionRef.current })
          break
        case 'ArrowLeft':
        case 'a':
        case 'A':
          setNextDirection(prev => { directionRef.current = prev !== DIRECTIONS.RIGHT ? DIRECTIONS.LEFT : prev; return directionRef.current })
          break
        case 'ArrowRight':
        case 'd':
        case 'D':
          setNextDirection(prev => { directionRef.current = prev !== DIRECTIONS.LEFT ? DIRECTIONS.RIGHT : prev; return directionRef.current })
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [gameOver, gameStarted, resetGame])

  useEffect(() => {
    if (!gameStarted || gameOver) return

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0]
        const dir = directionRef.current
        const newHead = {
          x: (head.x + dir.x + GRID_SIZE) % GRID_SIZE,
          y: (head.y + dir.y + GRID_SIZE) % GRID_SIZE,
        }

        const hitSelf = prevSnake.some(seg => seg.x === newHead.x && seg.y === newHead.y)
        if (hitSelf) {
          setGameOver(true)
          if (score > highScore) {
            setHighScore(score)
            localStorage.setItem('snakeHighScore', score.toString())
          }
          return prevSnake
        }

        const ateFood = newHead.x === food.x && newHead.y === food.y
        let newSnake = [newHead, ...prevSnake]
        if (!ateFood) {
          newSnake.pop()
        } else {
          setScore(s => s + 10)
          setFood(spawnFood(newSnake))
        }

        return newSnake
      })
    }

    const interval = setInterval(moveSnake, INITIAL_SPEED - Math.min(score, 100))
    return () => clearInterval(interval)
  }, [gameStarted, gameOver, food, score, highScore, spawnFood])

  const handleDirectionClick = (dir) => {
    if (!gameStarted && !gameOver) {
      setGameStarted(true)
    }
    setNextDirection(prev => {
      let next = prev
      if (dir === 'UP' && prev !== DIRECTIONS.DOWN) next = DIRECTIONS.UP
      if (dir === 'DOWN' && prev !== DIRECTIONS.UP) next = DIRECTIONS.DOWN
      if (dir === 'LEFT' && prev !== DIRECTIONS.RIGHT) next = DIRECTIONS.LEFT
      if (dir === 'RIGHT' && prev !== DIRECTIONS.LEFT) next = DIRECTIONS.RIGHT
      directionRef.current = next
      return next
    })
  }

  const gridSize = GRID_SIZE * CELL_SIZE

  return (
    <section id="snake" className="bg-slate-800 py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-white mb-2">
          Snake
        </h2>
        <p className="text-center text-slate-400 mb-6 text-sm">
          Use arrow keys or tap the buttons. Eat the food, avoid hitting yourself!
        </p>

        <div className="flex flex-col items-center">
          <div className="flex items-center justify-between w-full max-w-[320px] mb-3">
            <span className="text-slate-300 font-medium">Score: {score}</span>
            <span className="text-slate-400 text-sm">High: {highScore}</span>
          </div>

          <div
            className="relative rounded-lg overflow-hidden border-2 border-slate-600 bg-slate-900"
            style={{ width: gridSize, height: gridSize }}
          >
            {/* Game overlay for start/game over */}
            {(gameOver || !gameStarted) && (
              <div
                className="absolute inset-0 bg-slate-900/90 flex flex-col items-center justify-center z-10 cursor-pointer"
                onClick={resetGame}
              >
                <p className="text-white text-xl font-bold mb-2">
                  {gameOver ? 'Game Over!' : 'Tap or press space to start'}
                </p>
                {gameOver && <p className="text-slate-400 mb-2">Score: {score}</p>}
                <p className="text-slate-500 text-sm">Click or space to {gameOver ? 'restart' : 'play'}</p>
              </div>
            )}

            {/* Grid cells */}
            {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
              <div
                key={i}
                className="absolute border-b border-r border-slate-700/50"
                style={{
                  width: CELL_SIZE - 1,
                  height: CELL_SIZE - 1,
                  left: (i % GRID_SIZE) * CELL_SIZE,
                  top: Math.floor(i / GRID_SIZE) * CELL_SIZE,
                }}
              />
            ))}

            {/* Snake */}
            {snake.map((seg, i) => (
              <div
                key={i}
                className={`absolute rounded-sm ${i === 0 ? 'bg-indigo-500' : 'bg-indigo-400'}`}
                style={{
                  width: CELL_SIZE - 2,
                  height: CELL_SIZE - 2,
                  left: seg.x * CELL_SIZE + 1,
                  top: seg.y * CELL_SIZE + 1,
                }}
              />
            ))}

            {/* Food */}
            <div
              className="absolute bg-emerald-500 rounded-full"
              style={{
                width: CELL_SIZE - 4,
                height: CELL_SIZE - 4,
                left: food.x * CELL_SIZE + 2,
                top: food.y * CELL_SIZE + 2,
              }}
            />
          </div>

          {/* Mobile controls */}
          <div className="mt-6 grid grid-cols-3 gap-2 w-[120px]">
            <div />
            <button
              type="button"
              onClick={() => handleDirectionClick('UP')}
              className="bg-slate-600 hover:bg-slate-500 text-white p-3 rounded-lg active:scale-95 transition"
              aria-label="Move up"
            >
              ▲
            </button>
            <div />
            <button
              type="button"
              onClick={() => handleDirectionClick('LEFT')}
              className="bg-slate-600 hover:bg-slate-500 text-white p-3 rounded-lg active:scale-95 transition"
              aria-label="Move left"
            >
              ◀
            </button>
            <div className="bg-slate-700/50 rounded-lg flex items-center justify-center text-slate-500 text-xs">
              ⌂
            </div>
            <button
              type="button"
              onClick={() => handleDirectionClick('RIGHT')}
              className="bg-slate-600 hover:bg-slate-500 text-white p-3 rounded-lg active:scale-95 transition"
              aria-label="Move right"
            >
              ▶
            </button>
            <div />
            <button
              type="button"
              onClick={() => handleDirectionClick('DOWN')}
              className="bg-slate-600 hover:bg-slate-500 text-white p-3 rounded-lg active:scale-95 transition col-span-3"
              aria-label="Move down"
            >
              ▼
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SnakeGame
