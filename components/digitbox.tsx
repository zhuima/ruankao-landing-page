export default function DigitBox({ num, unit }: { num: string; unit: string }) {
  return (
    <div data-unit={unit}>
      <div className="exam-digit">
        <span key={num} style={num.length > 3 ? { fontSize: 2.85 / num.length + "em" } : undefined}>
          {num}
        </span>
      </div>
      <p className="exam-unit">{unit}</p>
    </div>
  );
}
