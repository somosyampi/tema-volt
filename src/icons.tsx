const ring = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`

const ICONS: Record<string, string[]> = {
  smartphone: ['M8 2.5h8a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5Z', 'M11 18.5h2'],
  laptop: ['M5 5.5A1.5 1.5 0 0 1 6.5 4h11A1.5 1.5 0 0 1 19 5.5V15H5Z', 'M2.5 15h19l-.8 3a1.5 1.5 0 0 1-1.45 1.1H4.75A1.5 1.5 0 0 1 3.3 18Z'],
  tablet: ['M6 2.5h12A1.5 1.5 0 0 1 19.5 4v16a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 20V4A1.5 1.5 0 0 1 6 2.5Z', 'M10.5 18.5h3'],
  monitor: ['M3.5 4h17A1.5 1.5 0 0 1 22 5.5v10a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 15.5v-10A1.5 1.5 0 0 1 3.5 4Z', 'M12 17v3.5', 'M8 20.5h8'],
  tv: ['M3.5 7h17A1.5 1.5 0 0 1 22 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-10A1.5 1.5 0 0 1 3.5 7Z', 'm8 2.5 4 4 4-4'],
  headphones: ['M3.5 17v-4.5a8.5 8.5 0 0 1 17 0V17', 'M3.5 14h2A1.5 1.5 0 0 1 7 15.5v4A1.5 1.5 0 0 1 5.5 21H5a1.5 1.5 0 0 1-1.5-1.5Z', 'M20.5 14h-2a1.5 1.5 0 0 0-1.5 1.5v4a1.5 1.5 0 0 0 1.5 1.5h.5a1.5 1.5 0 0 0 1.5-1.5Z'],
  speaker: ['M7 2.5h10A1.5 1.5 0 0 1 18.5 4v16a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 20V4A1.5 1.5 0 0 1 7 2.5Z', ring(12, 14.5, 3.5), 'M12 7h.01'],
  watch: ['M8 6.5h8A1.5 1.5 0 0 1 17.5 8v8a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 16V8A1.5 1.5 0 0 1 8 6.5Z', 'm9 6.5.6-3.2a1 1 0 0 1 1-.8h2.8a1 1 0 0 1 1 .8l.6 3.2', 'm9 17.5.6 3.2a1 1 0 0 0 1 .8h2.8a1 1 0 0 0 1-.8l.6-3.2', 'M12 9.8V12l1.5 1'],
  camera: ['M4 7h3l1.5-2.5h7L17 7h3a1.5 1.5 0 0 1 1.5 1.5v10A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5v-10A1.5 1.5 0 0 1 4 7Z', ring(12, 13, 3.5)],
  gamepad: ['M7.5 7h9a5 5 0 0 1 4.9 6l-.8 3.9a2.6 2.6 0 0 1-4.6 1.1L14.5 16h-5L8 18a2.6 2.6 0 0 1-4.6-1.1L2.6 13a5 5 0 0 1 4.9-6Z', 'M8 9.5v4', 'M6 11.5h4', 'M15.5 10.5h.01', 'M17.5 12.5h.01'],
  keyboard: ['M3.5 6h17A1.5 1.5 0 0 1 22 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 16.5v-9A1.5 1.5 0 0 1 3.5 6Z', 'M6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 14h.01M18 14h.01', 'M9.5 14h5'],
  mouse: ['M12 2.5a6 6 0 0 1 6 6v7a6 6 0 0 1-12 0v-7a6 6 0 0 1 6-6Z', 'M12 6.5v3'],
  cable: ['M9 2.5v4', 'M15 2.5v4', 'M6.5 6.5h11V11a5.5 5.5 0 0 1-11 0Z', 'M12 16.5v5'],
  battery: ['M4 7h13.5A1.5 1.5 0 0 1 19 8.5v7a1.5 1.5 0 0 1-1.5 1.5H4a1.5 1.5 0 0 1-1.5-1.5v-7A1.5 1.5 0 0 1 4 7Z', 'M21.5 10.5v3', 'm11 9.5-2 2.5h3.5l-2 2.5'],
  bolt: ['M13 2.5 4.5 13.5H11l-1 8 8.5-11H12Z'],
  chip: ['M7.5 6h9A1.5 1.5 0 0 1 18 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 16.5v-9A1.5 1.5 0 0 1 7.5 6Z', 'M10 10h4v4h-4Z', 'M9.5 2.5V6M14.5 2.5V6M9.5 18v3.5M14.5 18v3.5M2.5 9.5H6M2.5 14.5H6M18 9.5h3.5M18 14.5h3.5'],
  wifi: ['M2.5 9a14 14 0 0 1 19 0', 'M5.5 12.5a9.5 9.5 0 0 1 13 0', 'M8.7 15.9a5 5 0 0 1 6.6 0', 'M12 19.5h.01'],
  printer: ['M7 9V3.5h10V9', 'M7 17H4.5A1.5 1.5 0 0 1 3 15.5v-5A1.5 1.5 0 0 1 4.5 9h15a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5H17', 'M7 14h10v6.5H7Z'],
  lightbulb: ['M9 18h6', 'M10 21h4', 'M12 2.5a6.5 6.5 0 0 0-3.8 11.8c.5.4.8 1 .8 1.6V18h6v-2.1c0-.6.3-1.2.8-1.6A6.5 6.5 0 0 0 12 2.5Z'],
  drone: [ring(6, 6, 2.5), ring(18, 6, 2.5), ring(6, 18, 2.5), ring(18, 18, 2.5), 'M10 10h4v4h-4Z', 'm7.8 7.8 2.2 2.2M16.2 7.8 14 10M7.8 16.2l2.2-2.2M16.2 16.2 14 14'],
  bag: ['M6 9.5a6 6 0 0 1 12 0v10A1.5 1.5 0 0 1 16.5 21h-9A1.5 1.5 0 0 1 6 19.5Z', 'M9.5 4.2V4a2.5 2.5 0 0 1 5 0v.2', 'M9 14h6v3.5H9Z'],
  tag: ['M3 4.5v6.3a1.5 1.5 0 0 0 .44 1.06l8.7 8.7a1.5 1.5 0 0 0 2.12 0l6.3-6.3a1.5 1.5 0 0 0 0-2.12l-8.7-8.7A1.5 1.5 0 0 0 10.8 3H4.5A1.5 1.5 0 0 0 3 4.5Z', 'M7.5 7.5h.01'],
  grid: ['M4.5 3.5h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Z', 'M15.5 3.5h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Z', 'M4.5 14.5h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Z', 'M15.5 14.5h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Z'],
  shield: ['M12 2.5 4.5 5.5v6c0 4.6 3.1 8.4 7.5 10 4.4-1.6 7.5-5.4 7.5-10v-6Z', 'm8.8 12 2.2 2.2 4.2-4.4'],
  truck: ['M2.5 6.5A1.5 1.5 0 0 1 4 5h9.5v12h-11Z', 'M13.5 9h4l3.5 3.5V17h-7.5', ring(6.75, 17.5, 1.75), ring(17.25, 17.5, 1.75)],
  card: ['M3.5 5.5h17A1.5 1.5 0 0 1 22 7v10a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 17V7a1.5 1.5 0 0 1 1.5-1.5Z', 'M2 10h20', 'M6 14.5h4'],
  pix: ['M12 3 21 12l-9 9-9-9Z', 'm7.9 7.1 4.1 4.1 4.1-4.1M7.9 16.9l4.1-4.1 4.1 4.1'],
  lock: ['M6.5 10.5h11A1.5 1.5 0 0 1 19 12v7.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5V12a1.5 1.5 0 0 1 1.5-1.5Z', 'M8 10.5V7a4 4 0 0 1 8 0v3.5', 'M12 14.5V17'],
  refresh: ['M20.5 12a8.5 8.5 0 0 1-15.2 5.2', 'M3.5 12a8.5 8.5 0 0 1 15.2-5.2', 'M18.7 2.5v4.3h-4.3', 'M5.3 21.5v-4.3h4.3'],
  support: ['M4.5 13v-1a7.5 7.5 0 0 1 15 0v1', 'M4.5 13h2v5h-2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z', 'M19.5 13h-2v5h2a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1Z', 'M17.5 18v.5a2.5 2.5 0 0 1-2.5 2.5h-2.5'],
  clock: [ring(12, 12, 9), 'M12 7.5V12l3 2'],
  screen: ['M5.5 3.5h13a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z', 'm8.5 15.5 7-7', 'M12 8.5h3.5V12', 'M12 15.5H8.5V12'],
  storage: ['M8.5 2.5h8A1.5 1.5 0 0 1 18 4v16a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20V5Z', 'M10 2.5v3M13 2.5v3M16 2.5v3'],
  signal: ['M4.5 20v-3', 'M9.5 20v-7', 'M14.5 20V9', 'M19.5 20V4.5'],
  bluetooth: ['m7 7.5 10 9.5-5 4.5v-19l5 4.5-10 9.5'],
  droplet: ['M12 3s6.5 6.6 6.5 11.2a6.5 6.5 0 0 1-13 0C5.5 9.6 12 3 12 3Z'],
  gauge: ['M4.2 17.5a8.5 8.5 0 1 1 15.6 0', 'm12 14 3.5-4.5', ring(12, 14.5, 1.2)],
  star: ['m12 3 2.7 5.6 6.1.8-4.5 4.2 1.2 6.1L12 16.7l-5.5 3 1.2-6.1-4.5-4.2 6.1-.8Z'],
  gift: ['M3.5 8h17v4h-17Z', 'M5 12v8.5h14V12', 'M12 8v12.5', 'M12 8c-1.5-3.5-5-4-5-2 0 1.6 2.6 2 5 2Zm0 0c1.5-3.5 5-4 5-2 0 1.6-2.6 2-5 2Z'],
  box: ['M12 2.5 20.5 7v10L12 21.5 3.5 17V7Z', 'M3.5 7 12 11.5 20.5 7', 'M12 11.5v10'],
  arrow: ['M5 12h14', 'm13 6 6 6-6 6'],
  check: ['m5 12.5 4.5 4.5L19 7.5'],
  minus: ['M6 12h12'],
  sliders: ['M4 7h10M18 7h2M4 17h4M12 17h8', ring(16, 7, 2), ring(10, 17, 2)],
  chevron: ['m6 9 6 6 6-6'],
}

const GUESSES: [RegExp, string][] = [
  [/celular|smartphone|iphone|telefon/, 'smartphone'],
  [/notebook|laptop|macbook|ultrabook/, 'laptop'],
  [/tablet|ipad|e-?reader|kindle/, 'tablet'],
  [/monitor|computador|desktop|\bpc\b/, 'monitor'],
  [/\btv|televis|smart ?tv/, 'tv'],
  [/fone|headphone|headset|áudio|audio|earbud/, 'headphones'],
  [/caixa de som|speaker|soundbar|som/, 'speaker'],
  [/rel[oó]gio|watch|vest[ií]vel|wearable/, 'watch'],
  [/c[aâ]mera|foto|filmadora/, 'camera'],
  [/game|console|jogo|gamer/, 'gamepad'],
  [/teclado|keyboard/, 'keyboard'],
  [/mouse/, 'mouse'],
  [/cabo|carregador|adaptador|tomada|usb/, 'cable'],
  [/bateria|power ?bank|energia/, 'battery'],
  [/hardware|processador|placa|componente|pe[çc]a/, 'chip'],
  [/rede|roteador|wi-?fi|internet/, 'wifi'],
  [/impressora|printer/, 'printer'],
  [/casa|home|ilumina|l[aâ]mpada|smart home|automa/, 'lightbulb'],
  [/drone/, 'drone'],
  [/mochila|bolsa|case|capa|maleta|mala|carteira/, 'bag'],
  [/oferta|promo|desconto|outlet|sale/, 'tag'],
  [/armazenamento|mem[oó]ria|ssd|hd\b|pendrive|cart[aã]o de mem/, 'storage'],
]

export const guessIcon = (name: string) => GUESSES.find(([pattern]) => pattern.test(name.toLowerCase()))?.[1] ?? 'grid'

export function Icon({ name, className = 'icon' }: { name: string; className?: string }) {
  const paths = ICONS[name]
  if (!paths) return null

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
