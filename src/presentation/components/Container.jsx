import '../../styles/Container.css';

const Container = ({ children, className = '', fluid = false }) => (
  <div
    className={`container ${fluid ? 'container-fluid' : ''} ${className}`.trim()}
  >
    {children}
  </div>
);

export default Container;
