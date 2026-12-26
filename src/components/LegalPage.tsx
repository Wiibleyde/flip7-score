import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { CONTACT_EMAIL, LEGAL_UPDATED_AT } from '#/legal'
import { Footer } from './Footer'
import { Page } from './Page'

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="font-bold underline underline-offset-4 wrap-anywhere hover:no-underline">
      {children}
    </a>
  )
}

export function ContactLink() {
  return <ExternalLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</ExternalLink>
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-6">
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="mt-1 grid gap-2 leading-relaxed">{children}</div>
    </section>
  )
}

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Page>
      <article className="panel p-5 sm:p-8">
        <h1 className="title">{title}</h1>
        <p className="mt-1">Mis à jour le {LEGAL_UPDATED_AT}</p>
        {children}
      </article>
      <Link to="/" className="btn btn-main mt-6">Aller au calculateur</Link>
      <Footer />
    </Page>
  )
}
