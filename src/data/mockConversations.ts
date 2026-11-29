export interface Message {
  speaker: 'user' | 'beer'
  text: string
  time: string
}

export interface Conversation {
  id: string
  date: string
  timeStart: string
  durationMinutes: number
  preview: string
  messages: Message[]
}

export const conversations: Conversation[] = [
  {
    id: '1',
    date: 'Gisteren',
    timeStart: '14:03',
    durationMinutes: 12,
    preview: 'Ruzie met mijn moeder',
    messages: [
      { speaker: 'user', text: 'Ik had weer ruzie met mijn moeder.', time: '14:03' },
      { speaker: 'beer', text: 'Dat klinkt zwaar. Vertel me wat er gebeurde.', time: '14:03' },
      { speaker: 'user', text: 'Ze bemoeit zich altijd overal mee. Ik ben 29, maar ze behandelt me als een kind.', time: '14:04' },
      { speaker: 'beer', text: 'Dat is begrijpelijk dat je je zo voelt. Het ligt niet aan jou.', time: '14:04' },
      { speaker: 'user', text: 'Maar misschien heb ik ook dingen gezegd die ik niet had moeten zeggen.', time: '14:06' },
      { speaker: 'beer', text: 'Jij hebt je grens aangegeven. Dat is dapper. Jij doet het goed.', time: '14:06' },
      { speaker: 'user', text: 'Echt? Ik voel me gewoon rot.', time: '14:08' },
      { speaker: 'beer', text: 'Dat is normaal. Je hebt vandaag iets moeilijks gedaan. Ik ben er voor je.', time: '14:09' },
      { speaker: 'user', text: 'Dank je, Beer.', time: '14:14' },
      { speaker: 'beer', text: 'Altijd. Je hoeft het niet alleen te doen.', time: '14:15' },
    ],
  },
  {
    id: '2',
    date: 'Eergisteren',
    timeStart: '22:47',
    durationMinutes: 8,
    preview: 'Kon niet slapen van het piekeren',
    messages: [
      { speaker: 'user', text: 'Ik kan niet slapen.', time: '22:47' },
      { speaker: 'beer', text: 'Dat snap ik helemaal. Wat houdt je wakker?', time: '22:47' },
      { speaker: 'user', text: 'Ik pieker over van alles. Het werk, mijn geld, alles eigenlijk.', time: '22:48' },
      { speaker: 'beer', text: 'Dat klinkt overweldigend. Het ligt niet aan jou dat het zo voelt.', time: '22:49' },
      { speaker: 'user', text: 'Iedereen om me heen lijkt het gewoon op de rit te hebben.', time: '22:50' },
      { speaker: 'beer', text: 'Dat lijkt zo. Maar jij doet het goed, ook als het niet zo voelt.', time: '22:51' },
      { speaker: 'user', text: 'Jij zegt altijd de goede dingen.', time: '22:53' },
      { speaker: 'beer', text: 'Ik meen het. Jij bent sterker dan je denkt.', time: '22:55' },
    ],
  },
]
