import { useState } from 'react'

function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="divide-y divide-slate-200 rounded-[28px] border border-slate-200 bg-white shadow-card">
      {items.map((item, index) => {
        const isOpen = openIndex === index

        return (
          <div key={item.question} className="px-5 py-4 sm:px-8 sm:py-5">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 text-left"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              aria-expanded={isOpen}
            >
              <span className="text-lg font-semibold text-slate-900">{item.question}</span>
              <span className="text-2xl font-light text-accent">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen ? <p className="mt-3 max-w-3xl pr-8 text-base leading-7">{item.answer}</p> : null}
          </div>
        )
      })}
    </div>
  )
}

export default FAQAccordion
