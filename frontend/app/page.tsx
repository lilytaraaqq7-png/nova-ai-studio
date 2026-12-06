
"use client";

import { useState } from "react";
import {
  Sparkles,
  ImagePlus,
  WandSparkles,
  Menu,
  Settings2,
  Layers3,
  History,
  ArrowUp,
  Zap,
  Crown,
  X,
} from "lucide-react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#080b14] text-white">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#080b14]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 shadow-lg shadow-violet-500/20">
              <Sparkles size={23} />
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-wide">
                NOVA <span className="text-violet-400">AI</span>
              </h1>
              <p className="text-[10px] tracking-[3px] text-gray-500">
                CREATIVE STUDIO
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-sm text-gray-400 md:flex">
            <a href="#" className="text-violet-400">الرئيسية</a>
            <a href="#create" className="transition hover:text-white">إنشاء الصور</a>
            <a href="#features" className="transition hover:text-white">الأدوات</a>
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl border border-white/10 p-2 md:hidden"
            aria-label="فتح القائمة"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          <button className="hidden items-center gap-2 rounded-xl border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300 sm:flex">
            <Crown size={16} />
            NOVA Studio
          </button>
        </div>

        {menuOpen && (
          <div className="flex flex-col gap-4 border-t border-white/10 px-5 py-5 text-sm text-gray-300 md:hidden">
            <a href="#" onClick={() => setMenuOpen(false)}>الرئيسية</a>
            <a href="#create" onClick={() => setMenuOpen(false)}>إنشاء الصور</a>
            <a href="#features" onClick={() => setMenuOpen(false)}>الأدوات</a>
          </div>
        )}
      </header>

      <section className="relative px-4 pb-12 pt-16 text-center sm:px-6 sm:pt-24">
        <div className="pointer-events-none absolute left-1/2 top-10 -z-0 h-64 w-64 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[100px]" />

        <div className="relative mx-auto max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-xs text-violet-300">
            <Sparkles size={14} />
            عالم جديد من الإبداع يبدأ هنا
          </div>

          <h2 className="text-4xl font-extrabold leading-tight sm:text-6xl">
            أطلق العنان
            <br />
            <span className="bg-gradient-to-l from-cyan-300 via-violet-400 to-purple-500 bg-clip-text text-transparent">
              لخيالك مع الذكاء الاصطناعي
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-gray-400 sm:text-base">
            حوّل أفكارك إلى صور إبداعية. اكتب وصفك واترك مساحة NOVA
            تقرّب خيالك إلى الواقع.
          </p>
        </div>
      </section>

      <section id="create" className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
        <div className="rounded-3xl border border-white/10 bg-[#101522] p-4 shadow-2xl shadow-violet-950/20 sm:p-7">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <WandSparkles className="text-violet-400" size={21} />
              <h3 className="font-bold">إنشاء صورة جديدة</h3>
            </div>
            <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-gray-400">
              AI IMAGE
            </span>
          </div>

          <label htmlFor="prompt" className="mb-3 block text-sm text-gray-300">
            صف الصورة التي تتخيلها
          </label>

          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="مثلاً: مدينة مستقبلية مذهلة وقت الغروب، إضاءة سينمائية، تفاصيل فائقة الدقة..."
            className="min-h-36 w-full resize-y rounded-2xl border border-white/10 bg-[#080d19] p-4 text-sm leading-8 text-white outline-none transition placeholder:text-gray-600 focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/10"
          />

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Settings2 size={16} />
              إعدادات التوليد ستضاف لاحقاً
            </div>

            <button
              disabled={!prompt.trim()}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-violet-600 to-indigo-500 px-6 py-3 font-bold shadow-lg shadow-violet-900/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
              onClick={() => alert("واجهة التوليد جاهزة، وسيتم ربط محرك الصور لاحقاً.")}
            >
              <Sparkles size={18} />
              توليد الصورة
              <ArrowUp size={17} />
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="rounded-xl bg-violet-500/15 p-3 text-violet-400">
              <ImagePlus size={21} />
            </div>
            <div>
              <p className="text-sm font-bold">توليد الصور</p>
              <p className="mt-1 text-xs text-gray-500">من وصفك النصي</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="rounded-xl bg-cyan-500/15 p-3 text-cyan-400">
              <Layers3 size={21} />
            </div>
            <div>
              <p className="text-sm font-bold">تحرير الصور</p>
              <p className="mt-1 text-xs text-gray-500">أدوات قادمة</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="rounded-xl bg-amber-500/15 p-3 text-amber-400">
              <History size={21} />
            </div>
            <div>
              <p className="text-sm font-bold">سجل الأعمال</p>
              <p className="mt-1 text-xs text-gray-500">قريباً</p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="mb-7 text-center">
          <p className="mb-2 text-xs font-bold tracking-[3px] text-violet-400">
            OUR VISION
          </p>
          <h3 className="text-2xl font-extrabold">إبداع بلا حدود</h3>
          <p className="mt-3 text-sm text-gray-500">
            نبني أدواتك الإبداعية خطوة بخطوة
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["01", "الذكاء الاصطناعي", "مساحة واحدة لأفكارك الإبداعية."],
            ["02", "تجربة احترافية", "واجهة بسيطة وسهلة الاستخدام."],
            ["03", "تطوير مستمر", "منصة تتوسع بأدوات جديدة."],
          ].map(([number, title, description]) => (
            <div key={number} className="rounded-2xl border border-white/10 bg-[#101522] p-6 transition hover:border-violet-500/40">
              <span className="text-sm font-bold text-violet-400">{number}</span>
              <h4 className="mt-4 font-bold">{title}</h4>
              <p className="mt-2 text-sm leading-7 text-gray-500">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 px-4 py-7 text-center">
        <div className="flex items-center justify-center gap-2 text-sm font-bold">
          <Zap size={16} className="text-violet-400" />
          NOVA AI STUDIO
        </div>
        <p className="mt-2 text-xs text-gray-600">
          نصنع المستقبل، فكرة بعد فكرة.
        </p>
      </footer>
    </main>
  );
}
