import { createFileRoute } from '@tanstack/react-router'
import { ContactLink, ExternalLink, LegalPage, LegalSection } from '#/components/LegalPage'
import { HOST, PUBLISHER, SITE_HOST, SOURCE_URL } from '#/legal'

export const Route = createFileRoute('/mentions-legales')({
  head: () => ({ meta: [{ title: 'Mentions légales, calculateur pour Flip 7' }] }),
  component: LegalNotice,
})

function LegalNotice() {
  return (
    <LegalPage title="Mentions légales">
      <LegalSection title="Éditeur">
        <p>
          Le site {SITE_HOST} est un projet personnel et gratuit, édité par {PUBLISHER}, particulier, à titre
          non professionnel.
        </p>
        <p>Directeur de la publication : {PUBLISHER}.</p>
        <p>Contact : <ContactLink /></p>
      </LegalSection>

      <LegalSection title="Hébergeur">
        <p>
          {HOST.name}
          <br />
          {HOST.address}
          <br />
          Téléphone : {HOST.phone}
          <br />
          <ExternalLink href={HOST.website}>{HOST.website.replace('https://', '')}</ExternalLink>
        </p>
      </LegalSection>

      <LegalSection title="Flip 7">
        <p>
          Ce calculateur n'est ni édité, ni approuvé, ni sponsorisé par les créateurs ou les éditeurs du jeu
          Flip 7. Le nom du jeu, ses règles écrites et ses illustrations appartiennent à leurs titulaires. Le
          nom sert ici à indiquer pour quel jeu les points sont comptés.
        </p>
        <p>
          Si vous détenez des droits sur le jeu et qu'un élément du site vous pose problème, écrivez à{' '}
          <ContactLink />.
        </p>
      </LegalSection>

      <LegalSection title="Code source">
        <p>
          Le code est consultable sur <ExternalLink href={SOURCE_URL}>GitHub</ExternalLink>.
        </p>
      </LegalSection>

      <LegalSection title="Exactitude des scores">
        <p>
          Le calculateur est fourni en l'état. En cas de désaccord autour de la table, la règle du jeu fait foi.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
