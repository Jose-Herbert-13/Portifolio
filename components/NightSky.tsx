const sparks = [
  [8, 16, 1], [15, 36, 4], [24, 14, 6], [34, 26, 4], [45, 10, 7],
  [52, 37, 2], [57, 16, 5], [61, 52, 8], [67, 22, 3], [71, 9, 6],
  [78, 54, 1], [83, 12, 4], [89, 30, 7], [94, 14, 2], [96, 49, 4],
];

export default function NightSky() {
  return (
    <div className="night-sky" aria-hidden="true">
      {sparks.map(([left, top, delay]) => (
        <i className="sky-spark" key={left} style={{ left: `${left}%`, top: `${top}%`, animationDelay: `-${delay}s` }} />
      ))}
      <div className="meteors" />
      <div className="moon-glow">
        <div className="moon" />
      </div>
      <div className="sky-cloud sky-cloud-far" />
      <div className="sky-cloud" />
      <div className="ridge ridge-far" />
      <div className="ridge" />
      <div className="water" />
      <div className="shore-lights"><i /><i /><i /></div>
    </div>
  );
}
