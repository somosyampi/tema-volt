'use client'

import { useEffect, useState } from 'react'

// ponytail: fuso fixo de Brasília (UTC−3, sem horário de verão desde 2019); se ele voltar, use o Intl com America/Sao_Paulo.
const BRASILIA = -3 * 3_600_000
const DAY = 86_400_000

function deadline(mode: string, end: string | null, now: number) {
  if (mode === 'daily') return (Math.floor((now + BRASILIA) / DAY) + 1) * DAY - BRASILIA
  const found = end?.trim().match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?$/)
  if (!found) return null
  const [year, month, day, hour, minute] = found.slice(1).map((part, index) => Number(part ?? (index === 3 ? 23 : 59)))
  const time = new Date(Date.UTC(year, month - 1, day, hour, minute))
  // O Date.UTC aceita 30/02 e 25:00 e os leva adiante no calendário: a data que não volta igual veio digitada errada.
  if (time.getUTCMonth() !== month - 1 || time.getUTCDate() !== day || time.getUTCHours() !== hour || time.getUTCMinutes() !== minute) return null
  return time.getTime() - BRASILIA
}

const LABELS = { days: 'dias', hours: 'horas', minutes: 'min', seconds: 'seg', over: 'Oferta encerrada' }

type Props = { mode: string; end: string | null; labels?: Partial<typeof LABELS> }

export function Countdown({ mode, end, labels }: Props) {
  const t = { ...LABELS, ...labels }
  // No servidor fica em branco: o HTML vai para o cache e o relógio certo é o do navegador.
  const [now, setNow] = useState(() => (typeof window === 'undefined' ? null : Date.now()))

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const target = deadline(mode, end, now ?? 0)
  if (target === null) return null
  const left = now === null ? null : Math.max(0, Math.floor((target - now) / 1000))
  if (left === 0) return <p className="countdown countdown-over">{t.over}</p>

  const units: [number | null, string][] = [
    [left === null ? null : Math.floor(left / 86_400), t.days],
    [left === null ? null : Math.floor(left / 3600) % 24, t.hours],
    [left === null ? null : Math.floor(left / 60) % 60, t.minutes],
    [left === null ? null : left % 60, t.seconds],
  ]

  return (
    <p className="countdown" role="timer">
      {units.map(([value, label], index) =>
        index === 0 && (mode === 'daily' || value === 0) ? null : (
          <span key={label}>
            <b>{value === null ? '--' : String(value).padStart(2, '0')}</b> {label}
          </span>
        ),
      )}
    </p>
  )
}
