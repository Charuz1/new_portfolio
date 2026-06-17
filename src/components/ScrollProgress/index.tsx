import { useScrollProgress } from '../../hooks';

const ScrollProgress = () => {
  const progress = useScrollProgress();

  return <div className="scroll-progress" style={{ width: `${progress}%` }} />;
};

export default ScrollProgress;
