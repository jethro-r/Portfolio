// PDF styles using @react-pdf/renderer
import { StyleSheet } from '@react-pdf/renderer';

export const cvStyles = StyleSheet.create({
  page: {
    padding: 40,
    backgroundColor: '#ffffff',
    fontSize: 10,
    lineHeight: 1.5,
    fontFamily: 'Helvetica',
  },
  header: {
    marginBottom: 20,
    borderBottom: '2px solid #0891b2',
    paddingBottom: 15,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 5,
  },
  title: {
    fontSize: 14,
    color: '#0891b2',
    marginBottom: 8,
  },
  contact: {
    fontSize: 9,
    color: '#64748b',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  contactItem: {
    marginRight: 15,
  },
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginRight: -10,
  },
  skillItem: {
    marginRight: 10,
    marginBottom: 5,
    backgroundColor: '#f1f5f9',
    padding: '3 8',
    borderRadius: 3,
    fontSize: 9,
  },
  experienceItem: {
    marginBottom: 10,
  },
  experienceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 3,
  },
  experienceTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  experiencePeriod: {
    fontSize: 9,
    color: '#64748b',
  },
  experienceCompany: {
    fontSize: 10,
    color: '#0891b2',
    marginBottom: 3,
  },
  experienceDescription: {
    fontSize: 9,
    color: '#475569',
    marginBottom: 3,
  },
  responsibilities: {
    marginLeft: 12,
    fontSize: 9,
    color: '#475569',
  },
  technologies: {
    fontSize: 8,
    color: '#64748b',
    marginTop: 3,
  },
  projectItem: {
    marginBottom: 8,
  },
  projectTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  projectDescription: {
    fontSize: 9,
    color: '#475569',
    marginTop: 2,
  },
  educationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  educationDegree: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  educationPeriod: {
    fontSize: 9,
    color: '#64748b',
  },
});

export const portfolioStyles = StyleSheet.create({
  page: {
    padding: 40,
    backgroundColor: '#ffffff',
    fontSize: 10,
    lineHeight: 1.5,
    fontFamily: 'Helvetica',
  },
  header: {
    marginBottom: 30,
    borderBottom: '2px solid #0891b2',
    paddingBottom: 20,
  },
  name: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    color: '#0891b2',
    marginBottom: 15,
  },
  contact: {
    fontSize: 10,
    color: '#64748b',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  contactItem: {
    marginRight: 20,
    marginBottom: 5,
  },
  bio: {
    fontSize: 11,
    color: '#475569',
    marginBottom: 10,
    lineHeight: 1.6,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
    borderBottom: '1px solid #e2e8f0',
    paddingBottom: 5,
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginRight: -10,
  },
  skillCategory: {
    width: '48%',
    marginBottom: 15,
    marginRight: '2%',
  },
  skillCategoryName: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#0891b2',
    marginBottom: 5,
  },
  skillItems: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  skillItem: {
    marginRight: 8,
    marginBottom: 4,
    backgroundColor: '#f1f5f9',
    padding: '4 10',
    borderRadius: 4,
    fontSize: 9,
  },
  experienceItem: {
    marginBottom: 20,
  },
  experienceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  experienceTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  experiencePeriod: {
    fontSize: 10,
    color: '#64748b',
  },
  experienceCompany: {
    fontSize: 11,
    color: '#0891b2',
    marginBottom: 5,
  },
  experienceDescription: {
    fontSize: 10,
    color: '#475569',
    marginBottom: 5,
    lineHeight: 1.5,
  },
  responsibilities: {
    marginLeft: 15,
    fontSize: 10,
    color: '#475569',
    lineHeight: 1.4,
  },
  technologies: {
    fontSize: 9,
    color: '#64748b',
    marginTop: 5,
  },
  projectItem: {
    marginBottom: 15,
    backgroundColor: '#f8fafc',
    padding: 12,
    borderRadius: 4,
  },
  projectTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 5,
  },
  projectDescription: {
    fontSize: 10,
    color: '#475569',
    marginBottom: 8,
    lineHeight: 1.5,
  },
  projectLinks: {
    fontSize: 9,
    color: '#0891b2',
    marginBottom: 5,
  },
  educationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingBottom: 10,
    borderBottom: '1px solid #e2e8f0',
  },
  educationLeft: {
    flex: 1,
  },
  educationDegree: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 2,
  },
  educationInstitution: {
    fontSize: 10,
    color: '#0891b2',
  },
  educationPeriod: {
    fontSize: 10,
    color: '#64748b',
  },
});
