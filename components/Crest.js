import { TEAMS } from '../lib/teams';

export default function Crest({ k, size = 56 }) {
  const inner = Math.round(size * 0.72);
  return (
    <span className="crest" style={{ width: size, height: size }}>
      <img src={`/crests/${k}.webp`} alt={TEAMS[k] || k} width={inner} height={inner} />
    </span>
  );
}
