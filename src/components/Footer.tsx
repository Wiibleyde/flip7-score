import { Link } from '@tanstack/react-router'
import { SOURCE_URL } from '#/legal'

const LINK = 'inline-flex min-h-11 items-center px-2 font-bold underline underline-offset-4 hover:no-underline'

export function Footer() {
  return (
    <footer className="mt-8 text-center">
      <p>Projet personnel, sans lien avec l'éditeur de Flip 7.</p>
      <nav aria-label="Informations légales" className="mt-1 flex flex-wrap justify-center">
        <Link to="/mentions-legales" className={LINK}>Mentions légales</Link>
        <Link to="/confidentialite" className={LINK}>Confidentialité</Link>
        <a href={SOURCE_URL} className={LINK}>Code source</a>
      </nav>
    </footer>
  )
}
