import useInView from '../../hooks/useInView';
import s from './Reveal.module.scss';
// from: 'up' (default) | 'left' | 'right' | 'zoom'
export default function Reveal({ children, delay = 0, from = 'up', as: Tag = 'div', className = '' }) {
  const [ref, seen] = useInView();
  return <Tag ref={ref} style={{ '--d': `${delay}ms` }} className={`${s.reveal} ${s[from] || ''} ${seen ? s.show : ''} ${className}`}>{children}</Tag>;
}
