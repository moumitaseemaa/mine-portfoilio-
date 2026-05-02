const Heading = ({ title, className }) => {
  return (
    <div
      className={`font-medium text-[30px] leding-1.2 
      ${className}`}
    >
      {title}
    </div>
  );
};

export default Heading;
