export const WATCHES = [
  {
    id: 'sovereign-noir',
    name: 'Sovereign Noir',
    line: 'Grande Complication',
    price: 48500,
    dial: '#0d0d10',
    metal: '#d4b46a',
    strap: '#1a1208',
    accent: '#d4b46a',
    movement: 'Calibre AU-901, Manufacture',
    caseSize: '41 mm',
    material: '18k Yellow Gold',
    reserve: '72 hours',
    water: '50 m',
    limited: 'Limited to 250 pieces',
    story:
      'A tourbillon-equipped masterwork in 18k yellow gold. The onyx-black dial is lacquered by hand through fourteen layers, each polished to a mirror before the next is applied.'
  },
  {
    id: 'meridian-azur',
    name: 'Meridian Azur',
    line: 'Dress Collection',
    price: 23900,
    dial: '#10243e',
    metal: '#cfd4dc',
    strap: '#101c2e',
    accent: '#8fb4e3',
    movement: 'Calibre AU-310, Automatic',
    caseSize: '39 mm',
    material: '950 Platinum',
    reserve: '65 hours',
    water: '100 m',
    limited: 'Boutique exclusive',
    story:
      'A platinum dress watch with a sunburst dial the colour of the Atlantic at dusk. Guilloché waves radiate from the centre, engraved on a hand-turned rose lathe from 1904.'
  },
  {
    id: 'heritage-blanc',
    name: 'Heritage Blanc',
    line: 'Classique',
    price: 18200,
    dial: '#f3efe6',
    metal: '#e0c88f',
    strap: '#2b1d10',
    accent: '#a8894e',
    movement: 'Calibre AU-115, Hand-wound',
    caseSize: '38 mm',
    material: '18k Rose Gold',
    reserve: '56 hours',
    water: '30 m',
    limited: 'Numbered edition',
    story:
      'Our founder’s original 1928 design, reissued with a grand feu enamel dial fired at 830°C. Each dial survives the kiln or is destroyed — fewer than half endure.'
  },
  {
    id: 'abyss-chronometre',
    name: 'Abyss Chronomètre',
    line: 'Sport Élégance',
    price: 31400,
    dial: '#07130d',
    metal: '#c8cdd4',
    strap: '#0a1510',
    accent: '#57c78f',
    movement: 'Calibre AU-520, Automatic COSC',
    caseSize: '42 mm',
    material: 'Grade 5 Titanium',
    reserve: '80 hours',
    water: '300 m',
    limited: 'Limited to 500 pieces',
    story:
      'A titanium chronometer certified to 300 metres, its forest-green dial cut from a single wafer of aventurine. Built for depth, finished for candlelight.'
  },
  {
    id: 'celeste-lune',
    name: 'Céleste Lune',
    line: 'Astronomique',
    price: 56700,
    dial: '#1a1030',
    metal: '#d4b46a',
    strap: '#160e26',
    accent: '#b39ddb',
    movement: 'Calibre AU-780, Moonphase',
    caseSize: '40 mm',
    material: '18k Yellow Gold',
    reserve: '70 hours',
    water: '30 m',
    limited: 'Limited to 88 pieces',
    story:
      'An astronomical moonphase accurate to one day in 122 years. The aventurine-glass sky carries a moon of hand-hammered white gold across a field of midnight violet.'
  },
  {
    id: 'carbone-gt',
    name: 'Carbone GT',
    line: 'Sport Élégance',
    price: 27800,
    dial: '#141414',
    metal: '#2e2e33',
    strap: '#1c1c1e',
    accent: '#e05545',
    movement: 'Calibre AU-610, Flyback Chronograph',
    caseSize: '43 mm',
    material: 'Forged Carbon & DLC Steel',
    reserve: '62 hours',
    water: '100 m',
    limited: 'Limited to 300 pieces',
    story:
      'A flyback chronograph in forged carbon, born from a partnership with an endurance-racing scuderia. Every case pattern is unrepeatable, like a fingerprint in composite.'
  }
]

export const formatPrice = (n) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
