import type { Project } from '../data'
import Reveal from './Reveal'

// one colour per folder, repeated if you add more
const themes = ['bg-ink text-paper', 'bg-lime-brand text-ink', 'bg-indigo-brand text-white']

type Props = { project: Project; index: number }

export default function FolderCard({ project, index }: Props) {
    const theme = themes[index % themes.length]
    const number = String(index + 1).padStart(2, '0')

    return (
        <article className="md:sticky md:top-24">
            <Reveal className="relative pt-9">
                {/* folder tab: shifted right for each card, so earlier tabs stay visible */}
                <div
                    className={`absolute top-0 flex h-9 w-44 items-center justify-center font-mono text-xs font-bold uppercase tracking-wider [clip-path:polygon(0_0,82%_0,100%_100%,0_100%)] md:left-(--tab-left) ${theme}`}
                    style={{ '--tab-left': `${index * 10}rem` } as React.CSSProperties}
                >
                    ✦ Project {number}
                </div>

                <div className={`grid gap-8 p-6 md:min-h-[24rem] md:grid-cols-2 md:p-10 ${theme}`}>
                    <div className="flex flex-col items-start">
                        <h3 className="text-4xl font-semibold">{project.title}</h3>
                        <p className="mt-4 opacity-80">{project.summary}</p>

                        <ul className="mt-6 flex flex-wrap gap-2 font-mono text-xs">
                            {project.tags.map((tag) => (
                                <li key={tag} className="border border-current px-2 py-1">
                                    {tag}
                                </li>
                            ))}
                        </ul>

                        <div className="mt-auto flex gap-6 pt-6 font-mono text-xs font-bold uppercase">
                            {project.live && (
                                <a href={project.live} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                                    Live site ↗
                                </a>
                            )}
                            {project.code && (
                                <a href={project.code} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                                    View code ↗
                                </a>
                            )}
                        </div>
                    </div>

                    {/* taped screenshot */}
                    <div className="relative self-center border-4 border-white bg-white">
                        <span className="absolute -left-5 -top-2 h-5 w-14 -rotate-45 bg-neutral-300/80" />
                        <span className="absolute -right-5 -top-2 h-5 w-14 rotate-45 bg-neutral-300/80" />
                        {project.image ? (
                            <img src={project.image} alt={`${project.title} screenshot`} className="aspect-video w-full object-cover object-top" />
                        ) : (
                            <div className="flex aspect-video items-center justify-center bg-neutral-100 font-hand text-xl text-ink">
                                screenshot coming soon
                            </div>
                        )}
                    </div>
                </div>
            </Reveal>
        </article>
    )
}