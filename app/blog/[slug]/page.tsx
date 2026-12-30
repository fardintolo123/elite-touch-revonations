import type { Metadata } from 'next'
import { Fragment } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ContactSection } from '@/components/ContactSection'
import { PageHero } from '@/components/PageHero'
import { ProjectFigure } from '@/components/ProjectFigure'
import { SchemaGraph } from '@/components/SchemaGraph'
import { buildMetadata } from '@/lib/metadata'
import { blogPosts, getBlogPost } from '@/lib/blog'
import { businessInfo } from '@/lib/businessInfo'
import { formatDayMonthYear } from '@/lib/dateLabels'
import { projectBySlug } from '@/lib/projects'
import { FaqList } from '@/components/FaqList'
import { getGuideFigures } from '@/lib/guideFigures'
import styles from '../blog.module.css'

const sectionAnchor = (heading: string) =>
  `section-${heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`

const countWords = (value: string) =>
  value.replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length

/**
 * Choose the section boundaries that keep the text stretches around the new
 * visuals within the four-screen mobile reading budget. One figure sits near
 * 38% of the article weight; the longest guides get two, near 26% and 58%,
 * counting the quick answer, body and FAQ. Section anchors and order stay put.
 */
function figureBoundaries(
  sections: { heading: string; paragraphs: string[] }[],
  quickAnswerWords: number,
  faqWords: number,
  count: number,
) {
  if (!sections.length || !count) return []

  const sectionWords = sections.map(
    (section) =>
      countWords(section.heading) +
      section.paragraphs.reduce((total, paragraph) => total + countWords(paragraph), 0),
  )
  const total =
    quickAnswerWords + sectionWords.reduce((sum, words) => sum + words, 0) + faqWords + 90
  const prefixes: number[] = []
  let cumulative = quickAnswerWords
  for (const words of sectionWords) {
    cumulative += words
    prefixes.push(cumulative)
  }
  const shares = count === 1 ? [0.38] : [0.26, 0.58]
  const boundaries: number[] = []
  let minimumIndex = 0
  for (const share of shares.slice(0, count)) {
    const target = total * share
    let best = minimumIndex
    let bestDistance = Number.POSITIVE_INFINITY
    for (let index = minimumIndex; index < sections.length; index += 1) {
      const distance = Math.abs(prefixes[index] - target)
      if (distance < bestDistance) {
        best = index
        bestDistance = distance
      }
    }
    boundaries.push(best)
    minimumIndex = Math.min(best + 1, sections.length - 1)
  }
  return boundaries
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}

  return buildMetadata({
    path: `/blog/${post.slug}/`,
    title: post.metaTitle ?? post.title,
    description: post.description,
    type: 'article',
  })
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()

  const heroProject = post.heroProject
    ? projectBySlug(post.heroProject.slug)
    : undefined
  const figures = getGuideFigures(post.slug)
  const quickAnswerWords = post.quickAnswer
    ? countWords(
        [
          post.quickAnswer.heading,
          ...post.quickAnswer.paragraphs,
          post.quickAnswer.table.caption,
          ...post.quickAnswer.table.columns,
          ...post.quickAnswer.table.rows.flatMap((row) => [row.label, row.detail, row.value]),
          post.quickAnswer.note,
          post.quickAnswer.cta.label,
        ].join(' '),
      )
    : 0
  const faqWords =
    post.faq?.reduce(
      (total, item) => total + countWords(item.question) + countWords(item.answer),
      0,
    ) ?? 0
  const figureBoundaryIndexes = figureBoundaries(
    post.sections,
    quickAnswerWords,
    faqWords,
    figures.length,
  )

  return (
    <>
      <div>
        <PageHero
          title={post.title}
          leads={[post.description]}
          facts={[
            { label: 'Published', value: formatDayMonthYear(post.published) },
            ...(post.updated
              ? [{ label: 'Updated', value: formatDayMonthYear(post.updated) }]
              : []),
            { label: 'Reading time', value: post.readTime },
          ]}
          image={
            heroProject
              ? { project: heroProject, imageIndex: post.heroProject?.imageIndex }
              : undefined
          }
          full
        >
          {post.sections.length > 0 && (
            <nav aria-label="In this guide" style={{ marginTop: 'var(--et-space-6)' }}>
              <div className={styles.heroGuideHead}>
                <p className="et-caption">In this guide</p>
                <p
                  id="hero-guide-scroll-hint"
                  className={`et-caption ${styles.heroGuideCue}`}
                >
                  Scroll for more <span aria-hidden="true">→</span>
                </p>
              </div>
              {/* No aria-describedby: CSS hides the cue above 597px, so a reference
                  would still compute "Scroll for more" from the display:none hint
                  where the row wraps. The cue already precedes the list in reading order. */}
              <ul className={styles.heroGuideLinks}>
                {post.sections.map((section) => (
                  <li key={section.heading}>
                    <Link
                      href={`#${sectionAnchor(section.heading)}`}
                      className={styles.heroGuideLink}
                    >
                      {section.heading}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </PageHero>
      </div>
      <article className="et-section et-band-surface">
          <div className="et-container">
            <div className={styles.articleContent}>
              <nav className={styles.postNavigation} aria-label="Blog post navigation">
                <Link href="/blog/" className="et-link">All guides</Link>
                <span aria-hidden="true">/</span>
                <span>{post.category}</span>
              </nav>
              <div className="et-stack et-blog-prose">
                {post.quickAnswer ? (
                  <section className="et-card et-card-tinted et-blog-quick-answer">
                    <h2 className="et-h2">{post.quickAnswer.heading}</h2>
                    {post.quickAnswer.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="et-body">{paragraph}</p>
                    ))}
                    <div className="et-table-wrap">
                      <table className="et-table">
                        <caption>{post.quickAnswer.table.caption}</caption>
                        <thead>
                          <tr>
                            {post.quickAnswer.table.columns.map((column) => (
                              <th key={column} scope="col">{column}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {post.quickAnswer.table.rows.map((row) => (
                            <tr key={row.label}>
                              <th scope="row">
                                {row.label}
                                <span className="et-body-sm et-table-note">{row.detail}</span>
                              </th>
                              <td>{row.value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="et-body">{post.quickAnswer.note}</p>
                    <p>
                      <Link
                        href={post.quickAnswer.cta.href}
                        className="et-btn et-btn-primary et-btn-md"
                        data-heatmap-label="Blog - quick answer CTA"
                      >
                        {post.quickAnswer.cta.label}
                      </Link>
                    </p>
                  </section>
                ) : null}
                {post.sections.map((section, index) => (
                  <Fragment key={section.heading}>
                    <section
                      id={sectionAnchor(section.heading)}
                      className="et-blog-section"
                    >
                      <h2 className="et-h2">{section.heading}</h2>
                      {section.paragraphs.map((paragraph, i) => <p key={i} className="et-body" dangerouslySetInnerHTML={{ __html: paragraph }} />)}
                    </section>
                    {figureBoundaryIndexes.map((boundary, figureIndex) =>
                      boundary === index && figures[figureIndex] ? (
                        <ProjectFigure
                          key={`${figures[figureIndex].photo}-${figureIndex}`}
                          projectSlug={figures[figureIndex].projectSlug}
                          photo={figures[figureIndex].photo}
                          label="Real project"
                          sizes="(min-width: 1024px) 600px, 100vw"
                        />
                      ) : null,
                    )}
                  </Fragment>
                ))}
                {post.faq && post.faq.length > 0 && (
                  <section>
                    <h2 className="et-h2">Frequently asked questions</h2>
                    <div style={{ marginTop: 'var(--et-space-4)' }}>
                      <FaqList items={post.faq} />
                    </div>
                  </section>
                )}
                {/*
                  Author/publisher attribution. The guides are published by the
                  business, not by a named individual, so the block names the
                  real people behind it and the real licence rather than
                  inventing a personal byline (CLAUDE.md Business Rules).

                  Keep the sentences short and the words plain: this renders on
                  every one of the blog posts, and a shared block with long
                  words is the documented way this site's Flesch gate has been
                  tanked before.
                */}
                <section className={styles.postByline} aria-labelledby="post-publisher">
                  <h2 id="post-publisher" className="et-h4">Who writes these guides</h2>
                  <p className="et-body">
                    {`${businessInfo.name} is a family business in Sydney. Four of the Dawood family run it: Omar, Adam, Farah and Mohammed. We only work on bathrooms, ensuites, powder rooms and laundries.`}
                  </p>
                  <p className="et-body">
                    {`Omar holds NSW Builder Licence ${businessInfo.builderLicence}. Adam is a licensed tiler with more than 25 years on site. Farah plans the layout and the finishes. Mohammed helps run the job.`}
                  </p>
                  <p className="et-body">
                    {`We write these guides from the work we do. First published ${formatDayMonthYear(post.published)}.${post.updated ? ` Last revised ${formatDayMonthYear(post.updated)}.` : ''} `}
                    <Link
                      href="/about-us/"
                      className="et-link"
                      data-heatmap-label="About - blog article"
                    >
                      Meet the team
                    </Link>
                    {' or call us on '}
                    <a
                      href={businessInfo.phone.href}
                      className="et-link"
                      data-heatmap-label="Call - blog article"
                    >
                      {businessInfo.phone.display}
                    </a>
                    .
                  </p>
                </section>
              </div>
            </div>
          </div>
      </article>
      <ContactSection />
      <SchemaGraph
        path={`/blog/${post.slug}/`}
        name={post.title}
        description={post.description}
        pageType="WebPage"
        faqs={post.faq}
        primaryImage={
          heroProject
            ? heroProject.images[post.heroProject?.imageIndex ?? 0]
            : undefined
        }
        article={{
          headline: post.title,
          description: post.description,
          datePublished: post.published,
          dateModified: post.updated,
          section: post.category,
        }}
      />
    </>
  )
}
