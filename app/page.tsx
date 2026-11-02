export const metadata = {
  title: 'Home – Nishant Sharma',
  description: 'A modern, responsive portfolio built with Next.js and Tailwind CSS.',
}

export default function Home() {
  return (
    <section className="container mx-auto py-16">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Hi, I’m Nishant Sharma
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
          Full‑stack developer building performant, accessible web applications.
        </p>
        <a
          href="/projects"
          className="inline-block px-6 py-3 bg-teal-600 text-white rounded hover:bg-teal-700 transition-colors"
        >
          View Projects
        </a>
      </div>
    </section>
  )
}