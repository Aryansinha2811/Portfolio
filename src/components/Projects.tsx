import catApproved from '../assets/cat-approved.png'
import catReading from '../assets/cat-reading.png'
import { clientWork, featured } from '../data'
import ClientCard from './ClientCard'
import FolderCard from './FolderCard'
import Reveal from './Reveal'

export default function Projects() {
    return (
        <section id="projects" className="mx-auto max-w-5xl scroll-mt-16 px-4 py-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="font-pixel text-6xl uppercase sm:text-7xl">Featured works</h2>
                <img src={catReading} alt="" className="ml-auto w-36 shrink-0 origin-bottom motion-safe:animate-sway sm:w-56" />
            </div>

            <div className="mt-10 flex flex-col gap-16 md:after:block md:after:h-24">
                {featured.map((project, index) => (
                    <FolderCard key={project.title} project={project} index={index} />
                ))}
            </div>

            <div className="mt-16 flex items-end justify-between gap-4">
                <h3 className="w-fit -rotate-2 bg-lime-brand px-3 py-1 font-hand text-2xl">
                    built for clients
                </h3>
                <img src={catApproved} alt="Approved!" className="w-40 shrink-0 origin-bottom motion-safe:animate-tap sm:w-56" />
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
                {clientWork.map((project) => (
                    <Reveal key={project.title} className="grid">
                        <ClientCard project={project} />
                    </Reveal>
                ))}
            </div>
        </section>
    )
}