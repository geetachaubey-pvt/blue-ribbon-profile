import campus from '@/assets/campus.asset.json';
import plant from '@/assets/plant.asset.json';
import chatbot from '@/assets/chatbot.asset.json';
import mcp from '@/assets/mcp.asset.json';
import parking from '@/assets/parking.asset.json';
import vehicle from '@/assets/vehicle.asset.json';
import profilePhotoAsset from '@/assets/profile-photo.jpg.asset.json';
import { z } from 'zod';

export const profilePhoto = { src: profilePhotoAsset.url, alt: 'Geeta Chaubey, Information Technology engineering student' };
export const internship = { organization: 'Imarticus Learning', start: '2026-06-01', end: '2026-08-11', hours: 120, grade: 'A' };
export const projects = [
 { id: 'campus', name: 'CampusOS', subtitle: 'AI Smart Classroom & Timetable Management', category: 'Web Development', image: campus.url, description: 'An AI-powered platform that simplifies classroom management and timetable scheduling.', technologies: ['React.js', 'Node.js', 'PostgreSQL', 'Prisma', 'Groq API'], features: ['Smart timetable generation', 'Faculty availability management', 'Classroom allocation', 'Scheduling conflict detection', 'Classroom utilization', 'Admin dashboard', 'AI-powered assistance'] },
 { id: 'plant', name: 'Plant Disease Detection', subtitle: 'Machine Learning Classification', category: 'AI & ML', image: plant.url, description: 'A machine learning application exploring plant disease identification through classification.', technologies: ['Python', 'Machine Learning', 'Flask', 'HTML', 'CSS', 'JavaScript'], features: ['Plant disease classification', 'Data preprocessing', 'Model training', 'Disease prediction', 'Web-based application interface'] },
 { id: 'chatbot', name: 'Apna ChatGPT', subtitle: 'Conversational AI Chatbot', category: 'Generative AI', image: chatbot.url, description: 'A personal chatbot project exploring conversational AI and intelligent responses to user queries.', technologies: ['Python', 'LLM APIs'], features: ['Conversational interaction', 'AI-powered responses', 'User query processing', 'Exploration of LLM integration'] },
 { id: 'mcp', name: 'MCP Server', subtitle: 'Model Context Protocol', category: 'Generative AI', image: mcp.url, description: 'Exploring how AI applications connect with external tools and services through MCP.', technologies: ['MCP', 'AI Agents'], features: ['MCP server concepts', 'Tool integration', 'AI application connectivity', 'AI agent workflows'] },
 { id: 'parking', name: 'Smart Parking System', subtitle: 'Second Year · Semester 3', category: 'Academic & IoT', image: parking.url, description: 'An academic project focused on smart parking management and efficient parking space utilization.', technologies: [], features: ['Smart parking management', 'Parking space utilization', 'Technology-based parking solutions'] },
 { id: 'vehicle', name: 'IoT-Based Smart Vehicle', subtitle: 'Second Year · Semester 4', category: 'Academic & IoT', image: vehicle.url, description: 'An academic exploration of connected vehicles and Internet of Things applications.', technologies: ['IoT'], features: ['Internet of Things applications', 'Smart vehicle applications', 'Connected vehicle concepts'] },
];
export type Project = (typeof projects)[number];
export const categories = ['All Projects', 'AI & ML', 'Generative AI', 'Web Development', 'Academic & IoT'];
export function filterProjects(category: string) { return category === 'All Projects' ? projects : projects.filter(project => project.category === category); }
export const contactSchema = z.object({ name: z.string().trim().min(2).max(100), email: z.email().max(254), subject: z.string().trim().min(2).max(200), message: z.string().trim().min(10).max(5000) });
export const skillGroups = [
 { title: 'Programming Languages', skills: ['Python', 'Java', 'C (Basics)', 'SQL'] },
 { title: 'AI & Machine Learning', skills: ['Machine Learning', 'Pandas', 'NumPy', 'Scikit-learn', 'Data Preprocessing', 'Classification Algorithms', 'Generative AI', 'RAG', 'AI Agents', 'MCP'] },
 { title: 'Data Science & Analytics', skills: ['Data Analysis', 'SQL Queries', 'Power BI', 'Data Visualization', 'Python Data Libraries'] },
 { title: 'Web Development', skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js'] },
 { title: 'Software Development & DevOps', skills: ['Git', 'GitHub', 'Docker', 'Jenkins', 'VS Code', 'IntelliJ IDEA', 'PyCharm', 'Google Colab'] },
 { title: 'Databases', skills: ['MySQL', 'MongoDB'] },
];

/** Set to the uploaded resume file URL once Geeta provides it; until then the button asks via the contact form. */
export const resumeUrl: string | null = null;
