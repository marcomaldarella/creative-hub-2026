/**
 * Social del footer divisi per spazio dell'hub (04/12/2026) — idempotente.
 *
 * Sostituisce la vecchia lista piatta `siteSettings.social` con
 * `siteSettings.socialGroups`: un gruppo per spazio, ognuno coi suoi
 * profili. È l'UNICO posto da cui si governa la colonna social del piede.
 *
 * Link verificati sui siti ufficiali dei tre spazi (bologna-creativehub.it,
 * creativehub.academy, creative-hub.studio) + quelli passati dal cliente.
 * Il coworking non ha profili suoi: sta sotto i canali generali dell'hub.
 *
 * Uso: node scripts/seed-social-spazi.mjs [--dry-run] [--keep-legacy]
 */
import 'dotenv/config'
import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { createClient } from '@sanity/client'

const dry = process.argv.includes('--dry-run')
const keepLegacy = process.argv.includes('--keep-legacy')

/* il token in .env.local è in sola lettura: per scrivere serve quello
   del CLI (come gli altri seed del repo) */
const cliToken = () => {
  try {
    return JSON.parse(
      readFileSync(join(homedir(), '.config/sanity/config.json'), 'utf8')
    ).authToken
  } catch {
    return undefined
  }
}

const client = createClient({
  projectId: 'if3942oc',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token: cliToken() ?? process.env.SANITY_API_TOKEN,
  useCdn: false,
})

const link = (label, url) => ({
  _key: label.toLowerCase(),
  _type: 'socialLink',
  label,
  url,
})

const GRUPPI = [
  {
    _key: 'hub',
    _type: 'socialGroup',
    label: { _type: 'localeString', it: 'Hub e coworking', en: 'Hub & coworking' },
    links: [
      link('Instagram', 'https://www.instagram.com/creative.hub.bologna/'),
      link('Facebook', 'https://www.facebook.com/Bolognacreativehub'),
      link('LinkedIn', 'https://www.linkedin.com/company/bologna-creativehub/'),
      link(
        'YouTube',
        'https://www.youtube.com/channel/UC7m00ZO8tAk5VV1GTP1alrA'
      ),
    ],
  },
  {
    _key: 'academy',
    _type: 'socialGroup',
    label: { _type: 'localeString', it: 'Academy', en: 'Academy' },
    links: [
      link('Instagram', 'https://www.instagram.com/creative.hub.academy/'),
      link('Facebook', 'https://www.facebook.com/creative.hub.academy.bologna'),
      link(
        'LinkedIn',
        'https://www.linkedin.com/company/creative-hub-academy-bologna/'
      ),
      link('YouTube', 'https://www.youtube.com/@creative.hub.academy'),
    ],
  },
  {
    _key: 'studio',
    _type: 'socialGroup',
    label: { _type: 'localeString', it: 'Studio', en: 'Studio' },
    links: [
      link(
        'Instagram',
        'https://www.instagram.com/creativehubsslrecordingstudio/'
      ),
      link(
        'Facebook',
        'https://www.facebook.com/CreativeHubSSLRecordingStudio'
      ),
    ],
  },
]

const main = async () => {
  const prima = await client.fetch(
    '*[_type == "siteSettings"][0]{_id, social, socialGroups}'
  )
  if (!prima?._id) throw new Error('siteSettings non trovato')

  const totale = GRUPPI.reduce((n, g) => n + g.links.length, 0)
  console.log(
    `siteSettings ${prima._id}: ${prima.social?.length ?? 0} social piatti, ` +
      `${prima.socialGroups?.length ?? 0} gruppi → ${GRUPPI.length} gruppi / ${totale} profili`
  )
  if (dry) {
    console.log(JSON.stringify(GRUPPI, null, 2))
    return
  }

  let patch = client.patch(prima._id).set({ socialGroups: GRUPPI })
  if (!keepLegacy) patch = patch.unset(['social'])
  await patch.commit()

  const dopo = await client.fetch(
    '*[_type == "siteSettings"][0]{social, socialGroups}'
  )
  for (const g of dopo.socialGroups ?? []) {
    console.log(`  ${g.label?.it}: ${g.links.map((x) => x.label).join(' · ')}`)
  }
  console.log(`lista piatta: ${dopo.social ? 'ancora presente' : 'rimossa'}`)
}

main().catch((e) => {
  console.error(e.message)
  process.exit(1)
})
