import styles from './styles/destination-details.module.scss';

interface DestinationDetailsProps {
  title: string;
  value: string;
}

// TODO: Move this component within Destination folder - Issue #142
export const DestinationDetails = ({ title, value }: DestinationDetailsProps) => {
  return (
    <section className={styles['wrapper']}>
      <h3>{title}</h3>
      <p>{value}</p>
    </section>
  );
};
