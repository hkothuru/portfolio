export default function Experience() {
    return (
        <section className="py-20 px-6 bg-gray-900">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl font-bold mb-10">Experience</h2>

                <div className="space-y-6">
                    <div className="bg-gray-800 p-6 rounded-xl">
                        <h3 className="text-xl font-semibold">Lead Engineer – IndiaMART</h3>
                        <p className="text-gray-400">2026 – Present</p>
                        <ul className="list-disc list-inside mt-4 text-gray-300">
                            <li>PHP → Go migration</li>
                            <li>VMs → Kubernetes (GKE)</li>
                            <li>Optimized Docker images (500MB → 74MB)</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}
