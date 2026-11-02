import Section from '@/components/Section'
import SkillChart from '@/components/SkillChart'
import SkillTag from '@/components/SkillTag'
import { skills } from '@/data/skills'
import { config } from '@/data/config'
import Image from 'next/image'

export const metadata = {
  title: 'About – Nishant Sharma',
  description: 'Learn more about Nishant Sharma, his skills, and his background.',
}

export default function About() {
  return (
    <main className="min-h-screen">
      <Section title="About Me" subtitle="A bit about my background and expertise">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2">
            <p className="mb-4 text-gray-700 dark:text-gray-300">{config.bio}</p>
            <p className="text-gray-700 dark:text-gray-300">I have worked on numerous projects ranging from small MVPs to large‑scale applications, focusing on clean code, accessibility, and performance.</p>
          </div>
          <div className="flex flex-col items-center">
            <Image src="/assets/profile.png" alt="Profile picture" width={120} height={120} className="rounded-full" />
            <div className="mt-4 grid grid-cols-2 gap-2">
              {skills.map((skill) => (
                <SkillChart key={skill.id} skill={skill} />
              ))}
            </div>
          </div>
        </div>
      </Section>
      <Section title="Core Tech Stack" subtitle="Tools and languages I frequently use">
        <div className="flex flex-wrap gap-3 justify-center">
          {skills.map((skill) => (
            <SkillTag key={skill.id} name={skill.name} />
          ))}
        </div>
      </Section>
    </main>
  );
}