const Background = ({ background = 'background', shape = 'shape' }) => (
  <div className={background} aria-hidden="true">
    <div className={shape} />
    <div className={shape} />
  </div>
);

export default Background;
