/** A drawing in one colour, painted in the colour of the text around it. */
export const Mark = ({ src, width, height, label }: { src: string; width: number; height: number; label?: string }) => (
  <span
    {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    className="block shrink-0 bg-current"
    style={{ width, height, mask: `url(${src}) center / contain no-repeat` }}
  />
);
