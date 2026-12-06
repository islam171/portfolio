import { useEffect, useState } from 'react';
import s from './Loader.module.scss';
export default function Loader() {
  const [gone, setGone] = useState(false);
  useEffect(() => { const id = setTimeout(() => setGone(true), 2500); return () => clearTimeout(id); }, []);
  if (gone) return null;
  return <div className={s.loader} aria-hidden="true"><span className={s.word}>Kabden Islam</span><i className={s.bar} /></div>;
}
