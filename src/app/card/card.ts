import { Component } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {courses=[
  {
  id:1,
  title:'BCA',
  description:'Covers computer systems, algorithms, programming languages, data structures, and software development.',
  image:'https://ssimt.edu.in/wp-content/uploads/2022/04/53882-distance-education.gif'
},{
  id:2,
  title:'BSc Computer Science',
  description:'Covers computer systems, algorithms, programming languages, data structures, and software development.',
  image:'https://sithcomputers.com/wp-content/uploads/2021/02/Excel-1.gif',
},
{
  id:3,
  title:'BBA',
  description:'Bachelor of Business Administration teaches management, marketing, finance, and entrepreneurship skills.',
  image:'https://thecareerism.com/wp-content/uploads/2023/09/Management-people.webp'
},{
  id:4,
  title:'BCom',
  description:'Bachelor of Commerce focuses on accounting, taxation, finance, business law, and economics.',
  image:'https://imarticus.org/blog/wp-content/uploads/2020/01/careerinnab.gif'
},{
  id:5,
  title:'BA English',
  description:'Studies literature, language, communication skills, and critical thinking in English.',
  image:'https://media.tenor.com/7jXoQ7hdTS0AAAAM/learning-english-online-learning.gif'
},{
  id:6,
  title:'BSc Mathematics',
  description:'Focuses on algebra, calculus, statistics, and mathematical modeling.',
  image:'https://i.pinimg.com/originals/74/b7/6d/74b76d860230abbf8d2916e9c3600c43.gif'
},{
  id:7,
  title:'BSc Physics',
  description:'Explores mechanics, thermodynamics, electronics, and modern physics concepts.',
  image:'https://sta.uwi.edu/fst/physics/sites/default/files/physics/images/BScGeneral.gif'
},{
  id:8,
  title:'BSc Chemistry',
  description:'Studies organic, inorganic, and physical chemistry with laboratory practices.',
  image:'https://i.pinimg.com/originals/23/f3/b1/23f3b168ec35c83dd52632ddcbd6e694.gif'
},{
  id:9,
  title:'BSc Biotechnology',
  description:'Combines biology and technology to study genetics, microbiology, and molecular biology.',
  image:'https://i.pinimg.com/originals/9a/e0/aa/9ae0aa2ff25aa43147538ac2a9f3137f.gif'
}
]}