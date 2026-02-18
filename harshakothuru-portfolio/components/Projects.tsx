'use client'
import { useEffect, useState } from 'react'

export default function Projects() {
    const [repos, setRepos] = useState<any[]>([])

    useEffect(() => {
        fetch('https://api.github.com/users/manu2501/repos')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setRepos(data.slice(0, 6))
                }
            })
            .catch(err => console.error("Error fetching repos:", err))
    }, [])

    return (
        <section className="py-20 px-6 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-10">Projects</h2>
            <div className="grid md:grid-cols-2 gap-6">
                {repos.map(repo => (
                    <a
                        key={repo.id}
                        href={repo.html_url}
                        className="bg-gray-800 p-6 rounded-xl"
                    >
                        <h3 className="text-xl font-semibold">{repo.name}</h3>
                        <p className="text-gray-400">{repo.description}</p>
                    </a>
                ))}
            </div>
        </section>
    )
}
