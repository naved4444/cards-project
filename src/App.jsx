import React from 'react'
import Card from './components/Card'
const App = () => {
  const jobs = [
  {
    logo: 'https://i.pinimg.com/736x/29/f6/41/29f641b507ccb60bb7a62a830b988736.jpg',
    company: 'Amazon',
    posted: '5 days ago',
    role: 'Senior UI/UX Designer',
    keyword1: 'Part-Time',
    keyword2: 'Senior-Level',
    pay: '$120/hr',
    location: 'Mumbai, India',
  },
  {
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRwCkTUKcCSPuYMLL9Ociq6GbZ32bcSqV7wQ&s',
    company: 'Google',
    posted: '30 days ago',
    role: 'Graphic Designer',
    keyword1: 'Part-Time',
    keyword2: 'Flexible Schedule',
    pay: '$150-220k',
    location: 'Kochi, India',
  },
  {
    logo: 'https://cdn.freebiesupply.com/logos/large/2x/dribbble-5-logo-svg-vector.svg',
    company: 'Dribble',
    posted: '19 days ago',
    role: 'Senior Motion Engineer',
    keyword1: 'Contract',
    keyword2: 'Remote',
    pay: '$85/hr',
    location: 'Chennai, India',
  },
  {
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyIEyfClNU0SVPqlWPYBvqUG3JjBr-Orm3dw&s',
    company: 'Figma',
    posted: '5 days ago',
    role: 'UX Designer',
    keyword1: 'Full-Time',
    keyword2: 'In office',
    pay: '$200-250k',
    location: 'Bangalore, India',
  },
  {
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-IjQGSTn0U1569fI_rH-x5k_Ze10A7eVgOw&s',
    company: 'Airbnb',
    posted: '5 days ago',
    role: 'Junior UI/UX Designer',
    keyword1: 'Contract',
    keyword2: 'Remote',
    pay: '$100/hr',
    location: 'Delhi, India',
  },
  {
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVCJpAHzn91VMfwirwAbAmV-ONO02UjmCj2w&s',
    company: 'Apple',
    posted: '5 days ago',
    role: 'Graphic Designer',
    keyword1: 'Full-Time',
    keyword2: 'Flexible Schedule',
    pay: '$85-120k',
    location: 'Kerela, India',
  },
];


  return(
    <div className="parent">
      {jobs.map(function(elem, index)
      {
        return <Card key={elem.index} logo ={elem.logo} company={elem.company} posted={elem.posted} role={elem.role} keyword1={elem.keyword1} keyword2={elem.keyword2} pay={elem.pay} location={elem.location} />
      })}
  {/* {jobs.map((job) => (
  <Card
    logo={job.logo}
    company={job.company}
    posted={job.posted}
    role={job.role}
    keyword1={job.keyword1}
    keyword2={job.keyword2}
    pay={job.pay}
    location={job.location}
  />
))} */}

    </div>
  )
}

export default App
