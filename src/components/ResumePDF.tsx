import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Link,
} from '@react-pdf/renderer'
import {
  personal,
  experience,
  education,
  pdfCoreSkills,
  pdfProjects,
} from '../data/resume'

/** Premium VIP CV — modern executive layout aligned with portfolio branding */
const C = {
  navy: '#0A1628',
  navyMid: '#12233A',
  teal: '#0D9488',
  tealSoft: '#E6F7F5',
  ink: '#0F172A',
  body: '#334155',
  muted: '#64748B',
  line: '#E2E8F0',
  white: '#FFFFFF',
  chipBg: '#F1F5F9',
}

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    fontSize: 9,
    color: C.ink,
    backgroundColor: C.white,
    paddingBottom: 36,
  },

  /* ── Header ── */
  header: {
    backgroundColor: C.navy,
    paddingTop: 28,
    paddingBottom: 22,
    paddingHorizontal: 36,
    marginBottom: 0,
  },
  accentBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: C.teal,
  },
  name: {
    fontSize: 24,
    fontFamily: 'Helvetica-Bold',
    color: C.white,
    letterSpacing: 0.6,
    marginBottom: 8,
    lineHeight: 1.2,
  },
  tagline: {
    fontSize: 8.5,
    color: '#99F6E4',
    fontFamily: 'Helvetica-Bold',
    letterSpacing: 0.2,
    lineHeight: 1.4,
    marginBottom: 14,
    maxWidth: 480,
  },
  contactRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  contactPill: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    borderRadius: 4,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  contactText: {
    fontSize: 7.5,
    color: '#CBD5E1',
  },
  contactLink: {
    fontSize: 7.5,
    color: '#5EEAD4',
    textDecoration: 'none',
  },

  /* ── Body ── */
  body: {
    paddingTop: 18,
    paddingHorizontal: 36,
  },

  /* ── Section ── */
  section: {
    marginBottom: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionAccent: {
    width: 3,
    height: 11,
    backgroundColor: C.teal,
    marginRight: 8,
    borderRadius: 1,
  },
  sectionTitle: {
    fontSize: 10,
    fontFamily: 'Helvetica-Bold',
    color: C.navy,
    textTransform: 'uppercase',
    letterSpacing: 1.4,
  },
  sectionRule: {
    flex: 1,
    height: 1,
    backgroundColor: C.line,
    marginLeft: 10,
  },

  summary: {
    fontSize: 8.5,
    color: C.body,
    lineHeight: 1.5,
    textAlign: 'justify',
  },

  /* ── Experience ── */
  jobBlock: {
    marginBottom: 10,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  jobBlockLast: {
    marginBottom: 0,
    paddingBottom: 0,
    borderBottomWidth: 0,
  },
  jobTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 2,
  },
  jobRole: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 9.5,
    color: C.ink,
    flex: 1,
    paddingRight: 8,
  },
  periodBadge: {
    backgroundColor: C.tealSoft,
    borderRadius: 3,
    paddingVertical: 2,
    paddingHorizontal: 6,
  },
  periodText: {
    fontSize: 7,
    fontFamily: 'Helvetica-Bold',
    color: C.teal,
  },
  jobCompany: {
    fontSize: 8.5,
    fontFamily: 'Helvetica-Bold',
    color: C.teal,
    marginBottom: 1,
  },
  jobLoc: {
    fontSize: 7.5,
    color: C.muted,
    marginBottom: 4,
  },
  bulletRow: {
    flexDirection: 'row',
    marginBottom: 2,
    paddingLeft: 2,
  },
  bulletDot: {
    width: 10,
    fontSize: 8,
    color: C.teal,
  },
  bulletText: {
    flex: 1,
    fontSize: 8,
    color: C.body,
    lineHeight: 1.4,
  },

  /* ── Education ── */
  eduCard: {
    backgroundColor: C.chipBg,
    borderRadius: 4,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderLeftWidth: 3,
    borderLeftColor: C.teal,
  },
  eduTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  eduDegree: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 9,
    color: C.ink,
    flex: 1,
    paddingRight: 8,
  },
  eduMeta: {
    fontSize: 7.5,
    color: C.muted,
    marginTop: 3,
    lineHeight: 1.4,
  },

  /* ── Skills ── */
  skillRow: {
    flexDirection: 'row',
    marginBottom: 4,
    alignItems: 'flex-start',
  },
  skillLabel: {
    width: 92,
    fontFamily: 'Helvetica-Bold',
    fontSize: 7.5,
    color: C.navy,
    backgroundColor: C.tealSoft,
    paddingVertical: 3,
    paddingHorizontal: 5,
    borderRadius: 2,
    marginRight: 8,
  },
  skillValue: {
    flex: 1,
    fontSize: 7.5,
    color: C.body,
    lineHeight: 1.45,
    paddingTop: 2,
  },

  /* ── Projects ── */
  projectBlock: {
    marginBottom: 6,
  },
  projectTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
    flexWrap: 'wrap',
  },
  projectTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 8.5,
    color: C.ink,
    marginRight: 6,
  },
  categoryBadge: {
    backgroundColor: C.navy,
    borderRadius: 2,
    paddingVertical: 1.5,
    paddingHorizontal: 5,
  },
  categoryText: {
    fontSize: 6.5,
    fontFamily: 'Helvetica-Bold',
    color: C.white,
    letterSpacing: 0.3,
  },
  projectDesc: {
    fontSize: 7.5,
    color: C.body,
    lineHeight: 1.4,
  },

  /* ── Footer ── */
  footer: {
    position: 'absolute',
    bottom: 14,
    left: 36,
    right: 36,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: C.line,
    paddingTop: 8,
  },
  footerText: {
    fontSize: 7,
    color: C.muted,
  },
  footerAccent: {
    fontSize: 7,
    color: C.teal,
    fontFamily: 'Helvetica-Bold',
  },
})

