import { useState } from 'react';
import GameCanvas from './GameCanvas';

const BEST_KEY = 'best-score';

// 저장값이 없거나 손상되었거나 저장소가 차단된 경우 0
function loadBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

export default function App() {
  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [best, setBest] = useState(loadBest);

  function handleGameOver(result: number) {
    const nextBest = Math.max(result, loadBest());
    try {
      localStorage.setItem(BEST_KEY, String(nextBest));
    } catch {
      // 저장 실패해도 게임은 계속 진행
    }
    setBest(nextBest);
    setScore(result);
    setPlaying(false);
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-4 p-4">
      <h1 className="text-3xl font-bold">별 모으기</h1>
      <p className="text-slate-400">최고 점수: {best}</p>
      {playing ? (
        <GameCanvas onGameOver={handleGameOver} />
      ) : (
        <>
          {score !== null && <p className="text-xl">게임 오버! 점수: {score}</p>}
          <button
            autoFocus
            className="rounded-lg bg-indigo-500 px-6 py-3 font-semibold hover:bg-indigo-400"
            onClick={() => setPlaying(true)}
          >
            {score === null ? '게임 시작' : '다시 하기'}
          </button>
        </>
      )}
      <p className="text-sm text-slate-400">
        방향키 또는 마우스/터치로 이동. 노란 별은 모으고 빨간 공은 피하세요.
      </p>
    </main>
  );
}
