import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Footer, LoginButton, type FooterProps } from '@gen3/frontend';
import { MdLogout, MdOpenInNew } from 'react-icons/md';
import LampMark from './LampMark';
import HelixBanner from './HelixBanner';
import TileIcon from './TileIcon';
import styles from './LampLanding.module.css';

export interface LampLink {
  readonly text: string;
  readonly href: string;
}

export interface LampTile {
  readonly icon: string;
  readonly title: string;
  readonly text: string;
  readonly href: string;
}

/** config/<commons>/landingPage.json */
export interface LampLandingConfig {
  readonly headerMetadata?: {
    readonly title?: string;
    readonly content?: string;
    readonly key?: string;
  };
  readonly logo: {
    readonly src: string;
    readonly alt: string;
    readonly width: number;
    readonly height: number;
  };
  readonly headerLinks?: ReadonlyArray<LampLink>;
  readonly title: string;
  readonly tagline?: string;
  readonly intro?: string;
  readonly signIn: LampLink;
  readonly loggedIn: LampLink;
  readonly tiles?: ReadonlyArray<LampTile>;
}

const isWebsite = (href: string) => /^https?:/.test(href);
const isExternal = (href: string) =>
  isWebsite(href) || href.startsWith('mailto:');

/** A link: next/link inside the portal, a plain anchor outside it; other websites open in a new tab. */
const LampAnchor = ({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) =>
  isExternal(href) ? (
    <a
      href={href}
      className={className}
      {...(isWebsite(href)
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : {})}
    >
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );

interface LampLandingProps {
  config: LampLandingConfig;
  loggedIn: boolean;
  footerProps: FooterProps;
}

/**
 * The Lamp's landing page, after AACR's "The Lamp logo and page concepts" (December 2026):
 * standalone (no Gen3 navigation bar, but the footer of the other pages), public, its texts and links from
 * landingPage.json.
 */
const LampLanding = ({ config, loggedIn, footerProps }: LampLandingProps) => {
  const action = loggedIn ? config.loggedIn : config.signIn;
  return (
    <div className={styles.page}>
      <Head>
        <title>{config.headerMetadata?.title ?? 'The Lamp'}</title>
        {config.headerMetadata?.content ? (
          <meta
            name="description"
            content={config.headerMetadata.content}
            key="description"
          />
        ) : null}
      </Head>
      <header className={styles.header}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={config.logo.src}
          alt={config.logo.alt}
          width={config.logo.width}
          height={config.logo.height}
          className={styles.logo}
        />
        <nav aria-label="Main" className={styles.nav}>
          {(config.headerLinks ?? []).map((link) => (
            <LampAnchor
              key={link.href}
              href={link.href}
              className={styles.navLink}
            >
              {link.text}
            </LampAnchor>
          ))}
          {loggedIn ? (
            <span className={styles.logout}>
              <LoginButton
                // LoginButtonVisibility.LogoutOnly; the enum is not exported
                visibility={'logoutOnly' as never}
                // the logout icon of the navigation bar on the other pages, in em to scale with the text
                icon={<MdLogout className="pl-1" size="1.55em" aria-hidden />}
                className="text-white border-b-2 border-transparent hover:border-[#50B848] mx-0"
              />
            </span>
          ) : null}
        </nav>
      </header>
      <main className={styles.main}>
        <div className={styles.wordmark}>
          <LampMark size={64} className={styles.mark} />
          <span>
            <span className={styles.wordmarkThe}>The</span>{' '}
            <span className={styles.wordmarkLamp}>Lamp</span>
          </span>
        </div>
        <HelixBanner className={styles.banner} />
        <div className={styles.intro}>
          <h1 className={styles.title}>{config.title}</h1>
          {config.tagline ? (
            <p className={styles.tagline}>{config.tagline}</p>
          ) : null}
          {config.intro ? <p className={styles.lead}>{config.intro}</p> : null}
        </div>
        <div>
          <LampAnchor href={action.href} className={styles.button}>
            {action.text}
          </LampAnchor>
        </div>
        {config.tiles?.length ? (
          <ul className={styles.tiles}>
            {config.tiles.map((tile) => (
              <li key={tile.title}>
                <LampAnchor href={tile.href} className={styles.tile}>
                  <TileIcon name={tile.icon} className={styles.tileIcon} />
                  <h2 className={styles.tileTitle}>
                    {tile.title}
                    {isWebsite(tile.href) ? (
                      <MdOpenInNew
                        className={styles.externalIcon}
                        role="img"
                        title="(opens in a new tab)"
                      />
                    ) : null}
                  </h2>
                  <p className={styles.tileText}>{tile.text}</p>
                </LampAnchor>
              </li>
            ))}
          </ul>
        ) : null}
      </main>
      <div className={styles.footer}>
        <Footer
          {...footerProps}
          classNames={
            {
              ...footerProps.classNames,
              layout: `${footerProps.classNames?.layout ?? ''} ${styles.footerContent}`,
            } as FooterProps['classNames']
          }
        />
      </div>
    </div>
  );
};

export default LampLanding;
