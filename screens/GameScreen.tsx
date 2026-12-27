import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { COLORS } from '../constants';
import { Language, TRANSLATIONS } from '../content/translations';
import { Card } from '../draft/deck';
import {
  Assignment, drawCard, drawLastCard, getAssignments, getCurrentParticipant, pickRandomCard, startDraft,
} from '../draft/draft';
import { CardReveal } from '../game/CardReveal';
import { Controls } from '../game/Controls';
import { Hud } from '../game/Hud';
import { Jersey } from '../game/Jersey';
import { useKeyboard } from '../game/keyboard';
import { createTargets, moveScope, moveTarget, SCOPE_START, Target } from '../game/motion';
import { Scope } from '../game/Scope';
import { Tutorial } from '../game/Tutorial';
import { useFrameLoop } from '../game/useFrameLoop';
import { useShotClock } from '../game/useShotClock';
import { playBeep, shuffleArray, SoundType } from '../utils/audio';

interface GameScreenProps {
  deck: Card[];
  /** 쏠 사람의 이름. 입력하지 않았으면 비어 있다 */
  participants: string[];
  language: Language;
  onBack: () => void;
  /** 모든 카드가 배정되면 뽑힌 순서대로 넘긴다 */
  onComplete: (assignments: Assignment[]) => void;
}

const DEBUG_HITBOX = false;

