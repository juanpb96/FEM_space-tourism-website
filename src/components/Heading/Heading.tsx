import styles from './styles/heading.module.scss';

type Variant = 'small' | 'medium' | 'large';

interface HeadingProps {
  text: string;
  variant: Variant;
  /**
   * Element to render: a section heading (`h2`) by default, or a `span` when
   * it is part of a bigger heading (e.g. the Home title)
   */
  as?: 'h2' | 'span';
}

export const Heading = ({text, variant, as: Tag = 'h2'}: HeadingProps) => {
  return (
    <Tag className={`${styles['heading']} ${styles[`heading--${variant}`]}`}>
      {text}
    </Tag>
  );
};
