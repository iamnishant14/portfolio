"use client"

import Image from 'next/image'
import Link from 'next/link'
import { Project } from '@/types'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
       {project.image && (
         <Link href={project.liveDemo ?? '#'} target="_blank" rel="noopener noreferrer">
          <Image
            src={project.image}
            alt={project.title}
            width={400}
            height={250}
            className="object-cover w-full h-48"
            priority
          />
        </Link>
      )}
      <div className="p-4">
        <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
        <p className="text-gray-600 dark:text-gray-300">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="px-2 py-1 bg-teal-100 dark:bg-teal-800 text-xs text-teal-700 dark:text-teal-200 rounded"
            >
              {t}
            </span>
          ))}
        </div>
         <div className="mt-4 flex justify-end space-x-4">
           {project.liveDemo && (
             <Link href={project.liveDemo} target="_blank" rel="noopener noreferrer">
              <span className="text-sm text-teal-600 dark:text-teal-400 hover:underline">Live Demo</span>
            </Link>
          )}
           {project.repo && (
             <Link href={project.repo} target="_blank" rel="noopener noreferrer">
              <span className="text-sm text-gray-600 dark:text-gray-300 hover:underline">Source</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}