export const GameScreen: React.FC<GameScreenProps> = ({ deck, participants, language, onBack, onComplete }) => {
  // 색으로 포지션을 짐작할 수 없게 섞는다
  const shuffledColors = useMemo(() => shuffleArray(COLORS), []);

  const [draft, setDraft] = useState(() => startDraft(deck, participants));
  const { remaining } = draft;

  const [showTutorial, setShowTutorial] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [scope, setScope] = useState(SCOPE_START);
  const [targets, setTargets] = useState<Target[]>([]);
  const [isPrecisionToggled, setIsPrecisionToggled] = useState(false);

  const [isShooting, setIsShooting] = useState(false);
  const [revealedCard, setRevealedCard] = useState<Card | null>(null);
  const [isPanicFire, setIsPanicFire] = useState(false);
  const [ballPosition, setBallPosition] = useState<{ left: number; top: number } | null>(null);
  const [showFlash, setShowFlash] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const scopeRef = useRef<HTMLDivElement>(null);
  const jerseyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const joystickRef = useRef({ x: 0, y: 0 });
  // 시간 초과와 직접 발사가 겹쳐도 한 차례에 한 장만 뽑히게 막는다
  const shotFiredRef = useRef(false);

  const isAiming = !showTutorial && !isShooting && !revealedCard;

  const play = (type: SoundType) => {
    if (soundEnabled) playBeep(type);
  };

  // 게임 중에는 페이지가 스크롤되지 않게 한다
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  useEffect(() => {
    setTargets(createTargets(remaining.length));
  }, [remaining.length]);

  /** 조준점 아래에 있는 유니폼의 순서. 없으면 -1 */
  const getHitIndex = useCallback((): number => {
    if (!scopeRef.current) return -1;
    const rect = scopeRef.current.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    return jerseyRefs.current.findIndex(el => {
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
    });
  }, []);

  const fire = (card: Card, delayMs: number, flashMs: number) => {
    shotFiredRef.current = true;
    setIsShooting(true);
    play('shoot');

    setTimeout(() => {
      setDraft(prev => drawCard(prev, card.id));
      setRevealedCard(card);
      setBallPosition(null);
      play('hit');
      setShowFlash(true);
      setTimeout(() => setShowFlash(false), flashMs);
    }, delayMs);
  };

  const handleShoot = () => {
    if (!isAiming || shotFiredRef.current) return;

    const card = remaining[getHitIndex()];
    if (!card) {
      play('miss');
      return;
    }

    const scopeRect = scopeRef.current?.getBoundingClientRect();
    const containerRect = containerRef.current?.getBoundingClientRect();
    if (scopeRect && containerRect) {
      setBallPosition({
        left: scopeRect.left + scopeRect.width / 2 - containerRect.left,
        top: scopeRect.top + scopeRect.height / 2 - containerRect.top,
      });
    }
    fire(card, 400, 100);
  };

  // 시간 초과: 남은 유니폼 중 하나를 랜덤으로 맞힌 것으로 처리한다
  const handleTimeUp = () => {
    const card = pickRandomCard(draft);
    if (shotFiredRef.current || !card) return;
    play('timeup');
    setIsPanicFire(true);
    fire(card, 300, 150);
  };

  const { timeLeft, reset: resetShotClock } = useShotClock({
    running: isAiming,
    onTick: () => play('tick'),
    onExpire: handleTimeUp,
  });

  const { getDirection, isShiftHeld } = useKeyboard(isAiming, handleShoot);
  const isPrecisionMode = isShiftHeld || isPrecisionToggled;

  const handleJoystickMove = (x: number, y: number) => {
    joystickRef.current = { x, y };
  };

  const togglePrecision = () => {
    setIsPrecisionToggled(prev => !prev);
    play('tick');
  };

  // 쏜 뒤 공이 날아가는 동안 조준점은 멈추고 유니폼은 계속 움직인다
  useFrameLoop(!showTutorial && !revealedCard, frames => {
    if (isAiming) {
      const keys = getDirection();
      const joystick = joystickRef.current;
      const direction = { x: keys.x + joystick.x, y: keys.y + joystick.y };
      setScope(prev => moveScope(prev, direction, isPrecisionMode, frames));
    }
    setTargets(prev => prev.map(target => moveTarget(target, frames)));
  });

  const handleNext = () => {
    const next = drawLastCard(draft);
    if (next.remaining.length === 0) {
      onComplete(getAssignments(next));
      return;
    }
    setRevealedCard(null);
    setIsShooting(false);
    shotFiredRef.current = false;
    setIsPanicFire(false);
    resetShotClock();
    setScope(SCOPE_START);
    // 조이스틱을 잡은 채로 카드가 공개되면 손을 뗀 신호가 오지 않는다
    joystickRef.current = { x: 0, y: 0 };
  };

  const targetedIndex = useMemo(
    () => (isAiming ? getHitIndex() : -1),
    [scope, targets, isAiming, getHitIndex],
  );
  const isLocked = targetedIndex >= 0;

  return (
    <div ref={containerRef} className="relative w-full h-dvh overflow-hidden font-sans select-none stadium-bg" tabIndex={0}>
      <div className="absolute inset-0 bg-black/50 z-0"></div>
      <div className="vignette z-10"></div>
      <div className={`absolute inset-0 bg-red-500 pointer-events-none z-[100] transition-opacity duration-100 ${showFlash ? 'opacity-40' : 'opacity-0'}`} />

      <Hud
        remainingCount={remaining.length}
        participant={revealedCard ? undefined : getCurrentParticipant(draft)}
        timeLeft={revealedCard ? null : timeLeft}
        soundEnabled={soundEnabled}
        language={language}
        onShowTutorial={() => setShowTutorial(true)}
        onToggleSound={() => setSoundEnabled(prev => !prev)}
        onBack={onBack}
      />

      {showTutorial && <Tutorial language={language} onStart={() => setShowTutorial(false)} />}

      {!revealedCard && (
        <>
          <div className="absolute inset-0 z-20">
            {remaining.map((card, idx) => {
              const target = targets[idx];
              if (!target) return null;
              return (
                <div key={card.id} ref={el => { jerseyRefs.current[idx] = el; }} className="absolute transition-transform duration-100"
                  style={{ top: `${target.y}%`, left: `${target.x}%`, transform: 'translate(-50%, -50%)' }}>
                  <Jersey
                    color={shuffledColors[idx % shuffledColors.length]}
                    isFocused={targetedIndex === idx}
                    showDebugHitbox={DEBUG_HITBOX}
                    floatDelay={target.floatDelay}
                  />
                </div>
              );
            })}
          </div>

          <Scope ref={scopeRef} position={scope} isPrecisionMode={isPrecisionMode} isLocked={isLocked} />

          {ballPosition && (
            <div className="absolute z-40 transition-all duration-400" style={{ ...ballPosition, transform: 'translate(-50%, -50%) scale(0.3) rotate(720deg)' }}>
              <img src="https://upload.wikimedia.org/wikipedia/commons/d/d3/Soccerball.svg" alt="Ball" className="w-20 h-20" />
            </div>
          )}

          <Controls
            isShooting={isShooting}
            isLocked={isLocked}
            isPrecisionMode={isPrecisionMode}
            onShoot={handleShoot}
            onMove={handleJoystickMove}
            onTogglePrecision={togglePrecision}
          />
        </>
      )}

      {revealedCard && (
        <>
          {isPanicFire && (
            <div className="absolute top-6 left-1/2 -translate-x-1/2 z-[90]">
              <div className="bg-gradient-to-r from-red-600 to-red-500 text-white px-6 py-3 rounded-xl font-bold text-base flex items-center gap-3 shadow-xl shadow-red-500/30">
                <AlertTriangle size={22} /> {TRANSLATIONS[language].randomAssignment}
              </div>
            </div>
          )}
          <CardReveal
            card={revealedCard}
            participant={getAssignments(draft).at(-1)?.participant}
            nextParticipant={getCurrentParticipant(draft)}
            isLastDraw={remaining.length <= 1}
            language={language}
            onNext={handleNext}
          />
        </>
      )}
    </div>
  );
};
