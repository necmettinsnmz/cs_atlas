import { useState } from 'react';
import { Lock, Unlock, ShieldCheck, ShieldAlert } from 'lucide-react';
import type { Locale } from '../../../types/atlas';

interface PublicKeySimulatorProps {
  locale: Locale;
}

function tinyDigest(str: string): string {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0').toUpperCase();
}

export function PublicKeySimulator({ locale }: PublicKeySimulatorProps) {
  const [tab, setTab] = useState<'encrypt' | 'sign'>('encrypt');
  const [message, setMessage] = useState('Pay Alice $50');
  const [encrypted, setEncrypted] = useState(false);
  const [decrypted, setDecrypted] = useState(false);

  const [signedMsg, setSignedMsg] = useState('Deploy v0.2.0');
  const [signature, setSignature] = useState<string | null>(null);

  const currentDigest = tinyDigest(signedMsg);
  const isSignatureValid = signature !== null && signature === currentDigest;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/70 p-3.5 space-y-3">
      <div className="flex rounded-lg bg-slate-200/80 dark:bg-slate-800 p-0.5 text-[11px] font-semibold">
        <button
          type="button"
          onClick={() => setTab('encrypt')}
          className={[
            'flex-1 py-1 rounded-md cursor-pointer',
            tab === 'encrypt'
              ? 'bg-white dark:bg-slate-700 text-fuchsia-600 dark:text-fuchsia-300 shadow-sm'
              : 'text-slate-500',
          ].join(' ')}
        >
          {locale === 'tr' ? 'Şifreleme (Gizlilik)' : 'Encrypt (Secrecy)'}
        </button>
        <button
          type="button"
          onClick={() => setTab('sign')}
          className={[
            'flex-1 py-1 rounded-md cursor-pointer',
            tab === 'sign'
              ? 'bg-white dark:bg-slate-700 text-sky-600 dark:text-sky-300 shadow-sm'
              : 'text-slate-500',
          ].join(' ')}
        >
          {locale === 'tr' ? 'Dijital İmza (Doğrulama)' : 'Digital Signature'}
        </button>
      </div>

      {tab === 'encrypt' ? (
        <div className="space-y-2.5 text-xs">
          <input
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setEncrypted(false);
              setDecrypted(false);
            }}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 font-mono text-xs"
          />

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setEncrypted(true);
                setDecrypted(false);
              }}
              className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-semibold cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{locale === 'tr' ? 'Bob Public Key ile Kilitle' : 'Encrypt (Bob Public)'}</span>
            </button>
            <button
              type="button"
              disabled={!encrypted}
              onClick={() => setDecrypted(true)}
              className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-fuchsia-500 text-white font-semibold disabled:opacity-40 cursor-pointer"
            >
              <Unlock className="w-3.5 h-3.5" />
              <span>{locale === 'tr' ? 'Bob Private Key ile Aç' : 'Decrypt (Bob Private)'}</span>
            </button>
          </div>

          <div className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2.5 font-mono text-[11px] break-all">
            {!encrypted
              ? `Plaintext: "${message}"`
              : !decrypted
                ? `Ciphertext (Safe on Wire): 0x${tinyDigest(message)}F9A2C1...`
                : `Decrypted by Bob: "${message}" ✓`}
          </div>
        </div>
      ) : (
        <div className="space-y-2.5 text-xs">
          <input
            value={signedMsg}
            onChange={(e) => setSignedMsg(e.target.value)}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 font-mono text-xs"
          />

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setSignature(tinyDigest(signedMsg))}
              className="flex-1 py-1.5 rounded-lg bg-sky-500 text-slate-950 font-semibold cursor-pointer"
            >
              {locale === 'tr' ? 'Private Key ile İmzala' : 'Sign (Private Key)'}
            </button>
            <button
              type="button"
              disabled={!signature}
              onClick={() => setSignedMsg((m) => (m.endsWith('!') ? m.slice(0, -1) : `${m}!`))}
              className="px-3 py-1.5 rounded-lg bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30 font-semibold disabled:opacity-40 cursor-pointer"
            >
              {locale === 'tr' ? 'Mesajı Değiştir' : 'Tamper'}
            </button>
          </div>

          {signature && (
            <div
              className={[
                'flex items-center gap-2 rounded-lg px-3 py-2 border text-xs font-mono',
                isSignatureValid
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                  : 'bg-rose-500/15 border-rose-500/40 text-rose-700 dark:text-rose-300',
              ].join(' ')}
            >
              {isSignatureValid ? (
                <ShieldCheck className="w-4 h-4 shrink-0" />
              ) : (
                <ShieldAlert className="w-4 h-4 shrink-0" />
              )}
              <span>
                {isSignatureValid
                  ? `Public Key Verify OK (sig=${signature})`
                  : `TAMPER DETECTED! sig=${signature} ≠ ${currentDigest}`}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