function SectionTitle({ children }: { children: string }) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionAccent} />
      <Text style={styles.sectionTitle}>{children}</Text>
      <View style={styles.sectionRule} />
    </View>
  )
}

function PageFooter() {
  return (
    <View style={styles.footer} fixed>
      <Text style={styles.footerText}>{personal.name} — Curriculum Vitae</Text>
      <Text
        style={styles.footerAccent}
        render={({ pageNumber, totalPages }) =>
          `Page ${pageNumber} of ${totalPages}`
        }
      />
    </View>
  )
}

export default function ResumePDF() {
  return (
    <Document
      title={`${personal.name} — CV`}
      author={personal.name}
      subject="Senior .NET Developer — Professional Curriculum Vitae"
      keywords=".NET, Full-Stack, ASP.NET Core, React, Azure"
    >
      <Page size="A4" style={styles.page}>
        {/* VIP Header */}
        <View style={styles.header}>
          <View style={styles.accentBar} />
          <Text style={styles.name}>{personal.name}</Text>
          <Text style={styles.tagline}>{personal.tagline}</Text>
          <View style={styles.contactRow}>
            <View style={styles.contactPill}>
              <Text style={styles.contactText}>{personal.location}</Text>
            </View>
            <View style={styles.contactPill}>
              <Text style={styles.contactText}>{personal.phone}</Text>
            </View>
            <View style={styles.contactPill}>
              <Link src={personal.linkedin} style={styles.contactLink}>
                {personal.linkedinLabel}
              </Link>
            </View>
            <View style={styles.contactPill}>
              <Link src={personal.github} style={styles.contactLink}>
                {personal.githubLabel}
              </Link>
            </View>
          </View>
        </View>

        <View style={styles.body}>
          {/* Summary */}
          <View style={styles.section}>
            <SectionTitle>Professional Summary</SectionTitle>
            <Text style={styles.summary}>{personal.summary}</Text>
          </View>

          {/* Experience */}
          <View style={styles.section}>
            <SectionTitle>Professional Experience</SectionTitle>
            {experience.map((job, i) => (
              <View
                key={`${job.company}-${job.period}`}
                style={[
                  styles.jobBlock,
                  i === experience.length - 1 ? styles.jobBlockLast : {},
                ]}
                wrap={false}
              >
                <View style={styles.jobTop}>
                  <Text style={styles.jobRole}>{job.role}</Text>
                  <View style={styles.periodBadge}>
                    <Text style={styles.periodText}>{job.period}</Text>
                  </View>
                </View>
                <Text style={styles.jobCompany}>{job.company}</Text>
                <Text style={styles.jobLoc}>{job.location}</Text>
                {job.highlights.slice(0, 2).map((h) => (
                  <View key={h} style={styles.bulletRow}>
                    <Text style={styles.bulletDot}>•</Text>
                    <Text style={styles.bulletText}>{h}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>

          {/* Education */}
          <View style={styles.section}>
            <SectionTitle>Education</SectionTitle>
            {education.map((edu) => (
              <View key={edu.degree} style={styles.eduCard} wrap={false}>
                <View style={styles.eduTop}>
                  <Text style={styles.eduDegree}>{edu.degree}</Text>
                  <View style={styles.periodBadge}>
                    <Text style={styles.periodText}>{edu.period}</Text>
                  </View>
                </View>
                <Text style={styles.eduMeta}>
                  {edu.institution} · {edu.location}
                </Text>
              </View>
            ))}
          </View>

          {/* Skills */}
          <View style={styles.section}>
            <SectionTitle>Core Competencies</SectionTitle>
            {pdfCoreSkills.map((row) => (
              <View key={row.label} style={styles.skillRow} wrap={false}>
                <Text style={styles.skillLabel}>{row.label}</Text>
                <Text style={styles.skillValue}>{row.value}</Text>
              </View>
            ))}
          </View>

          {/* Projects */}
          <View style={styles.section}>
            <SectionTitle>Featured Projects</SectionTitle>
            {pdfProjects.map((p) => (
              <View key={p.title} style={styles.projectBlock} wrap={false}>
                <View style={styles.projectTop}>
                  <Text style={styles.projectTitle}>{p.title}</Text>
                  <View style={styles.categoryBadge}>
                    <Text style={styles.categoryText}>{p.category}</Text>
                  </View>
                </View>
                <Text style={styles.projectDesc}>{p.description}</Text>
              </View>
            ))}
          </View>
        </View>

        <PageFooter />
      </Page>
    </Document>
  )
}
