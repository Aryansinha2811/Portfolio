import avatar from '../assets/avatar.png'
import catLaptop from '../assets/cat-laptop.png'
// import { links } from '../data'

const note = 'absolute hidden px-3 py-1 font-hand text-lg shadow-sm md:block'

// mix-blend-multiply hides the white background of the drawing
const avatarStyle =
    '-rotate-6 mix-blend-multiply transition-[scale,rotate] duration-200 hover:scale-105 hover:rotate-3 motion-safe:animate-float [animation-delay:-1.5s]'

export default function Hero() {
    return (
        <section
            id="home"
            className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-5xl flex-col items-center justify-center px-4 py-16 text-center"
        >
            <p className="font-hand text-2xl">hey, my name is</p>

            <div className="relative mt-2">
                <h1 className="-rotate-1 border-2 border-indigo-brand px-6 font-pixel text-7xl uppercase leading-none sm:text-9xl">
                    Aryan
                    <span className="ml-4 text-7xl text-indigo-700">Sinha</span>
                </h1>
                <span className={`${note} -left-36 top-0 -rotate-6 bg-lime-brand`}>Java + DSA</span>
                <span className={`${note} -right-44 top-2 rotate-3 bg-indigo-brand text-white`}>
                    learning Spring Boot
                </span>
                <span className={`${note} -left-32 bottom-0 rotate-3 bg-white`}>AI &amp; DS student</span>
            </div>

            <div className="relative mt-10 w-full max-w-3xl">
                {/* large screens: left of the paragraph */}
                <img
                    src={avatar}
                    alt=""
                    className={`absolute inset-y-0 right-full my-auto mr-2 hidden w-28 lg:block ${avatarStyle}`}
                />

                <p className="text-3xl font-extrabold leading-tight sm:text-5xl">
                    I build web &amp; mobile apps{' '}
                    <span
                        aria-hidden="true"
                        className="inline-flex h-7 w-16 items-center justify-center rounded-full bg-lime-brand align-middle text-2xl sm:h-10 sm:w-24"
                    >
                        →
                    </span>{' '}
                    and I'm going deep on <span className="text-indigo-brand">backend.</span>
                </p>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-4 font-mono text-sm font-bold uppercase">
                <a href="#projects" className="bg-ink px-6 py-3 text-paper hover:bg-indigo-brand">
                    View projects ↗
                </a>
                {/* Will Add this button after adding Resume Link  */}
                {/* <a
                    href={links.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="border-2 border-ink bg-paper px-6 py-3 hover:bg-lime-brand"
                >
                    Resume
                </a> */}
            </div>

            {/* mobile: avatar and cat side by side */}
            <div className="mt-14 flex w-full items-end justify-between md:contents">
                <img
                    src={avatar}
                    alt=""
                    className={`w-28 md:absolute md:bottom-2 md:left-6 lg:hidden ${avatarStyle}`}
                />
                <img
                    src={catLaptop}
                    alt=""
                    className="w-40 rotate-12 transition-[scale,rotate] duration-200 hover:scale-105 hover:rotate-4 motion-safe:animate-float md:absolute md:bottom-2 md:right-6 md:w-48 lg:w-56"
                />
            </div>
        </section>
    )
}