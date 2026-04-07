import {
  Document,
  Page,
  Text,
  View,
} from '@react-pdf/renderer';
import { portfolioStyles } from '../styles';

interface PortfolioData {
  personal: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    github: string;
    bio: string;
  };
  experiences: Array<{
    title: string;
    company: string;
    period: string;
    description: string;
    responsibilities: string[];
    technologies: string[];
    type: string;
  }>;
  projects: Array<{
    title: string;
    description: string;
    technologies: string[];
    githubUrl: string;
    liveUrl?: string;
  }>;
  education: Array<{
    degree: string;
    institution: string;
    period: string;
    description?: string;
  }>;
  skills: Array<{
    name: string;
    skills: string[];
  }>;
}

export function PortfolioTemplate({ data }: { data: PortfolioData }) {
  const workExperiences = data.experiences.filter((e) => e.type === 'work');
  const otherExperiences = data.experiences.filter((e) => e.type !== 'work');

  return (
    <Document>
      {/* Page 1: Cover & About */}
      <Page size="A4" style={portfolioStyles.page}>
        <View style={portfolioStyles.header}>
          <Text style={portfolioStyles.name}>{data.personal.name}</Text>
          <Text style={portfolioStyles.title}>{data.personal.title}</Text>
          <View style={portfolioStyles.contact}>
            <Text style={portfolioStyles.contactItem}>Email: {data.personal.email}</Text>
            <Text style={portfolioStyles.contactItem}>Phone: {data.personal.phone}</Text>
            <Text style={portfolioStyles.contactItem}>Location: {data.personal.location}</Text>
            <Text style={portfolioStyles.contactItem}>GitHub: {data.personal.github}</Text>
          </View>
        </View>

        <View style={portfolioStyles.section}>
          <Text style={portfolioStyles.sectionTitle}>About</Text>
          <Text style={portfolioStyles.bio}>{data.personal.bio}</Text>
        </View>

        <View style={portfolioStyles.section}>
          <Text style={portfolioStyles.sectionTitle}>Skills</Text>
          <View style={portfolioStyles.skillsGrid}>
            {data.skills.map((category, index) => (
              <View key={index} style={portfolioStyles.skillCategory}>
                <Text style={portfolioStyles.skillCategoryName}>{category.name}</Text>
                <View style={portfolioStyles.skillItems}>
                  {category.skills.map((skill, i) => (
                    <Text key={i} style={portfolioStyles.skillItem}>
                      {skill}
                    </Text>
                  ))}
                </View>
              </View>
            ))}
          </View>
        </View>
      </Page>

      {/* Page 2: Work Experience */}
      <Page size="A4" style={portfolioStyles.page}>
        <View style={portfolioStyles.header}>
          <Text style={portfolioStyles.name}>Experience</Text>
          <Text style={portfolioStyles.title}>Work History</Text>
        </View>

        <View style={portfolioStyles.section}>
          {workExperiences.map((exp, index) => (
            <View key={index} style={portfolioStyles.experienceItem}>
              <View style={portfolioStyles.experienceHeader}>
                <Text style={portfolioStyles.experienceTitle}>{exp.title}</Text>
                <Text style={portfolioStyles.experiencePeriod}>{exp.period}</Text>
              </View>
              <Text style={portfolioStyles.experienceCompany}>{exp.company}</Text>
              <Text style={portfolioStyles.experienceDescription}>{exp.description}</Text>
              {exp.responsibilities.length > 0 && (
                <View style={portfolioStyles.responsibilities}>
                  {exp.responsibilities.map((resp, i) => (
                    <Text key={i}>• {resp}</Text>
                  ))}
                </View>
              )}
              {exp.technologies.length > 0 && (
                <Text style={portfolioStyles.technologies}>
                  Technologies: {exp.technologies.join(', ')}
                </Text>
              )}
            </View>
          ))}
        </View>

        {otherExperiences.length > 0 && (
          <View style={portfolioStyles.section}>
            <Text style={portfolioStyles.sectionTitle}>Other Experience</Text>
            {otherExperiences.map((exp, index) => (
              <View key={index} style={portfolioStyles.experienceItem}>
                <View style={portfolioStyles.experienceHeader}>
                  <Text style={portfolioStyles.experienceTitle}>{exp.title}</Text>
                  <Text style={portfolioStyles.experiencePeriod}>{exp.period}</Text>
                </View>
                <Text style={portfolioStyles.experienceCompany}>{exp.company}</Text>
                <Text style={portfolioStyles.experienceDescription}>{exp.description}</Text>
                {exp.technologies.length > 0 && (
                  <Text style={portfolioStyles.technologies}>
                    Technologies: {exp.technologies.join(', ')}
                  </Text>
                )}
              </View>
            ))}
          </View>
        )}
      </Page>

      {/* Page 3: Education */}
      {data.education.length > 0 && (
        <Page size="A4" style={portfolioStyles.page}>
          <View style={portfolioStyles.header}>
            <Text style={portfolioStyles.name}>Education</Text>
            <Text style={portfolioStyles.title}>Academic Background</Text>
          </View>

          <View style={portfolioStyles.section}>
            {data.education.map((edu, index) => (
              <View key={index} style={portfolioStyles.educationItem}>
                <View style={portfolioStyles.educationLeft}>
                  <Text style={portfolioStyles.educationDegree}>{edu.degree}</Text>
                  <Text style={portfolioStyles.educationInstitution}>{edu.institution}</Text>
                  {edu.description && (
                    <Text style={portfolioStyles.experienceDescription}>{edu.description}</Text>
                  )}
                </View>
                <Text style={portfolioStyles.educationPeriod}>{edu.period}</Text>
              </View>
            ))}
          </View>
        </Page>
      )}

      {/* Page 4+: Projects */}
      {data.projects.map((proj, index) => (
        <Page key={index} size="A4" style={portfolioStyles.page}>
          <View style={portfolioStyles.header}>
            <Text style={portfolioStyles.name}>Projects</Text>
            <Text style={portfolioStyles.title}>{proj.title}</Text>
          </View>

          <View style={portfolioStyles.projectItem}>
            <Text style={portfolioStyles.projectDescription}>{proj.description}</Text>
            <Text style={portfolioStyles.projectLinks}>GitHub: {proj.githubUrl}</Text>
            {proj.liveUrl && <Text style={portfolioStyles.projectLinks}>Live: {proj.liveUrl}</Text>}
            <Text style={portfolioStyles.technologies}>
              Technologies: {proj.technologies.join(', ')}
            </Text>
          </View>
        </Page>
      ))}
    </Document>
  );
}
