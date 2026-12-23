"use client";
import { FormEvent, useEffect, useState } from "react";
import { Counter } from "./counter";

const storageKey = "ruankao.personalExamTime";
const instant = (value: string) => Date.parse(value + ":00+08:00");

export default function CountDown() {
  const [input, setInput] = useState("");
  const [target, setTarget] = useState("");
  const [remaining, setRemaining] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved && /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(saved) && instant(saved) > Date.now()) {
        setTarget(saved);
        setInput(saved);
      }
    } catch { /* The timer also works without browser storage. */ }
  }, []);

  useEffect(() => {
    if (!target) return;
    const end = instant(target);
    const tick = () => {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setRemaining(left);
      if (!left) window.clearInterval(id);
    };
    const id = window.setInterval(tick, 1000);
    tick();
    return () => window.clearInterval(id);
  }, [target]);

  function update(value: string) {
    setTarget(value);
    setInput(value);
    setRemaining(null);
    setMessage("");
    try {
      if (value) localStorage.setItem(storageKey, value);
      else localStorage.removeItem(storageKey);
    } catch {
      setMessage("当前浏览器无法保存设置，本次计时仍可使用。");
    }
  }

  function start(event: FormEvent) {
    event.preventDefault();
    if (!(instant(input) > Date.now())) {
      setMessage("请选择未来的开考时间。");
      return;
    }
    if (input === target) setMessage("");
    else update(input);
  }

  return (
    <div className="mt-8 w-full max-w-3xl">
      <form className="flex flex-col items-center gap-3" onSubmit={start}>
        <label htmlFor="exam-time" className="text-sm text-slate-200">我的开考时间（北京时间 UTC+8）</label>
        <div className="flex flex-wrap justify-center gap-3">
          <input id="exam-time" type="datetime-local" value={input} required max="2099-12-31T23:59"
            className="min-w-0 max-w-full rounded-lg bg-white px-3 py-2 text-slate-950"
            onChange={(event) => setInput(event.target.value)} />
          <button type="submit" className="rounded-lg bg-rose-700 px-5 py-2 font-semibold hover:bg-rose-800">
            {target ? "更新时间" : "开始倒计时"}
          </button>
          {target && <button type="button" className="rounded-lg border border-slate-500 px-4 py-2" onClick={() => update("")}>清除</button>}
        </div>
        <p className="text-sm text-slate-300">时间仅保存在当前浏览器中。</p>
        <p role="status" className="text-rose-200">{message}</p>
      </form>
      {target && remaining !== null && (
        <>
          <p>距个人目标时间 {target.replace("T", " ")}（北京时间）</p>
          {remaining === 0 ? <p role="status" className="mt-4 text-rose-200">已到设定时间。</p> :
            <Counter days={Math.floor(remaining / 86400)} hours={Math.floor(remaining / 3600) % 24}
              minutes={Math.floor(remaining / 60) % 60} seconds={remaining % 60} />}
        </>
      )}
    </div>
  );
}
