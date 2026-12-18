import { useEffect, useState } from 'react'
import { BookOpen, ExternalLink } from 'lucide-react'
import { fetchLiveReadme, readmeSourceUrl } from '../data/projectReadme'
import { readmeSource } from '../data/projects'

// Renders a project's GitHub README: the build-time snapshot first, then the live copy when it loads.
export default function ProjectReadme({ project, label, notice, live = true }) {
  const source = readmeSource(project, project.readmeBranch)
  const [html, setHtml] = useState(project.readmeHtml)

  useEffect(() => {
    if (!live) return undefined
    let cancelled = false
    fetchLiveReadme(source).then((fresh) => {
      if (!cancelled && fresh) setHtml(fresh)
    })
    return () => { cancelled = true }
  }, [live, source.repo, source.path, source.branch]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!html) return null

  return (
    <section className="readme-panel" aria-label={label}>
      <div className="readme-panel__bar">
        <span><BookOpen size={15} aria-hidden="true" /> {source.path}</span>
        <a href={readmeSourceUrl(source)} target="_blank" rel="noopener noreferrer">
          {source.repo} <ExternalLink size={13} aria-hidden="true" />
        </a>
      </div>
      {notice && <p className="readme-panel__notice">{notice}</p>}
      {/* HTML comes from GitHub's own sanitising Markdown renderer. */}
      <article className="markdown-body" dangerouslySetInnerHTML={{ __html: html }} />
    </section>
  )
}
