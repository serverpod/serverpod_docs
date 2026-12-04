/**
 * Adds the Framework version picker above the desktop docs sidebar. The
 * picker renders nothing in the Serverpod Cloud docs.
 */
import React from 'react';
import Content from '@theme-original/DocSidebar/Desktop/Content';
import SidebarVersionPicker from '@site/src/components/SidebarVersionPicker';

export default function ContentWrapper(props) {
  return (
    <>
      <SidebarVersionPicker />
      <Content {...props} />
    </>
  );
}
