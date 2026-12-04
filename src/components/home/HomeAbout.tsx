import { FileSearch, Scale, ShieldCheck } from 'lucide-react'
import { GoLink } from '@/components/blocks/Blocks'
import { ABOUT } from './content'

const ICONS = [FileSearch, Scale, ShieldCheck]

/** About Truemarc, in the client's own words, with their three-part approach. */
export default function HomeAbout() {
  return (
    <section className="sec home-about" aria-labelledby="about-title">
      <div className="wrap home-about__grid">
        <h2 id="about-title" className="h2 home-about__title" data-reveal>
          {ABOUT.title[0]}{' '}
          <span className="accent">{ABOUT.title[1]}</span>
        </h2>
        <div className="home-about__body" data-reveal>
          {ABOUT.paras.map((p) => <p key={p}>{p}</p>)}
          <p className="home-about__lead">Our approach is simple:</p>
          <ol className="home-about__steps">
            {ABOUT.approach.map((a, i) => {
              const I = ICONS[i]
              return (
                <li key={a.title}>
                  <span className="home-about__icon"><I size={22} strokeWidth={1.8} aria-hidden="true" /></span>
                  <span><b>{a.title}</b><small>{a.body}</small></span>
                </li>
              )
            })}
          </ol>
          <GoLink to="/about">More about Truemarc</GoLink>
        </div>
      </div>
    </section>
  )
}
