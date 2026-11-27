import { useState } from 'react';
import { RotateCcw, Bug, ShieldCheck, AlertTriangle, Rocket } from 'lucide-react';
import type { Locale } from '../../../types/atlas';

interface CanaryDeploySimulatorProps {
  locale: Locale;
}

type DeployStrategy = 'big-bang' | 'blue-green' | 'canary';

export function CanaryDeploySimulator({ locale }: CanaryDeploySimulatorProps) {
  const [strategy, setStrategy] = useState<DeployStrategy>('canary');
  const [v2Percent, setV2Percent] = useState<number>(5);
  const [bugActive, setBugActive] = useState<boolean>(false);

  const handleStrategyChange = (next: DeployStrategy) => {
    setStrategy(next);
    if (next === 'big-bang') {
      setV2Percent(100);
    } else if (next === 'blue-green') {
      setV2Percent(100);
    } else {
      setV2Percent(5);
    }
  };

  const handleRollback = () => {
    setV2Percent(0);
  };

  const v1Percent = 100 - v2Percent;
  const affectedPercent = bugActive ? v2Percent : 0;
  const healthyPercent = 100 - affectedPercent;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/70 p-3.5 space-y-3">
      {/* Strategy Switcher */}
      <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-200/80 dark:bg-slate-800 p-0.5 text-[11px] font-semibold">
        {(
          [
            {
              id: 'big-bang',
              tr: 'Big Bang (%100)',
              en: 'Big Bang (100%)',
            },
            {
              id: 'blue-green',
              tr: 'Blue-Green',
              en: 'Blue-Green',
            },
            {
              id: 'canary',
              tr: 'Canary (Kademeli)',
              en: 'Canary (Gradual)',
            },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleStrategyChange(item.id)}
            className={[
              'py-1.5 px-1.5 rounded-md transition-colors cursor-pointer truncate',
              strategy === item.id
                ? 'bg-white dark:bg-slate-700 text-teal-600 dark:text-teal-300 shadow-sm'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200',
            ].join(' ')}
          >
            {locale === 'tr' ? item.tr : item.en}
          </button>
        ))}
      </div>

      {/* Traffic Split Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-semibold">
          <span className="text-sky-600 dark:text-sky-400">
            v1 {locale === 'tr' ? '(Eski / Kararlı)' : '(Stable)'}: {v1Percent}%
          </span>
          <span
            className={
              bugActive && v2Percent > 0
                ? 'text-rose-600 dark:text-rose-400'
                : 'text-teal-600 dark:text-teal-400'
            }
          >
            v2 {locale === 'tr' ? '(Yeni Sürüm)' : '(New Release)'}: {v2Percent}%
          </span>
        </div>

        <div className="h-4 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden flex">
          <div
            className="h-full bg-sky-500 transition-all duration-300"
            style={{ width: `${v1Percent}%` }}
          />
          <div
            className={`h-full transition-all duration-300 ${
              bugActive ? 'bg-rose-500' : 'bg-teal-500'
            }`}
            style={{ width: `${v2Percent}%` }}
          />
        </div>
      </div>

      {/* Strategy-Specific Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        {strategy === 'canary' && (
          <div className="flex flex-wrap items-center gap-1">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 mr-1">
              {locale === 'tr' ? 'v2 Trafiği:' : 'v2 Traffic:'}
            </span>
            {[0, 5, 25, 50, 100].map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => setV2Percent(pct)}
                className={[
                  'px-2 py-1 rounded-md font-mono text-[11px] font-semibold border cursor-pointer transition-colors',
                  v2Percent === pct
                    ? 'bg-teal-500 text-slate-950 border-teal-500'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300',
                ].join(' ')}
              >
                {pct}%
              </button>
            ))}
          </div>
        )}

        {strategy === 'blue-green' && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setV2Percent(0)}
              className={[
                'px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer border',
                v2Percent === 0
                  ? 'bg-sky-500 text-slate-950 border-sky-500'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300',
              ].join(' ')}
            >
              Blue (v1 - 100%)
            </button>
            <button
              type="button"
              onClick={() => setV2Percent(100)}
              className={[
                'px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer border',
                v2Percent === 100
                  ? 'bg-teal-500 text-slate-950 border-teal-500'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300',
              ].join(' ')}
            >
              Green (v2 - 100%)
            </button>
          </div>
        )}

        {strategy === 'big-bang' && (
          <button
            type="button"
            onClick={() => setV2Percent(100)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-500 text-slate-950 text-[11px] font-semibold cursor-pointer"
          >
            <Rocket className="w-3.5 h-3.5" />
            <span>{locale === 'tr' ? 'v2’yi Tüm Sunuculara Bas (%100)' : 'Push v2 to All Servers (100%)'}</span>
          </button>
        )}

        <div className="flex items-center gap-1.5 ml-auto">
          <button
            type="button"
            onClick={() => setBugActive((prev) => !prev)}
            className={[
              'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer transition-colors',
              bugActive
                ? 'bg-rose-500/20 border-rose-500 text-rose-700 dark:text-rose-300'
                : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200',
            ].join(' ')}
          >
            <Bug className="w-3.5 h-3.5" />
            <span>
              {bugActive
                ? locale === 'tr'
                  ? 'v2 Hatalı (Aktif)'
                  : 'v2 Bug Active'
                : locale === 'tr'
                  ? 'v2’ye Gizli Hata Ekle'
                  : 'Inject Bug in v2'}
            </span>
          </button>

          <button
            type="button"
            disabled={v2Percent === 0 || strategy === 'big-bang'}
            onClick={handleRollback}
            title={
              strategy === 'big-bang'
                ? locale === 'tr'
                  ? 'Big Bang’de eski v1 sunucusu silindiği için anında geri alınamaz!'
                  : 'In Big Bang, v1 was overwritten—no instant rollback!'
                : undefined
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-900 dark:bg-amber-400 text-white dark:text-slate-950 disabled:opacity-40 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{locale === 'tr' ? 'Anında Geri Al (Rollback)' : 'Instant Rollback'}</span>
          </button>
        </div>
      </div>

      {/* Live Metrics Grid */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-lg bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 p-2.5">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {locale === 'tr' ? 'Sağlıklı Kullanıcılar' : 'Healthy Users'}
          </div>
          <div className="mt-0.5 font-mono text-base font-bold text-emerald-600 dark:text-emerald-400">
            {healthyPercent}%
          </div>
        </div>
        <div className="rounded-lg bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 p-2.5">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {locale === 'tr' ? 'Hata Gören Kullanıcılar' : 'Users Seeing Errors'}
          </div>
          <div
            className={`mt-0.5 font-mono text-base font-bold ${
              affectedPercent > 0
                ? 'text-rose-600 dark:text-rose-400'
                : 'text-slate-700 dark:text-slate-200'
            }`}
          >
            {affectedPercent}%
          </div>
        </div>
      </div>

      {/* Pedagogical Verdict Banner */}
      <div
        className={[
          'rounded-lg border px-3 py-2 text-[11px] leading-relaxed flex items-start gap-2',
          affectedPercent >= 50
            ? 'bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-200'
            : affectedPercent > 0
              ? 'bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-200'
              : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200',
        ].join(' ')}
      >
        {affectedPercent > 0 ? (
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
        ) : (
          <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
        )}
        <span>
          {affectedPercent === 0
            ? locale === 'tr'
              ? 'Sistem sağlıklı (%100 başarı). Canary veya Blue-Green seçiliyken "v2’ye Gizli Hata Ekle" butonuna basıp farkı gör!'
              : 'All users healthy (100%). Try injecting a bug in v2 and comparing Big Bang vs Canary!'
            : strategy === 'big-bang'
              ? locale === 'tr'
                ? `Felaket! %${affectedPercent} kullanıcının tamamı hata görüyor ve Big Bang eski v1’i ezdiği için anında Rollback yapamıyorsun — yeni yama derlenene kadar herkes bekliyor.`
                : `Outage! ${affectedPercent}% of users see errors, and Big Bang overwrote v1 so you cannot roll back instantly.`
              : affectedPercent <= 25
                ? locale === 'tr'
                  ? `Blast Radius (etki alanı) sadece %${affectedPercent} ile sınırlı kaldı! Hata alarmı çalar çalmaz "Anında Geri Al" diyerek %${100 - affectedPercent} kullanıcıyı hiç etkilemeden kurtarabilirsin.`
                  : `Blast radius stayed capped at ${affectedPercent}%! Trigger Instant Rollback right now to protect the remaining ${100 - affectedPercent}% of users.`
                : locale === 'tr'
                  ? `Şu an %${affectedPercent} kullanıcı v2 hatasını görüyor; ama eski v1 hâlâ sıcak beklediği için "Anında Geri Al" ile 1 saniyede düzeltebilirsin.`
                  : `${affectedPercent}% of users see errors right now, yet because v1 is kept warm you can revert to 0% errors in 1 click.`}
        </span>
      </div>
    </div>
  );
}
