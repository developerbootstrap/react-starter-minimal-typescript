import { useState } from 'react'
import CopyIcon from './icons/CopyIcon'
import CheckIcon from './icons/CheckIcon'

interface Props {
  code: string
  language?: string
}

export default function CodeBlock({ code, language = 'text' }: Props) {
  const [copied, setCopied] = useState(false)

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)

      // Reset after 2 seconds
      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch {
      // Fallback when the Clipboard API is unavailable or denied
      const textArea = document.createElement('textarea')
      textArea.value = code
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)

      setCopied(true)
      setTimeout(() => {
        setCopied(false)
      }, 2000)
    }
  }

  return (
    <div className="code-block">
      <div className="code-block__header">
        <span className="code-block__language">{language}</span>
        <button
          className={`code-block__copy ${copied ? 'code-block__copy--copied' : ''}`}
          title={copied ? 'Copied!' : 'Copy to clipboard'}
          onClick={copyCode}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
        </button>
      </div>
      <pre
        className="code-block__content"
        role="region"
        aria-label={`${language} code`}
        tabIndex={0}
      >
        <code>{code}</code>
      </pre>
    </div>
  )
}
