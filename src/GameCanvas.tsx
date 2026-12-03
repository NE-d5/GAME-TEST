import { useEffect, useRef } from 'react';
import { createGame } from './game/createGame';

type Props = { onGameOver: (score: number) => void };

// React 화면과 Phaser 게임을 연결하는 부분
export default function GameCanvas({ onGameOver }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  // 화면이 다시 그려져도 게임이 재시작되지 않도록 콜백을 ref에 보관
  const callbackRef = useRef(onGameOver);
  callbackRef.current = onGameOver;

  useEffect(() => {
    const game = createGame(containerRef.current!, (score) => callbackRef.current(score));
    return () => game.destroy(true);
  }, []);

  return <div ref={containerRef} className="aspect-4/3 w-full overflow-hidden rounded-lg" />;
}
