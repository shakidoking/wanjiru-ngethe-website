import { motion } from 'framer-motion'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-200'

const variants = {
  primary: 'bg-gold text-navy hover:bg-[#b78a2e]',
  ghost: 'border border-white/40 text-white hover:bg-white/10',
  ghostDark: 'border border-navy/25 text-navy hover:bg-navy/5',
}

export default function Button({
  as = 'button',
  variant = 'primary',
  href,
  children,
  className = '',
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${className}`
  const Component = motion[as === 'a' ? 'a' : 'button']

  return (
    <Component
      href={href}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0, scale: 0.98 }}
      className={classes}
      {...props}
    >
      {children}
    </Component>
  )
}