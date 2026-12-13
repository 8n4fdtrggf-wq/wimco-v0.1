'use client';

import { useEffect, useRef } from 'react';
import type { WorkContent, WorkItem } from '@/content/types';
import { cx } from '@/lib/css';
import { rankByRevenue } from '@/lib/work';
import styles from './Work.module.css';

/**
 * Referenser som en scroll stack: ett stort kort per case. Korten är sticky, så nästa kort glider
 * upp och lägger sig ovanpå när man scrollar, och de underliggande krymper lite bakåt.
 * Staplingen sköts av CSS (position: sticky); skriptet lägger bara till krympningen och stängs av
 * vid prefers-reduced-motion. Innehållet kommer från content/site.ts (work.items), rangordnat efter
 * kundens omsättning. Startsidan visar de `homeCount` största och länkar till /referenser/ (variant "all").
 */
export function Work({
  content,
  variant = 'home',
  title,
  lede,
}: {
  content: WorkContent;
  variant?: 'home' | 'all';
  title?: string;
  lede?: string;
}) {
  const listRef = useRef<HTMLOListElement>(null);
  const ranked = rankByRevenue(content.items);
  const items = variant === 'home' ? ranked.slice(0, content.homeCount) : ranked;
  const total = items.length;
  const more = variant === 'home' && ranked.length > items.length;
  const Heading = variant === 'all' ? 'h1' : 'h2';

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const slots = Array.from(list.querySelectorAll<HTMLElement>('[data-slot]'));
    const cards = slots.map((s) => s.querySelector<HTMLElement>('[data-card]')!);
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reduce.matches) {
        cards.forEach((c) => { c.style.transform = ''; c.style.setProperty('--shade', '0'); });
        return;
      }
      const rects = slots.map((s) => s.getBoundingClientRect());
      cards.forEach((card, i) => {
        // Hur många av korten efter detta har glidit upp över det (0 → 1 per kort).
        let depth = 0;
        for (let j = i + 1; j < slots.length; j++) {
          const covered = (rects[i].bottom - rects[j].top) / rects[i].height;
          depth += Math.min(1, Math.max(0, covered));
        }
        card.style.transform = depth ? `scale(${1 - Math.min(depth, 3) * 0.045})` : '';
        card.style.setProperty('--shade', String(Math.min(depth, 3) * 0.06));
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    reduce.addEventListener('change', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      reduce.removeEventListener('change', onScroll);
    };
  }, []);

  return (
    <section id="referenser" className={cx('section', styles.work)} aria-labelledby="referenser-title">
      <div className="wrap">
        <div className={styles.head}>
          <Heading id="referenser-title" className={cx(styles.title, variant === 'all' && styles.pageTitle)} data-rise="">
            {title ?? content.title}
          </Heading>
          {(lede ?? content.lede) && (
            <p className={styles.lede} data-rise="">
              {lede ?? content.lede}
            </p>
          )}
        </div>

        <ol ref={listRef} className={styles.stack} aria-label={content.listLabel}>
          {items.map((item, i) => (
            <li key={item.id} className={styles.slot} data-slot="" style={{ ['--i' as string]: i }}>
              <Card item={item} index={i} total={total} content={content} level={variant === 'all' ? 'h2' : 'h3'} />
            </li>
          ))}
        </ol>

        {more && (
          <p className={styles.allWrap}>
            <a className={styles.all} href={content.all.href}>
              {content.all.label.replace('{count}', String(ranked.length))}
              <i aria-hidden="true">→</i>
            </a>
          </p>
        )}

        <a className={styles.next} href={content.next.cta.href}>
          <span>
            <b>{content.next.title}</b>
            <small>{content.next.body}</small>
          </span>
          <em>
            {content.next.cta.label}
            <i aria-hidden="true">→</i>
          </em>
        </a>
      </div>
    </section>
  );
}

function Card({ item, index, total, content, level }: { item: WorkItem; index: number; total: number; content: WorkContent; level: 'h2' | 'h3' }) {
  const Name = level;
  const phone = item.frame === 'phone';
  const label = content.screenLabel.replace('{name}', item.name);
  const img = (
    <img
      src={item.image.src}
      width={item.image.width}
      height={item.image.height}
      alt={label}
      loading={index === 0 ? 'eager' : 'lazy'}
      decoding="async"
    />
  );

  return (
    <article className={cx(styles.card, phone && styles.isPhone)} data-card="" aria-labelledby={`case-${item.id}`}>
      <div className={styles.media}>
        {phone ? (
          <div className={styles.phone}>{img}</div>
        ) : (
          <div className={styles.browser}>
            <div className={styles.bar} aria-hidden="true">
              <i />
              <i />
              <i />
              <span>{item.host}</span>
            </div>
            {img}
          </div>
        )}
      </div>

      <div className={styles.body}>
        <p className={cx(styles.meta, 'mono')}>
          <span>
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <span>{item.about}</span>
        </p>
        <Name id={`case-${item.id}`} className={styles.name}>
          {item.caseHref ? <a href={item.caseHref}>{item.name}</a> : item.name}
        </Name>
        {item.summary && <p className={styles.summary}>{item.summary}</p>}
        <ul className={styles.did} aria-label={`${content.didLabel}: ${item.name}`}>
          {item.did.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <div className={styles.links}>
          {item.caseHref && (
            <a className={styles.read} href={item.caseHref}>
              {content.readCase}
              <span className="sr-only">: {item.name}</span>
              <i aria-hidden="true">→</i>
            </a>
          )}
          {item.href && (
            <a className={styles.visit} href={item.href} target="_blank" rel="noopener">
              {content.visit}
              <span className="sr-only"> {item.name}</span>
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
