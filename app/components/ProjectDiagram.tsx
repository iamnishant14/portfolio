// Shows how a project is built, using only résumé facts. Static, so it never competes with reading.
export default function ProjectDiagram({ flow }: { flow: string[] }) {
  return (
    <div className="flow no-print" role="img" aria-label={`Built with ${flow.join(', then ')}`}>
      {flow.map((step, index) => (
        <span key={step} className="flow-part">
          {index > 0 && <span className="wire" />}
          <span className="step">
            <span className="step-number">{index + 1}</span>
            {step}
          </span>
        </span>
      ))}
    </div>
  )
}
