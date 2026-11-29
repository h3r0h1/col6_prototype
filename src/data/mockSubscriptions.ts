import type { PlanId } from './mockBear'

export interface Subscription {
  id: PlanId
  name: string
  tagline: string
  price: string
  priceNote: string
  features: string[]
  popular?: boolean
}

export const subscriptions: Subscription[] = [
  {
    id: 'S',
    name: 'Zakbeer',
    tagline: 'De kleinste Beer. Altijd bij je.',
    price: 'Gratis',
    priceNote: 'Vergoed vanuit je basisverzekering',
    features: ['AI-psycholoog', 'Spraakgesprekken', 'App-toegang'],
  },
  {
    id: 'M',
    name: 'Tasbeer',
    tagline: 'Voor als je hem dicht bij je wilt houden.',
    price: '€4,99',
    priceNote: 'per maand',
    features: ['Alles van Zakbeer', 'Langere gesprekken', 'Hechtingsscore'],
  },
  {
    id: 'L',
    name: 'Rugbeer',
    tagline: 'Jij draagt hem, hij draagt jou.',
    price: '€14,99',
    priceNote: 'per maand',
    features: ['Alles van Tasbeer', 'Openbare modus', 'Schaamtemeter'],
    popular: true,
  },
  {
    id: 'XL',
    name: 'Levensgroot',
    tagline: 'Voor als Beer je tweede ik is.',
    price: '€29,99',
    priceNote: 'per maand',
    features: ['Alles van Rugbeer', 'Prioriteitsondersteuning', 'Gepersonaliseerde stem'],
  },
]
