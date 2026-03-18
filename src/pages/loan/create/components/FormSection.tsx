interface Props {
  step:     number
  title:    string
  subtitle: string
  children: React.ReactNode
}

const FormSection = ({ step, title, subtitle, children }: Props) => (
  <div className="space-y-4">
    {/* Section header */}
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center
                      justify-center shrink-0">
        <span className="text-white text-sm font-bold">{step}</span>
      </div>
      <div>
        <h2 className="text-base font-semibold text-gray-900 dark:text-white">
          {title}
        </h2>
        <p className="text-xs text-gray-400 dark:text-zinc-500">{subtitle}</p>
      </div>
    </div>

    {/* Section content */}
    <div className="ml-11 space-y-4">
      {children}
    </div>
  </div>
)

export default FormSection