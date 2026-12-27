import { Language } from '../content/translations';
import { getCardLabel, getMission } from '../draft/deck';
import { Assignment } from '../draft/draft';
import html2canvas from 'html2canvas';

const SITE_URL = 'https://squadsniper.vercel.app';
const IMAGE_FILE_NAME = 'squad-sniper-result.png';

/**
 * Web Share API 지원 여부 확인
 */
export const isWebShareSupported = (): boolean => {
  return typeof navigator !== 'undefined' && 'share' in navigator;
};

/**
 * 공유 텍스트 생성
 * @param assignments 뽑힌 순서대로 쌓인 결과
 * @param language 언어 ('ko' | 'en')
 * @param format 포맷 ('full' | 'short')
 */
export const generateShareText = (
  assignments: Assignment[],
  language: Language,
  format: 'full' | 'short' = 'full'
): string => {
  const isKorean = language === 'ko';

  // 헤더
  const header = isKorean
    ? '⚽ SQUAD SNIPER 결과 ⚽\n\n우리 팀 드래프트 완료! 🎯\n'
    : '⚽ SQUAD SNIPER Results ⚽\n\nTeam Draft Complete! 🎯\n';

  // 주요 포지션 (ST, GK, CM, CAM, LW, RW 우선)
  const priorityRoles = ['ST', 'GK', 'CM', 'CAM', 'LW', 'RW'];
  const topAssignments = assignments
    .filter(a => priorityRoles.includes(a.card.position))
    .slice(0, 3);

  // 상위 3개 포지션이 없으면 앞에서 3개 선택
  const displayAssignments = topAssignments.length >= 3
    ? topAssignments
    : assignments.slice(0, 3);

  // 포지션 목록
  const positionsTitle = isKorean ? '\n🔥 주요 포지션\n' : '\n🔥 Key Positions\n';
  const positionsList = displayAssignments
    .map(({ card, participant }) =>
      `${participant ? `${participant} → ` : ''}${getCardLabel(card)} - ${getMission(card, language)}`)
    .join('\n');

  // 총 선수 수
  const totalText = isKorean
    ? `\n\n총 ${assignments.length}명의 선수 배정됨!`
    : `\n\n${assignments.length} players assigned!`;

  // CTA
  const cta = isKorean
    ? '\n\n당신의 팀도 공정하게 포지션 배정해보세요!\n👉 ' + SITE_URL
    : '\n\nDraft your team fairly with SQUAD SNIPER!\n👉 ' + SITE_URL;

  // 해시태그
  const hashtags = isKorean
    ? '\n\n#SQUADSNIPER #축구 #풋살 #포지션배정 #드래프트'
    : '\n\n#SQUADSNIPER #Football #Futsal #TeamDraft #Soccer';

  if (format === 'short') {
    // Short 포맷 (Instagram 스토리용)
    return `${header}${positionsList}${totalText}${cta}`;
  }

  // Full 포맷
  return `${header}${positionsTitle}${positionsList}${totalText}${cta}${hashtags}`;
};

/**
 * Web Share API로 공유
 */
export const shareViaWebAPI = async (
  assignments: Assignment[],
  language: Language
): Promise<boolean> => {
  if (!isWebShareSupported()) {
    return false;
  }

  try {
    const shareText = generateShareText(assignments, language, 'full');
    await navigator.share({
      title: 'SQUAD SNIPER',
      text: shareText,
      url: SITE_URL,
    });
    return true;
  } catch (error) {
    // 사용자가 공유를 취소한 경우 (AbortError)
    if ((error as Error).name === 'AbortError') {
      return false;
    }
    console.error('Web Share API error:', error);
    return false;
  }
};

/**
 * Twitter/X 공유
 */
export const shareViaTwitter = (
  assignments: Assignment[],
  language: Language
): void => {
  const shareText = generateShareText(assignments, language, 'full');
  const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
};

/**
 * Facebook 공유
 */
export const shareViaFacebook = (): void => {
  const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(SITE_URL)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
};

/**
 * Instagram 공유 (텍스트 복사 + 안내)
 */
export const shareViaInstagram = async (
  assignments: Assignment[],
  language: Language
): Promise<{ success: boolean; message: string }> => {
  const shareText = generateShareText(assignments, language, 'short');
  const copied = await copyToClipboard(shareText);

  const message = language === 'ko'
    ? copied
      ? '텍스트가 복사되었습니다! Instagram 앱에서 스토리에 공유하거나 캡션으로 사용하세요.'
      : '복사에 실패했습니다. 다시 시도해주세요.'
    : copied
      ? 'Text copied! Share to Instagram Story or use as caption.'
      : 'Copy failed. Please try again.';

  return { success: copied, message };
};

