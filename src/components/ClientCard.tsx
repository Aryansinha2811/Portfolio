import type { Project } from '../data'

export default function ClientCard({ project }: { project: Project }) {
    return (
        <article className="border-4 border-ink bg-white p-4 shadow-[6px_6px_0_var(--color-ink)] transition hover:-translate-y-1 hover:shadow-[10px_10px_0_var(--color-ink)]">
            {project.image ? (
                <img src={project.image} alt={`${project.title} website`} className="aspect-video w-full border-2 border-ink object-cover object-top" />
            ) : (
                <div className="flex aspect-video items-center justify-center border-2 border-ink bg-ink/5 font-hand text-xl">
                    screenshot coming soon
                </div>
            )}
            <h4 className="mt-4 text-3xl font-pixel">{project.title}</h4>
            <p className="mt-1 font-sans">{project.summary}</p>
            <p className="mt-3 font-mono text-xs font-bold">{project.tags.join(' · ')}</p>
            {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer" className="mt-3 inline-block font-mono text-sm font-bold uppercase underline underline-offset-4">
                    Visit site ↗
                </a>
            )}
        </article>
    )
}