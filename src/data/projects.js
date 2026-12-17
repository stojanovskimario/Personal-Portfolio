import visionCraft from '../assets/visioncraft.svg'
import learning from '../assets/learning.svg'
import pipeline from '../assets/pipeline.svg'
import phones from '../assets/phones.svg'
import forum from '../assets/forum.svg'
import portfolio from '../assets/portfolio.svg'

export const projects = [
  {
    title: 'VisionCraft Studio',
    image: visionCraft,
    description: 'Preview effects like vintage film, noir, and VHS on individual cards. Select a card to apply the effect to your photo or video.',
    technologies: ['React', 'Python', 'Vite'],
    githubLink: 'https://github.com/stojanovskimario/VisionCraft-Studio',
  },
  {
    title: 'Online Learning Platform',
    image: learning,
    description: 'My team built Learnix so students can explore courses, take quizzes, and track their progress across lessons.',
    technologies: ['React', 'Spring Boot', 'PostgreSQL'],
    demoLink: 'https://www.youtube.com/watch?v=NYSwEs40i28',
    githubLink: 'https://github.com/stojanovskimario/Online-Learning-Platform',
  },
  {
    title: 'KIII — Application Deployment',
    image: pipeline,
    description: 'I containerized the frontend and backend, configured Kubernetes, and used GitHub Actions to build and publish both images to Docker Hub on every push to main.',
    technologies: ['Docker', 'Docker Compose', 'GitHub Actions', 'Kubernetes'],
    githubLink: 'https://github.com/stojanovskimario/KIII-project',
  },
  {
    title: 'Phone Aggregator',
    image: phones,
    description: 'A searchable catalog that brings phone offers together so shoppers can compare prices and specifications.',
    technologies: ['React', 'Spring Boot', 'PostgreSQL'],
    githubLink: 'https://github.com/stojanovskimario/phone-aggregator-project',
  },
  {
    title: 'Forum Community Platform',
    image: forum,
    description: 'A community forum where members can sign in, start discussions, and reply in comment threads.',
    technologies: ['React', 'Firebase Authentication', 'Firestore'],
    githubLink: 'https://github.com/stojanovskimario/Forum-Community-Platform',
  },
  {
    title: 'Personal Portfolio',
    image: portfolio,
    description: 'My personal site brings together my projects, experience, and contact details in a responsive layout with light and dark themes.',
    technologies: ['React', 'Vite', 'React Router'],
    githubLink: 'https://github.com/stojanovskimario/Personal-Portfolio',
  },
]
