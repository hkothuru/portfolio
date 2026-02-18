'use client'
import { motion } from 'framer-motion'

export default function Hero() {
    return (
        <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl md:text-6xl font-bold"
            >
                Harsha Kothuru
            </motion.h1>

            <p className="mt-4 text-xl text-gray-400">
                Lead Backend Engineer · Golang · Distributed Systems
            </p>

            <p className="mt-6 max-w-2xl text-gray-300">
                Building scalable backend platforms, owning systems end-to-end,
                and solving production-scale problems.
            </p>

            <div className="mt-8 flex gap-4">
                <a href="/resume.pdf" className="px-6 py-3 bg-blue-600 rounded-xl">
                    Download Resume
                </a>
                <a
                    href="https://github.com/manu2501"
                    className="px-6 py-3 border rounded-xl"
                >
                    GitHub
                </a>
            </div>
        </section>
    )
}
