const SectionTitle = ({ primaryTitle, secondaryTitle }) => {
  return (
    <div className="text-center mb-5">
      <h4 className="text-uppercase fw-bold text-primary">{primaryTitle}</h4>
      <hr className="w-25 mx-auto" />
      <h2 className="mb-4">{secondaryTitle}</h2>
    </div>
  );
};

export default SectionTitle;
