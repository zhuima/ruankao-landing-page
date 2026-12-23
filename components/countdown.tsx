"use client";
import { FormEvent, useEffect, useRef, useState } from "react";
import { CalendarDays, Pencil, RotateCcw } from "lucide-react";
import { official } from "@/lib/site";
import { Counter } from "./counter";

// The 2025 and 2026 first sessions began on the fourth Saturday of May.
// This study target is an estimate, not a published 2027 exam date.
const reference = "2027-05-22T08:30";
const storageKey = "ruankao.personalExamTime";
const instant = (value: string) => Date.parse(value + ":00+08:00");
const format = (value: string) => value.replace(/^(\d+)-(\d+)-(\d+)T/, "$1 年 $2 月 $3 日 ");

export default function CountDown({ initialNow, title }: { initialNow: number; title: string }) {
  const [now, setNow] = useState(initialNow);
  const [personal, setPersonal] = useState("");
  const [editing, setEditing] = useState(false);
  const [input, setInput] = useState(reference);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const editButton = useRef<HTMLButtonElement>(null);
  const target = personal || reference;
  const end = instant(target);
  const remaining = Math.max(0, Math.ceil((end - now) / 1000));

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved && /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(saved) && instant(saved) > Date.now()) {
        setPersonal(saved);
      }
    } catch { /* The reference countdown also works with storage disabled. */ }
  }, []);

  useEffect(() => {
    // Use wall clock time so a throttled or sleeping tab never loses seconds.
    let timer: number;
    function tick() {
      window.clearTimeout(timer);
      const current = Date.now();
      setNow(current);
      if (current < end) timer = window.setTimeout(tick, 1000 - current % 1000);
    }
    tick();
    document.addEventListener("visibilitychange", tick);
    window.addEventListener("pageshow", tick);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", tick);
      window.removeEventListener("pageshow", tick);
    };
  }, [end]);

  function update(value: string) {
    setNow(Date.now());
    setPersonal(value);
    setEditing(false);
    setNotice("");
    try {
      if (value) localStorage.setItem(storageKey, value);
      else localStorage.removeItem(storageKey);
    } catch {
      setNotice("浏览器未允许保存设置，本次计时仍可使用。");
    }
    editButton.current?.focus();
  }

  function save(event: FormEvent) {
    event.preventDefault();
    if (!(instant(input) > Date.now())) {
      setError("请选择未来的开考时间。");
      return;
    }
    update(input);
  }

  return (
    <div className="w-full max-w-4xl">
      <h1 className="font-bold tracking-tight">{personal ? "我的软考倒计时" : title}</h1>
      <p className="exam-target">
        <CalendarDays size={18} aria-hidden="true" />
        <span>{personal ? "我的场次" : "备考参考时间（预估）"}</span>
        <time dateTime={target + ":00+08:00"}>{format(target)} 北京时间</time>
      </p>
      <Counter days={Math.floor(remaining / 86400)} hours={Math.floor(remaining / 3600) % 24}
        minutes={Math.floor(remaining / 60) % 60} seconds={remaining % 60} />
      {remaining === 0 && <p role="status" className="mb-3 text-rose-200">
        {personal ? "已到你设置的开考时间。" : "已到备考参考时间，请按准考证设置个人场次。"}
      </p>}
      <p className="text-sm leading-6 text-slate-300 sm:text-base">
        {!personal && <span className="block sm:inline">参考时间按近两年首场推算。</span>}实际考试时间以
        <a href={official.plan} className="underline underline-offset-4 hover:text-white">官方通知</a>和
        <a href={official.ticket} className="whitespace-nowrap underline underline-offset-4 hover:text-white">准考证</a>为准。
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <button ref={editButton} type="button" className="exam-action" aria-expanded={editing}
          aria-controls="exam-settings" onClick={() => {
            setInput(target);
            setError("");
            setEditing(!editing);
          }}>
          <Pencil size={15} aria-hidden="true" />{editing ? "收起设置" : personal ? "修改我的场次" : "设置我的场次"}
        </button>
        {personal && <button type="button" className="exam-action" onClick={() => update("")}>
          <RotateCcw size={15} aria-hidden="true" />恢复默认
        </button>}
      </div>
      <div id="exam-settings" hidden={!editing}>
        {editing && <form className="mt-5 flex flex-col items-center gap-3" onSubmit={save}>
          <label htmlFor="exam-time" className="text-sm text-slate-200">准考证上的开考时间（北京时间）</label>
          <div className="flex w-full flex-wrap justify-center gap-2">
            <input id="exam-time" type="datetime-local" value={input} required max="2099-12-31T23:59"
              className="min-w-0 max-w-full rounded-lg bg-white px-3 py-2 text-slate-950"
              onChange={event => { setInput(event.target.value); setError(""); }} />
            <button type="submit" className="rounded-lg bg-rose-700 px-5 py-2 font-semibold hover:bg-rose-800">保存</button>
          </div>
          {error && <p role="alert" className="text-sm text-rose-200">{error}</p>}
          <p className="text-sm text-slate-300">时间仅保存在当前浏览器中。</p>
        </form>}
      </div>
      {notice && <p role="status" className="mt-3 text-rose-200">{notice}</p>}
    </div>
  );
}
