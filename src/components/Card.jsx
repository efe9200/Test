function Card({ image, title, description, children, className = '' }) {
  return (
    <article className={`overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-card ${className}`}>
      {image ? <div className="aspect-[16/10] w-full overflow-hidden">{image}</div> : null}
      <div className="p-6 sm:p-8">
        <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
        {description ? <p className="mt-3 text-base leading-7">{description}</p> : null}
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </article>
  )
}

export default Card
