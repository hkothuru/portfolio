'use client'
import { motion } from 'framer-motion'

export default function About() {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="py-20 px-6 max-w-4xl mx-auto"
        >
            <h2 className="text-3xl font-bold mb-6">About</h2>
            <p className="text-gray-300">
                Backend Software Engineer with 3.5+ years of experience building
                scalable, reliable distributed systems using Go and Python.
                Currently a Lead Engineer at IndiaMART with end-to-end ownership
                of production systems.
            </p>
        </motion.section>
    )
}
