import styles from './styles/subtitle.module.scss';

interface SubtitleProps {
  prefix?: '01' | '02' | '03';
  title: string;
  /**
   * Element to render: the page title (`h1`) by default, or a `span` when it
   * is part of a bigger heading (e.g. the Home title)
   */
  as?: 'h1' | 'span';
}

export const Subtitle = ({prefix, title, as: Tag = 'h1'}: SubtitleProps) => {
  const withPrefix = prefix ? styles['subtitle--with-prefix'] : '';

  return (
    <Tag className={`${styles['subtitle']} ${withPrefix}`}>
      <span>{prefix}</span>
      {title}
    </Tag>
  );
};
