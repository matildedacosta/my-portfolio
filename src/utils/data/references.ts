export interface Reference {
  name: string;
  role: string;
  company: string;
  text: string;
  link: string;
  // Square photo in public/testimonials/; without one, initials are shown.
  photo?: string;
}

export const references: Reference[] = [
  {
    name: 'Lana Shlafer',
    role: 'Co-Founder & CMO',
    company: 'Cashflowy',
    text: "Matilde has been absolutely fantastic to work with. She's incredibly responsive, professional and thoughtful. What I value most is how she thinks. She looks at the scope of the task and the bigger project, and she asks the key questions that save you from problems later. When she audited our site, she caught things we'd missed and came back with clear options, not just a list of issues. I have nothing but glowing things to say about her.",
    link: 'https://www.linkedin.com/in/lanashlafer/',
  },
  {
    name: 'Paula G.',
    role: 'Marketing Director',
    company: 'Cashflowy',
    text: 'Matilde is hands down one of the best professionals I’ve ever worked with. She’s incredibly efficient, organized, and an excellent communicator. She understands the vision, asks the right questions, welcomes feedback, and consistently delivers great work. Working with someone so talented, reliable, and easy to collaborate with is genuinely a pleasure. I can’t recommend her enough!',
    link: 'https://www.linkedin.com/in/paulagutierrezs/',
  },
  {
    name: 'Anthony Oliveira',
    role: 'Engineering Lead',
    company: 'tb.lx by Daimler Truck',
    text: '(...) She always demonstrated a strong ability to organize, problem-solve, and consistently sought to understand the reasoning behind everything she did, showing great curiosity and a genuine drive to grow. (...) I was her mentor for 2 years. During that period, the topics we worked on were more complex, and it was possible to see her potential in understanding software architecture. Matilde is a professional who will always have a sharp critical thinking mindset, with the goal of delivering the best possible solution to the user.',
    link: 'https://www.linkedin.com/in/anthony-m-oliveira/',
    photo: '/testimonials/anthony-oliveira.jpg',
  },
  {
    name: 'Bernardo de Melo',
    role: 'Software Engineer',
    company: 'Riskified',
    text: 'I had the pleasure of managing Matilde during her time as a Software Developer on our team, and I can confidently say she is one of the most professional and detail-oriented engineers I’ve worked with. (...) Her ability to balance clean design, technical depth, and practical implementation made her stand out. (...) Beyond her technical strengths, Matilde is proactive, reliable, and an excellent collaborator.',
    link: 'https://www.linkedin.com/in/bernardo-de-melo/',
  },
  {
    name: 'Joana Viegas Louro',
    role: 'UX/UI Designer',
    company: 'Procimo',
    text: '(...) She really stands out for her impeccable organization, pro-activity, and the quality of her work and documentation. She learns very quickly and is extremely dedicated and responsible. As a UX/UI Designer, I particularly appreciated her excellent execution skills and the precision with which she transforms requirements into well-structured code. (...)',
    link: 'https://www.linkedin.com/in/joanalouro/',
    photo: '/testimonials/joana-viegas-louro.jpg',
  },
  {
    name: 'Nuno Pinto',
    role: 'Tech lead',
    company: 'Sky Portugal',
    text: '(...) What struck me as special was that, beyond her technical capabilities, she already possessed key soft skills early in her career that are hard to find and even harder to teach: keen attention to detail, critical thinking, and excellent communication skills. (...)',
    link: 'https://www.linkedin.com/in/nunobpinto',
    photo: '/testimonials/nuno-pinto.jpg',
  },
  {
    name: 'Inês Tavares',
    role: 'QA Engineer',
    company: 'tb.lx by Daimler Truck',
    text: "(...) She's a determined professional who brings passion to everything she does and her critical thinking drives her to question assumptions and explore alternative solutions whenever she believes something can be improved. As a QA engineer, collaborating with Matilde was always a positive experience. She is committed to delivering her work in the best possible shape and consistently shows genuine interest in feedback, even when it means redoing parts of her work. (...)",
    link: 'https://www.linkedin.com/in/inesgtavares/',
    photo: '/testimonials/ines-tavares.jpg',
  },
  {
    name: 'Joana Gomes',
    role: 'Senior Product Manager',
    company: 'Rauva',
    text: 'Matilde is a very methodical and thorough FE developer, she challenges the way things work in order to maximize customer impact or internal processes.',
    link: 'https://www.linkedin.com/in/joana-canada-gomes/',
  },
  {
    name: 'Marcelo Milhomem',
    role: 'Software Developer',
    company: 'Critical Techworks',
    text: 'It was great to know that Matilde works closely. She’s very attentive, creative and dedicated. She is the person in the room who is not afraid of asking questions. She is highly organized and always delivers on what she is responsible for. She contributes thoughtfully in meetings and brings a critical perspective that adds real value to the team. ',
    link: 'https://www.linkedin.com/in/marcelo-milhomem-79696422b/',
    photo: '/testimonials/marcelo-milhomem.jpg',
  },
];
