import { FaFilePdf } from 'react-icons/fa'

const FILE = '/resume.pdf'
const FILE_NAME = 'Nishant_Sharma_Resume.pdf'

export default function SaveResumeButton({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <a
        href={FILE}
        download={FILE_NAME}
        aria-label="Download résumé"
        className="flex h-11 items-center rounded-md px-2 max-[359px]:px-1 text-sm font-medium text-ink transition-colors hover:text-accent"
      >
        Résumé
      </a>
    )
  }
  return (
    <a href={FILE} download={FILE_NAME} className="btn-primary magnet">
      <span className="magnet-in">
        <FaFilePdf aria-hidden />
        Download résumé
      </span>
    </a>
  )
}
