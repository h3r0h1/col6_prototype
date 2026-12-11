export interface Subscription {
  name: string
  tagline: string
  price: string
  priceNote: string
  features: string[]
}

export const subscription: Subscription = {
  name: 'Buddy',
  tagline: 'Jouw persoonlijke metgezel.',
  price: '€9,99',
  priceNote: 'per maand',
  features: ['AI-psycholoog', 'Spraakgesprekken', 'App-toegang', 'Hechtingsscore'],
}
