import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

// Shows the icon of an App Studio button inside a sentence. The icon is
// decorative, because the button's name always follows it, so it is hidden
// from screen readers. It is drawn as a mask and takes the text color, which
// keeps it readable in both themes.
export default function ButtonIcon({name}) {
  const src = useBaseUrl(`/img/app-studio/icon-${name}.svg`);
  return (
    <span
      aria-hidden="true"
      className={styles.icon}
      style={{'--button-icon-mask': `url('${src}')`}}
    />
  );
}
