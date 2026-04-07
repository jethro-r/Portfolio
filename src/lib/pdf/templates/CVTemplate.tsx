import {
  Document,
  Page,
  Text,
  View,
  Font,
} from '@react-pdf/renderer';
import { cvStyles } from '../styles';

// Register fonts (using built-in fonts for now)
// Font.register({
//   family: 'Inter',
//   src: 'https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff2',
// });

interface CVData {
  personal: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    github: string;
    shortBio: string;
  };
  experiences: Array<{
    title: string;
    company: string;
    period: string;
    description: string;
    responsibilities: string[];
    technologies: string[];
  }>;
  projects: Array<{
    title: string;
    description: string;
    technologies: string[];
    githubUrl: string;
  }>;
  education: Array<{
    degree: string;
    institution: string;
    period: string;
  }>;
  skills: string[]; // Flat list of all skills
}

export function CVTemplate({ data }: { data: CVData }) {
  // Limit experiences to last 3-4 for CV
  const recentExperiences = data.experiences.slice(0, 4);

  // Limit projects to top 2-3 for CV
  const topProjects = data.projects.slice(0, 3);

  // Get unique skills for CV
  const allSkills = [...new Set(data.skills)].slice(0, 15);

  return (
    <Document>
      <Page size="A4" style={cvStyles.page}>
        {/* Header */}
        <View style={cvStyles.header}>
          <Text style={cvStyles.name}>{data.personal.name}</Text>
          <Text style={cvStyles.title}>{data.personal.title}</Text>
          <View style={cvStyles.contact}>
            <Text style={cvStyles.contactItem}>{data.personal.email}</Text>
            <Text style={cvStyles.contactItem}>{data.personal.phone}</Text>
            <Text style={cvStyles.contactItem}>{data.personal.location}</Text>
            <Text style={cvStyles.contactItem}>{data.personal.github}</Text>
          </View>
        </View>

        {/* Profile */}
        <View style={cvStyles.section}>
          <Text style={cvStyles.sectionTitle}>Profile</Text>
          <Text style={cvStyles.experienceDescription}>{data.personal.shortBio}</Text>
        </View>

        {/* Skills */}
        <View style={cvStyles.section}>
          <Text style={cvStyles.sectionTitle}>Skills</Text>
          <View style={cvStyles.skillsGrid}>
            {allSkills.map((skill, index) => (
              <Text key={index} style={cvStyles.skillItem}>
                {skill}
              </Text>
            ))}
          </View>
        </View>

        {/* Experience */}
        <View style={cvStyles.section}>
          <Text style={cvStyles.sectionTitle}>Experience</Text>
          {recentExperiences.map((exp, index) => (
            <View key={index} style={cvStyles.experienceItem}>
              <View style={cvStyles.experienceHeader}>
                <Text style={cvStyles.experienceTitle}>{exp.title}</Text>
                <Text style={cvStyles.experiencePeriod}>{exp.period}</Text>
              </View>
              <Text style={cvStyles.experienceCompany}>{exp.company}</Text>
              <Text style={cvStyles.experienceDescription}>{exp.description}</Text>
              {exp.responsibilities.length > 0 && (
                <View style={cvStyles.responsibilities}>
                  {exp.responsibilities.map((resp, i) => (
                    <Text key={i}>• {resp}</Text>
                  ))}
                </View>
              )}
              {exp.technologies.length > 0 && (
                <Text style={cvStyles.technologies}>
                  Technologies: {exp.technologies.join(', ')}
                </Text>
              )}
            </View>
          ))}
        </View>

        {/* Education */}
        {data.education.length > 0 && (
          <View style={cvStyles.section}>
            <Text style={cvStyles.sectionTitle}>Education</Text>
            {data.education.map((edu, index) => (
              <View key={index} style={cvStyles.educationItem}>
                <Text style={cvStyles.educationDegree}>
                  {edu.degree} - {edu.institution}
                </Text>
                <Text style={cvStyles.educationPeriod}>{edu.period}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Projects */}
        <View style={cvStyles.section}>
          <Text style={cvStyles.sectionTitle}>Featured Projects</Text>
          {topProjects.map((proj, index) => (
            <View key={index} style={cvStyles.projectItem}>
              <Text style={cvStyles.projectTitle}>{proj.title}</Text>
              <Text style={cvStyles.projectDescription}>{proj.description}</Text>
              {proj.technologies.length > 0 && (
                <Text style={cvStyles.technologies}>
                  {proj.technologies.join(', ')}
                </Text>
              )}
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
}
