import { useEffect, useState } from 'react'
import { cn } from './lib/utils';
import { Button } from './components/ui/button';
import { Label } from './components/ui/label';
import { Input } from './components/ui/input';

const App = () => {
  const [sidesNames, setSidesNames] = useState({
    heads: "heads",
    tails: "tails"
  })
  const [coin, setCoin] = useState(sidesNames.heads);
  const [flipping, setFlipping] = useState(false);
  const [statistics, setStatistics] = useState({
    heads: 0,
    tails: 0
  })

  const flipCoin = () => {
    setFlipping(true)
    setTimeout(() => {
      if (Math.floor(Math.random() * 10) % 2 === 0) {
        setCoin(sidesNames.heads)
        setStatistics({ ...statistics, heads: statistics.heads + 1 })
      } else {
        setCoin(sidesNames.tails)
        setStatistics({ ...statistics, tails: statistics.tails + 1 })
      }
      setFlipping(false)
    }, 1000)
  }

  const resetStatistics = () => {
    setStatistics({
      heads: 0,
      tails: 0
    })
  }

  useEffect(() => {
    setCoin(sidesNames.heads)
  }, [sidesNames.heads, sidesNames.tails])

  return (
    <main className="flex flex-col items-center gap-20 justify-center text-white min-h-screen">
      <h1 className="text-4xl font-bold">CoinFliper</h1>
      <div className="grid grid-cols-3 gap-10">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Label>Heads:</Label>
            <Input disabled={flipping} value={sidesNames.heads} onChange={(e) => setSidesNames({ ...sidesNames, heads: e.target.value })} />
          </div>
          <div className="flex items-center gap-2">
            <Label>Tails:</Label>
            <Input disabled={flipping} value={sidesNames.tails} onChange={(e) => setSidesNames({ ...sidesNames, tails: e.target.value })} />
          </div>
        </div>
        <div onClick={() => flipCoin()} className={cn(flipping && "animate-flip", "cursor-pointer bg-[url('/coin-bg.jpg')] bg-cover bg-center rounded-full flex items-center justify-center w-30 h-30 overflow-hidden px-2 justify-self-center")}>
          <span className="text-xl text-shadow-lg font-medium max-w-full">{coin}</span>
        </div>
        <div className="flex flex-col gap-2">
          <h2>Statistics</h2>
          <span>
            Heads: {statistics.heads}
          </span>
          <span>
            Tails: {statistics.tails}
          </span>
          <Button onClick={() => resetStatistics()}>Reset</Button>
        </div>
      </div>
    </main>
  )
}

export default App