/**
 * Adds the "Docs" link beside the logo. The logo opens serverpod.dev; "Docs"
 * opens the docs landing page. Docusaurus renders this component in the top
 * bar and in the header of the mobile menu, so the link shows in both.
 */
import React from 'react';
import Link from '@docusaurus/Link';
import {useNavbarMobileSidebar} from '@docusaurus/theme-common/internal';
import Logo from '@theme-original/Navbar/Logo';

export default function LogoWrapper(props) {
  const mobileSidebar = useNavbarMobileSidebar();
  return (
    <>
      <Logo {...props} />
      <Link
        to="/"
        className="navbar-docs-label"
        onClick={() => {
          // The mobile menu stays open across navigation unless closed.
          if (mobileSidebar.shown) {
            mobileSidebar.toggle();
          }
        }}>
        Docs
      </Link>
    </>
  );
}
