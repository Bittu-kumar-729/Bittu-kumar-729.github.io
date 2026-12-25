export const github = 'https://github.com/Bittu-kumar-729'

export const projects = [
  {
    id: 'daylist', title: 'Daylist', subtitle: 'Personal task manager',
    description: 'Organize everyday tasks with deadlines, priorities, notes, search and filters. Tasks stay in the browser using localStorage.',
    category: 'Web apps', technologies: ['React', 'JavaScript', 'CSS', 'localStorage'],
    url: github + '/React-Projects/tree/main/task-manager'
  },
  {
    id: 'skylens', title: 'Skylens', subtitle: 'Weather dashboard',
    description: 'Search for a city and explore current conditions and a five-day forecast using live Open-Meteo data.',
    category: 'Web apps', technologies: ['React', 'REST API', 'CSS'],
    url: github + '/React-Projects/tree/main/weather-app'
  },
  {
    id: 'dsa', title: 'Data Structures & Algorithms', subtitle: 'Problem-solving repository',
    description: 'Topic-wise Java and C implementations and coding exercises, covering arrays, sorting, searching, linked lists, hashing and recursion.',
    category: 'Foundations', technologies: ['Java', 'C', 'DSA'],
    url: github + '/DSA'
  },
  {
    id: 'webdev', title: 'Web Development', subtitle: 'Frontend learning repository',
    description: 'HTML, CSS and JavaScript exercises, responsive layouts and small browser-based projects from my web development journey.',
    category: 'Foundations', technologies: ['HTML', 'CSS', 'JavaScript'],
    url: github + '/WEB-DEV'
  }
]

export const filters = ['All', 'Web apps', 'Foundations']
export const filterProjects = (filter) => filter === 'All' ? projects : projects.filter(project => project.category === filter)

export const skills = [
  { title: 'Programming', items: ['Java', 'Python', 'C', 'JavaScript'] },
  { title: 'Frontend development', items: ['HTML5', 'CSS3', 'React.js', 'Responsive design'] },
  { title: 'Computer science', items: ['DSA', 'OOP', 'DBMS', 'SQL'] },
  { title: 'AI & ML fundamentals', items: ['Machine learning', 'Pattern recognition'] },
  { title: 'Developer tools', items: ['Git', 'GitHub', 'VS Code', 'Vite'] }
]
