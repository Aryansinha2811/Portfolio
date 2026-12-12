import { useEffect, useRef, useState } from 'react'
import type { IconType } from 'react-icons'
import { FaJava } from 'react-icons/fa6'
import {
    SiFirebase,
    SiFlutter,
    SiReact,
    SiSpringboot,
    SiTailwindcss,
    SiTypescript,
} from 'react-icons/si'
import { photo } from '../data'
import { photo2 } from '../data'

const skills: { name: string; Icon?: IconType; style: string }[] = [
    { name: 'Java', Icon: FaJava, style: 'bg-ink text-paper' },
    { name: 'Spring Boot', Icon: SiSpringboot, style: 'bg-lime-brand' },
    { name: 'DSA', style: 'bg-indigo-brand text-white' },
    { name: 'TypeScript', Icon: SiTypescript, style: 'bg-white' },
    { name: 'React', Icon: SiReact, style: 'bg-ink text-paper' },
    { name: 'React Native', Icon: SiReact, style: 'bg-indigo-brand text-white' },
    { name: 'Flutter', Icon: SiFlutter, style: 'bg-white' },
    { name: 'Firebase', Icon: SiFirebase, style: 'bg-lime-brand' },
    { name: 'Tailwind CSS', Icon: SiTailwindcss, style: 'bg-ink text-paper' },
]

export default function About() {
    const listRef = useRef<HTMLUListElement>(null)
    const [shown, setShown] = useState(false)

    const photoRef = useRef<HTMLElement>(null)
    const [photoShown, setPhotoShown] = useState(false)

    // ease the photo in when it scrolls into view
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setPhotoShown(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.25 },
        )
        if (photoRef.current) observer.observe(photoRef.current)
        return () => observer.disconnect()
    }, [])

    // start the pop-in once the tags scroll into view
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShown(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.3 },
        )
        if (listRef.current) observer.observe(listRef.current)
        return () => observer.disconnect()
    }, [])

    return (
        <section id="about" className="mx-auto max-w-5xl scroll-mt-10 px-4 py-24">
            <h2 className="mx-auto w-fit border-2 border-ink bg-white px-4 py-1 text-2xl font-semibold">
                what's up
            </h2>

            <div className="mt-12 flex flex-col items-center gap-12 md:flex-row">
                <figure
                    ref={photoRef}
                    className={`relative w-72 shrink-0 bg-white p-3 shadow-lg motion-safe:transition-[opacity,translate,scale,rotate] motion-safe:duration-1000 motion-safe:ease-out lg:w-80 ${photoShown
                            ? '-rotate-3'
                            : '-rotate-3 motion-safe:translate-y-16 motion-safe:scale-90 motion-safe:-rotate-12 motion-safe:opacity-0'
                        }`}
                >
                    <span className="absolute -left-5 -top-2 h-6 w-16 -rotate-45 bg-indigo-brand/50" />
                    <span className="absolute -right-5 -top-2 h-6 w-16 rotate-45 bg-lime-brand/90" />
                    {photo ? (
                        <img src={photo2} alt="Aryan" className="aspect-[2/3] w-full object-cover" />
                    ) : (
                        <div className="flex aspect-[3/4] w-full items-center justify-center bg-ink/5 font-hand text-xl">
                            your photo
                        </div>
                    )}
                    <figcaption className="pt-2 text-center font-hand text-lg">that's me</figcaption>
                </figure>

                <p className="text-center font-hand text-2xl leading-loose sm:text-3xl md:text-left">
                    I'm an AI &amp; Data Science student who builds web and mobile apps, and takes on
                    freelance work too. These days I'm solving DSA problems in Java and learning Spring
                    Boot, because I want to build what happens behind the screen.
                </p>
            </div>

            {/* each li pops in, then floats; the span inside handles tilt and hover */}
            <ul ref={listRef} className="mt-14 flex flex-wrap justify-center gap-3">
                {skills.map(({ name, Icon, style }, index) => (
                    <li
                        key={name}
                        style={{ animationDelay: `${index * 80}ms, ${600 + index * 250}ms` }}
                        className={
                            shown
                                ? 'motion-safe:[animation:var(--animate-pop),var(--animate-float)]'
                                : 'motion-safe:opacity-0'
                        }
                    >
                        <span
                            className={`group flex cursor-default items-center gap-2 px-4 py-2 font-semibold shadow-sm transition-[translate,scale,rotate,box-shadow] duration-200 hover:-translate-y-2 hover:scale-110 hover:rotate-0 hover:shadow-lg ${index % 2 ? 'rotate-1' : '-rotate-2'
                                } ${style}`}
                        >
                            {Icon && (
                                <Icon aria-hidden="true" className="transition-transform duration-500 group-hover:rotate-360" />
                            )}
                            {name}
                        </span>
                    </li>
                ))}
            </ul>
        </section>
    )
}