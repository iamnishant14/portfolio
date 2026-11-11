"use client"

import { services as serviceData } from '@/data/services'
import {
  FaServer, FaBrain, FaCloud, FaUsers,
} from 'react-icons/fa'
import Reveal from './Reveal'
import Section from './Section'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FaServer,
  FaBrain,
  FaCloud,
  FaUsers,
}

export default function Services() {
  return (
    <Section id="services" label="Services" title="What I Build" rail>
      <div className="grid gap-4 md:grid-cols-2">
        {serviceData.map((service, index) => {
          const Icon = iconMap[service.icon]
          return (
            <Reveal
              key={service.id}
              delay={index * 80}
              className="panel service-card"
            >
              <div className="service-card-icon">
                <Icon aria-hidden />
              </div>
              <h3 className="font-display text-xl font-medium tracking-tight">
                {service.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">
                {service.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span key={tag} className="tag tag--sm">{tag}</span>
                ))}
              </div>
              {service.href && (
                <a
                  href={service.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                >
                  View related
                  <span aria-hidden>→</span>
                </a>
              )}
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
