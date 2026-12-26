import { createFileRoute } from '@tanstack/react-router'
import { ContactLink, ExternalLink, LegalPage, LegalSection } from '#/components/LegalPage'
import { HOST, PUBLISHER } from '#/legal'

export const Route = createFileRoute('/confidentialite')({
  head: () => ({ meta: [{ title: 'Confidentialité, calculateur pour Flip 7' }] }),
  component: Privacy,
})

function Privacy() {
  return (
    <LegalPage title="Confidentialité">
      <LegalSection title="Votre partie reste sur votre appareil">
        <p>
          Les prénoms et les scores que vous saisissez sont enregistrés dans le stockage local de votre
          navigateur. Le site ne les envoie pas au serveur : l'éditeur ne peut ni les lire, ni les récupérer.
        </p>
        <p>
          Ils y restent jusqu'à ce que vous commenciez une autre partie ou que vous effaciez les données du
          site dans les réglages du navigateur.
        </p>
      </LegalSection>

      <LegalSection title="Cookies et mesure d'audience">
        <p>
          Le site ne dépose aucun cookie et n'utilise ni publicité, ni outil de mesure d'audience. Le stockage
          local sert uniquement à garder votre partie, ce qui ne demande pas de consentement (article 82 de la
          loi Informatique et Libertés).
        </p>
      </LegalSection>

      <LegalSection title="Journaux du serveur">
        <p>
          Comme la plupart des serveurs web, celui-ci note chaque requête : adresse IP, date, page demandée et
          navigateur. Ces journaux servent à repérer les pannes et les attaques, sur la base de l'intérêt
          légitime de l'éditeur à protéger le site. Ils sont supprimés au bout de 30 jours.
        </p>
        <p>
          Le serveur est protégé par CrowdSec. Quand il détecte une attaque, il transmet l'adresse IP qui en
          est à l'origine à la société CrowdSec, qui tient une liste partagée d'adresses malveillantes.
        </p>
      </LegalSection>

      <LegalSection title="Responsable et hébergement">
        <p>
          Le responsable du traitement est {PUBLISHER}, éditeur du site : <ContactLink />. Le serveur est loué à{' '}
          {HOST.name}, en France.
        </p>
      </LegalSection>

      <LegalSection title="Vos droits">
        <p>
          Pour les journaux du serveur, vous pouvez demander l'accès à vos données, leur effacement ou la
          limitation de leur usage, et vous opposer à leur traitement, en écrivant à <ContactLink />. Vous
          recevrez une réponse sous un mois.
        </p>
        <p>
          Vous pouvez aussi adresser une réclamation à la CNIL :{' '}
          <ExternalLink href="https://www.cnil.fr/fr/plaintes">cnil.fr/plaintes</ExternalLink>.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
