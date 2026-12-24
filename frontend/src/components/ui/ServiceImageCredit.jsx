export default function ServiceImageCredit({ service }) {
  if (!service.imageCredit) return null;

  return (
    <span className="image-credit">
      <a href={service.imageSource} target="_blank" rel="noreferrer">
        {service.imageCredit}
      </a>
      <a href={service.imageLicenseUrl} target="_blank" rel="noreferrer">
        {service.imageLicense}
      </a>
      <span>{service.imageChange}</span>
    </span>
  );
}
