'use client'

import { useState } from 'react'
import CopyIcon from './icons/CopyIcon'
import CheckIcon from './icons/CheckIcon'

interface Props {
  code: string
  language?: string
  title?: string
}

export default function CodeBlock({ code, language = 'text', title }: Props) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Silently handle copy failure - user will see copy button doesn't change
    }
  }

  return (
    <div className='code-block'>
      <div className='code-block__header'>
        {title && <span className='code-block__title'>{title}</span>}
        <span className='code-block__language'>{language}</span>
        <button
          onClick={handleCopy}
          className='code-block__copy'
          title={copied ? 'Copied!' : 'Copy code'}
          type='button'
        >
          {copied ? (
            <>
              <CheckIcon size={14} />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <CopyIcon size={14} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre
        className='code-block__content'
        tabIndex={0}
        role='region'
        aria-label={title ? `${title} code` : `${language} code`}
      >
        <code className={`language-${language}`}>{code}</code>
      </pre>
    </div>
  )
}
