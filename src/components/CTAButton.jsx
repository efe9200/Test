const variants = {
  primary:
    'bg-accent text-white hover:bg-accent-dark focus-visible:outline-accent border border-accent',
  secondary:
    'border border-slate-300 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-slate-400',
  ghost:
    'border border-transparent bg-transparent text-slate-900 hover:bg-slate-100 focus-visible:outline-slate-400',
}

function CTAButton({ children, href = '#', variant = 'primary', className = '' }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold tracking-tight shadow-sm transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  )
}

export default CTAButton
