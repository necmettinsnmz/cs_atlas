import { useState } from 'react';
import type { Locale } from '../../../types/atlas';

const BUCKET_COUNT = 6;

function simpleHash(key: string): { sum: number; bucket: number } {
  let sum = 0;
  for (let i = 0; i < key.length; i++) {
    sum += key.charCodeAt(i);
  }
  return { sum, bucket: sum % BUCKET_COUNT };
}

interface HashTableSimulatorProps {
  locale: Locale;
}

export function HashTableSimulator({ locale }: HashTableSimulatorProps) {
  const [keys, setKeys] = useState<string[]>(['alice', 'redis', 'tcp', 'sql']);
  const [inputKey, setInputKey] = useState('bob');

  const preview = simpleHash(inputKey.trim() || 'a');

  const buckets: string[][] = Array.from({ length: BUCKET_COUNT }, () => []);
  for (const k of keys) {
    const { bucket } = simpleHash(k);
    buckets[bucket].push(k);
  }

  const addKey = () => {
    const clean = inputKey.trim();
    if (!clean || keys.includes(clean)) return;
    setKeys((prev) => [...prev, clean]);
    setInputKey('');
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/70 p-3.5 space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={inputKey}
          onChange={(e) => setInputKey(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') addKey();
          }}
          placeholder={locale === 'tr' ? 'Anahtar yaz (ör. bob)...' : 'Type a key (e.g. bob)...'}
          className="flex-1 min-w-[140px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-mono text-slate-900 dark:text-slate-100"
        />
        <button
          type="button"
          onClick={addKey}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 cursor-pointer"
        >
          {locale === 'tr' ? 'Ekle (Hash)' : 'Insert'}
        </button>
      </div>

      {inputKey.trim() && (
        <div className="rounded-lg bg-sky-500/10 border border-sky-500/30 px-3 py-1.5 text-[11px] font-mono text-sky-700 dark:text-sky-300">
          hash(&quot;{inputKey.trim()}&quot;) = {preview.sum} % {BUCKET_COUNT} →{' '}
          <strong>Bucket #{preview.bucket}</strong>
        </div>
      )}

      <div className="space-y-1.5">
        {buckets.map((chain, idx) => {
          const hasCollision = chain.length > 1;
          const isTarget = Boolean(inputKey.trim()) && preview.bucket === idx;
          return (
            <div
              key={idx}
              className={[
                'flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition-colors',
                isTarget
                  ? 'border-sky-500 bg-sky-500/10'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80',
              ].join(' ')}
            >
              <span className="font-mono font-bold text-slate-500 w-7 shrink-0">[{idx}]</span>
              <div className="flex flex-wrap items-center gap-1.5 flex-1">
                {chain.length === 0 ? (
                  <span className="text-[11px] text-slate-400 italic">empty</span>
                ) : (
                  chain.map((item) => (
                    <span
                      key={item}
                      onClick={() => setKeys((prev) => prev.filter((k) => k !== item))}
                      title={locale === 'tr' ? 'Silmek için tıkla' : 'Click to remove'}
                      className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 font-mono text-[11px] text-emerald-700 dark:text-emerald-300 cursor-pointer hover:line-through"
                    >
                      {item}
                    </span>
                  ))
                )}
              </div>
              {hasCollision && (
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-300">
                  Collision (Chain)
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
