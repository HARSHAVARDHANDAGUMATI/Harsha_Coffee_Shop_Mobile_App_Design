import clsx from 'clsx'

function Button({
  children,
  className,
  fullWidth = false,
  size = 'md',
  type = 'button',
  variant = 'primary',
  ...props
}) {
  return (
    <button
      type={type}
      className={clsx(
        'inline-flex items-center justify-center rounded-2xl font-semibold transition-all duration-200',
        fullWidth && 'w-full',
        size === 'md' && 'h-14 px-6 text-base',
        size === 'sm' && 'h-10 px-4 text-sm',
        variant === 'primary' &&
          'bg-primary text-white shadow-[0_14px_32px_rgba(198,124,78,0.32)] hover:bg-[#b97246]',
        variant === 'ghost' &&
          'border border-[#dedede] bg-white text-[#2f2d2c] hover:border-primary hover:text-primary',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
