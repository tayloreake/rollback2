import React from 'react'
import { BsChatDots } from 'react-icons/bs'
import QuoteModal from '../Quote/QuoteModal'
import { useBlogTheme } from '../../contexts/BlogThemeContext'

// Replaces the previous section that generated fake comments and likes.
// Only real content is shown: a prompt that routes questions to the sales team.
const CommentSection = () => {
  const { theme } = useBlogTheme()
  const dark = theme === 'dark'
  return (
    <aside
      aria-labelledby="blog-help-heading"
      className={`rounded-lg border p-6 mt-8 ${dark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200 shadow-sm'}`}
    >
      <h2 id="blog-help-heading" className={`font-semibold mb-2 flex items-center ${dark ? 'text-white' : 'text-gray-900'}`}>
        <BsChatDots className="mr-2 text-orange-400" size={18} aria-hidden="true" />
        Planning a move?
      </h2>
      <p className={`text-sm mb-4 ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
        Ask our team about your move. We reply with a quote and a plan for your inventory, route and date.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <QuoteModal quotebtn="orange" />
        <a
          href="https://wa.me/254721410517"
          className="text-orange-500 hover:text-orange-400 text-sm font-medium"
        >
          Chat on WhatsApp
        </a>
      </div>
    </aside>
  )
}

export default CommentSection
