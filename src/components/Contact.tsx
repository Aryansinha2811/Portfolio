import catThumbsUp from '../assets/cat-thumbsup.png'
import { links } from '../data'

const button = 'border-2 border-ink px-5 py-3 hover:bg-ink hover:text-paper'

export default function Contact() {
    return (
        <section id="contact" className="mx-auto max-w-3xl scroll-mt-16 px-4 py-24 text-center">
            <img src={catThumbsUp} alt="" className="mx-auto mb-4 w-56 motion-safe:animate-cheer sm:w-64" />
            <p className="font-hand text-2xl">say hi</p>

            <h2 className="mx-auto mt-2 w-fit rotate-1 border-2 border-indigo-brand bg-white px-6 font-pixel text-7xl uppercase sm:text-8xl">
                Let's talk
            </h2>

            <p className="mx-auto mt-8 max-w-xl text-lg">
                Have a project, a role or an idea? I'd love to hear about it.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4 font-mono text-sm font-bold uppercase">
                {links.email && (
                    <a href={`mailto:${links.email}`} className="border-2 border-ink bg-ink px-5 py-3 text-paper hover:bg-indigo-brand">
                        Email me ↗
                    </a>
                )}
                <a href={links.linkedin} target="_blank" rel="noreferrer" className={button}>
                    LinkedIn
                </a>
                <a href={links.github} target="_blank" rel="noreferrer" className={button}>
                    GitHub
                </a>
                {links.leetcode && (
                    <a href={links.leetcode} target="_blank" rel="noreferrer" className={button}>
                        LeetCode
                    </a>
                )}
            </div>
        </section>
    )
}