/**
 * 클립보드에 복사 (폴백 포함)
 */
export const copyToClipboard = async (text: string): Promise<boolean> => {
  // 모던 Clipboard API 시도
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      console.error('Clipboard API error:', error);
      // 폴백으로 진행
    }
  }

  // 폴백: execCommand 사용 (구형 브라우저 지원)
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();

    const successful = document.execCommand('copy');
    document.body.removeChild(textarea);
    return successful;
  } catch (error) {
    console.error('Fallback copy error:', error);
    return false;
  }
};

/**
 * 링크 복사
 */
export const copyLink = async (): Promise<boolean> => {
  return copyToClipboard(SITE_URL);
};

/**
 * DOM 요소를 이미지로 캡처
 * @param element 캡처할 DOM 요소
 * @param language 언어 (워터마크용)
 */
export const captureElementAsImage = async (
  element: HTMLElement,
  language: Language
): Promise<Blob | null> => {
  try {
    // html2canvas로 DOM을 캔버스로 변환
    const canvas = await html2canvas(element, {
      backgroundColor: '#000000',
      scale: 2, // 고해상도
      logging: false,
      useCORS: true,
      // 움직이는 도중의 위치로 찍혀 위쪽이 잘리지 않게 한다
      onclone: (_document, clonedElement) => {
        clonedElement.querySelectorAll<HTMLElement>('.animate-bounce').forEach(el => {
          el.style.animation = 'none';
        });
      },
    });

    // 워터마크 추가
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // html2canvas가 걸어 둔 배율을 풀어야 캔버스 크기 기준 좌표가 맞는다
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const watermarkText = SITE_URL.replace('https://', '');
      // 카드 아래 여백(64px)을 넘으면 카드와 겹친다
      const fontSize = Math.min(24, Math.max(16, canvas.width / 40));
      ctx.font = `bold ${fontSize}px sans-serif`;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.textAlign = 'center';
      ctx.fillText(watermarkText, canvas.width / 2, canvas.height - fontSize * 1.5);
    }

    // 캔버스를 Blob으로 변환
    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        resolve(blob);
      }, 'image/png');
    });
  } catch (error) {
    console.error('Image capture error:', error);
    return null;
  }
};

const downloadBlob = (blob: Blob): void => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = IMAGE_FILE_NAME;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

/**
 * 이미지로 공유 (Web Share API)
 */
export const shareAsImage = async (
  element: HTMLElement,
  language: Language
): Promise<{ success: boolean; message: string }> => {
  const blob = await captureElementAsImage(element, language);

  if (!blob) {
    const message = language === 'ko'
      ? '이미지 생성에 실패했습니다.'
      : 'Failed to generate image.';
    return { success: false, message };
  }

  // Web Share API 지원 확인
  if (navigator.share && navigator.canShare) {
    const file = new File([blob], IMAGE_FILE_NAME, { type: 'image/png' });
    const shareData = {
      files: [file],
      title: 'SQUAD SNIPER',
      text: language === 'ko' ? '우리 팀 드래프트 결과!' : 'Our Team Draft Results!',
    };

    if (navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
        return {
          success: true,
          message: language === 'ko' ? '공유됨! ✓' : 'Shared! ✓',
        };
      } catch (error) {
        if ((error as Error).name === 'AbortError') {
          return {
            success: false,
            message: language === 'ko' ? '공유가 취소되었습니다.' : 'Share cancelled.',
          };
        }
        console.error('Share error:', error);
      }
    }
  }

  // 폴백: 이미지 다운로드
  downloadBlob(blob);

  return {
    success: true,
    message: language === 'ko' ? '이미지가 다운로드되었습니다! ✓' : 'Image downloaded! ✓',
  };
};

/**
 * 이미지 다운로드
 */
export const downloadAsImage = async (
  element: HTMLElement,
  language: Language
): Promise<{ success: boolean; message: string }> => {
  const blob = await captureElementAsImage(element, language);

  if (!blob) {
    const message = language === 'ko'
      ? '이미지 생성에 실패했습니다.'
      : 'Failed to generate image.';
    return { success: false, message };
  }

  downloadBlob(blob);

  return {
    success: true,
    message: language === 'ko' ? '이미지가 다운로드되었습니다! ✓' : 'Image downloaded! ✓',
  };
};
