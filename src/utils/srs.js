// Spaced Repetition System (SRS) intervals in days.
// Level 0 = review immediately, moving up to 30 days on recall.
export const SRS_INTERVALS_DAYS = [0, 1, 3, 7, 14, 30];

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function calculateNextReview(currentLevel = 0, remembered = true, now = Date.now()) {
  const safeLevel = Math.max(0, Math.min(SRS_INTERVALS_DAYS.length - 1, currentLevel));
  const nextLevel = remembered
    ? Math.min(SRS_INTERVALS_DAYS.length - 1, safeLevel + 1)
    : 0;
  const days = SRS_INTERVALS_DAYS[nextLevel];
  const nextReviewAt = days === 0 ? now + 10 * 60 * 1000 : now + days * MS_PER_DAY;
  return {
    srsLevel: nextLevel,
    nextReviewAt,
  };
}

export function isDueForReview(entry, now = Date.now()) {
  if (!entry) return false;
  if (entry.nextReviewAt === undefined || entry.nextReviewAt === null) {
    return false;
  }
  return entry.nextReviewAt <= now;
}

export function formatNextReviewUrdu(nextReviewAt, now = Date.now()) {
  if (!nextReviewAt) return 'Abhi shuru nahi kiya';
  const diffMs = nextReviewAt - now;
  if (diffMs <= 0) return 'Abhi revise karen';
  const diffHours = Math.ceil(diffMs / (60 * 60 * 1000));
  if (diffHours <= 1) return 'Thori der mein review';
  if (diffHours < 24) return `${diffHours} ghante baad`;
  const diffDays = Math.ceil(diffMs / MS_PER_DAY);
  if (diffDays === 1) return 'Kal review hoga';
  return `${diffDays} din baad`;
}

export function getSrsLabelUrdu(srsLevel = 0) {
  switch (srsLevel) {
    case 0:
      return 'Naya / Mushkil';
    case 1:
      return 'Seekh rahe hain';
    case 2:
      return 'Yaad ho raha hai';
    case 3:
      return 'Achhi pakar';
    case 4:
      return 'Mazboot yaad';
    default:
      return 'Pakka yaad (Mastered)';
  }
}
