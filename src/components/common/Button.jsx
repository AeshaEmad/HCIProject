/**
 * Reusable button built on the shared `.btn` styles from index.css.
 * Use `as` to render a Link or any other component while keeping the same look.
 */
export default function Button({
  as: Component = 'button',
  variant = 'primary',
  size,
  className = '',
  children,
  ...props
}) {
  const classes = [
    'btn',
    `btn-${variant}`,
    size ? `btn-${size}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}
