import DigitBox from "./digitbox";

type Time = { days: number; hours: number; minutes: number; seconds: number };

export function Counter({ days, hours, minutes, seconds }: Time) {
  const fields: [number, string][] = [[days, "天"], [hours, "小时"], [minutes, "分钟"], [seconds, "秒"]];
  return (
    <div role="timer" aria-label="剩余时间" className="exam-clock">
      {fields.map(([value, unit]) => (
        <DigitBox key={unit} num={String(value).padStart(2, "0")} unit={unit} />
      ))}
    </div>
  );
}
