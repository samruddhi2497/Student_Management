import { UserOutlined } from '@ant-design/icons';
import { Avatar, Button, Card, Col, List, Progress, Row, Statistic, Tag } from 'antd';
import React from 'react'
import { STATUS_COLORS } from '../utils/Constant';
import { coursesData, productsData, studentsData } from '../data/MopData';

export default function DashboardScreen() {

    const activeStudents = studentsData.filter(s => s.status === 'active').length;
  const averageProgress = Math.round(
    studentsData.reduce((acc, s) => acc + s.progress, 0) / studentsData.length
  );
    const courselevel= coursesData.filter(c => c.level==='Beginner').length
    console.log(courselevel,"hii this is a course")
    const statusCourse= coursesData.filter(co => co.status==='draft').length
    console.log(statusCourse,"hiii samuu")

    // find a product which have category electronics 
    const  productscategory= productsData.filter(pr => pr.category ==='Electronics').length
    console.log(productscategory,"Electronics")

     // get only available product (stock>0)

    const availableproducts=productsData.filter(p=>p.stock>0);
    console.log(availableproducts,"available Products:");


    // filter find a product with price>10000
     const findPriceGreaterThan1000 = productsData.filter((product)=>{
      return product.price >10000;
     });
     console.log(findPriceGreaterThan1000,"findPriceGreaterThan100000");
   
    // map get only name of products  

    const productname=productsData.map((p)=>{
      return p.name
    });
    console.log(productname,"productname");

    // find a producthave product name as book === or== 
    const findnameBook= productsData.filter((product)=>{
      return product.name==='Book';
    });
    console.log(findnameBook,"findnameBook")

    // find a product with stock which is between 10 to 40 
    const productsInStockRange = productsData.filter(product => {
      return product.stock >= 10 && product.stock <= 40;
    });
    console.log(productsInStockRange,);

    // find a product which has id as a three 
       const findeidthree = productsData.filter((id=>{
        return id.id===3;
       }))
       console.log(findeidthree,"findeidthree")

      //  find a even no from array 
      const number=[1,2,3,4,5,6,7,8,9,10]
      const findnum= number.filter((num=>{
        return num%2===0;
      }
      ))
      console.log(findnum,"findnum")

      const oddnum= number.filter((no)=>{
        return no%2!==0;
      })
      console.log(oddnum,"oddnum")
       
      //  multiplication using map 
      const mulnum= number.map((mul)=>{
        console.log(mul,"mulnum")

        return mul*2;
      }) 
      console.log(mulnum,"mulnum")

      const nameArray=["samu","akshu","dipa","vaisa","nayana"]

      // convert each name into toUpperCase 
      const uppercase=nameArray.map((up)=>{
        return up.toUpperCase()
      })
        console.log(uppercase,"upper")
       
        // convert name into lowercase 
        const lower=nameArray.map((low)=>{
          return low.toLowerCase()
        })
        console.log(lower,"lower")

        // to make name of array inside name make first letter as capital 
        const cap=nameArray.map((c)=>{
          return c.charAt(0).toUpperCase()+c.slice(1).toLowerCase();
          // to lowercase ntr ghayyach karan slice kelyavar ahe tashya case madhe letter det mhnun toLowerCase 
        })
        console.log(cap,"capital")
      

        // Given an array of numbers [1, 2, 3, 4, 5], use .map() to square each number.
          const arrayNo1=[1,2,3,4,5]  
          const squareNumbber=arrayNo1.map((s)=>{
            return s*s
          })
           console.log(squareNumbber,"square each number")

          //  Given [5, 10, 15, 20], use .map() to subtract 2 from every number. 
          const arrayNo2=[5,10,15,20]
          const subtractNo=arrayNo2.map((s)=>{
            return s-2
          })
          console.log(subtractNo,"subtract 2 from every number. ")

//       - Given [10, 20, 30], use .map() to convert each number into a string (like '10', '20', '30').
         const arrayNo3=[10,20,30]
         const stringNo=arrayNo3.map((t)=>{
          return t.toString()
         })
         console.log(stringNo,"convert each number into a string")

// - Given [100, 200, 300], use .map() to divide each number y 10.
const arrayNo4=[100,200,300]
const divideNo=arrayNo4.map((d)=>{
  return d/10
})
console.log(divideNo,"divide each number y 10.")

// - Given [2, 4, 6, 8], use .map() to return half of each number.
   const arrayNo5=[2,4,6,8]
   const halfNo=arrayNo5.map((h)=>{
    return h/2
   })
   console.log(halfNo,"return half of each number")
// String Array 

// - Given ['apple', 'banana', 'cherry'], use .map() to convert all words to uppercase.
const fruitArray=['apple', 'banana', 'cherry']
const upperCase=fruitArray.map((up)=>{
        return up.toUpperCase()
      })
        console.log(upperCase,"convert all words to uppercase")

// - Given ['rohan', 'neha', 'nisha'], use .map() to capitalize the first letter only (e.g., 'Rohan').
const nameUppercase=['rohan', 'neha', 'nisha']
 const upperstring=nameUppercase.map((u)=>{
          return u.charAt(0).toUpperCase()+u.slice(1).toLowerCase();
          // to lowercase ntr ghayyach karan slice kelyavar ahe tashya case madhe letter det mhnun toLowerCase 
        })
        console.log(upperstring,"capitalize the first letter only ")
// - Given ['cat', 'dog', 'fish'], use .map() to add the word “animal” after each element (e.g., 'cat animal').
 const animal=['cat', 'dog', 'fish']
 const addAnimal=animal.map((a)=>{
  return a+'animal'
 })
 console.log(addAnimal,"add the word “animal” after each element")
// - Given ['red', 'green', 'blue'], use .map() to prefix each string with Color:
const colorList=['red', 'green', 'blue'];
const colorcodes={
  red:'#FF0000',
  green : '#00FF00',
  blue : '#0000FF'
};
const resultOfColor=colorList.map(c => `${c}: ${colorcodes[c]}`);
console.log("color with color code",resultOfColor);
// console.log(a,"prefix each string with Color")

// #56473 this way color code 
// - Given ['sneha@gmail.com', 'pallavi@yahoo.com'], use .map() to extract the domain name (like 'gmail.com', 'yahoo.com').
const email=['sneha@gmail.com', 'pallavi@yahoo.com']
const resultOfDomain =email.map(e => e.split('@')[1]);

console.log("show Domain name from email :",resultOfDomain);
// Object Array 

// - Given
// [{name:'Rohan', age:20}, {name:'Pallavi', age:22}]
// use .map() to return only the names.
const stuList=[{name:'Rohan', age:20}, {name:'Pallavi', age:22}]
const returnName=stuList.map((n)=>{
  return n.name
})
console.log(returnName,"to return only the names")

// - Given
// [{price:100}, {price:200}, {price:300}]
// use .map() to add ₹10 to each price.
const priceList=[{price:100}, {price:200}, {price:300}]
const addTen=priceList.map((p)=>{
  return p.price+10
})
console.log(addTen,"add ₹10 to each price")

// - Given
// [{city:'Delhi'}, {city:'Pune'}, {city:'Mumbai'}]
// use .map() to append “City” to each city name.
const cityList=[{city:'Delhi'}, {city:'Pune'}, {city:'Mumbai'}]
const addCitySuffix = cityList.map(item => `${item.city} City`);
console.log("Add city as text to every city:",addCitySuffix)
// const appendCity=cityList.map((c)=>{
//   return c.city+"city"
// })
// console.log(appendCity,"append “City” to each city name")

// - Given
// [{id:1, score:50}, {id:2, score:75}]
// use .map() to increase each score by 10 points.
const idscoreList=[{id:1, score:50}, {id:2, score:75}]
const addPoint=idscoreList.map((p)=>{
  return p.score+10
})
console.log(addPoint," increase each score by 10 points")

// - Given
// [{first:'Pallavi', last:'Shintre'}, {first:'Rohan', last:'Shintre'}]
// use .map() to combine first and last name into a single full name (e.g., 'Pallavi Shintre').
const infoName=[{first:'Pallavi', last:'Shintre'}, {first:'Rohan', last:'Shintre'}]
const fullName=infoName.map((c)=>{
  return c.first+c.last
})
console.log(fullName,"combine first and last name into a single full name")
          
       const frddata =[{
    id: 1,
    title: 'React Development',
    description: 'Learn modern React with hooks, context, and best practices',
    students: 15,
    duration: '8 weeks',
    level: 'Intermediate',
    instructor: 'John Teacher',
    price: '₹2999',
    status: 'active'

       }]
       const newdata=frddata.map((f)=>{
        return f.price
       })
       console.log(newdata,"new")

       const ne=frddata.map((n)=>{
        return Object.keys(n)
       })
       console.log(ne,"new")

    // Foreach 
    // forEach() it is used to run function once for every element in an aarry 
    // it dose not return any thing it just perform opertion like update and print 
     const arrayNo=[1,2,3,4,5,6];
     const arrnew  = []
     arrayNo.forEach((a)=>{                                                                                                                               
      arrnew.push(a*2);
     })
    // arrayNo.forEach(n=> n*2);
     console.log(arrnew,"multiply into 2")

//      Home Work :
// Questions:

// - Print each student’s name from this array using forEach()
//   const students = ["Rohan", "Pallavi", "Suchit", "Samir"];
const stuArray=["Rohan", "Pallavi", "Suchit", "Samir"]
stuArray.forEach((s)=>{
})
console.log(stuArray,"print each student name from arry")

// - Using forEach(), print "Roll No X: StudentName" for each student from
//   const students = [{id: 1, name: "Rohan"}, {id: 2, name: "Pallavi"}];
const stuObj=[{id: 1, name: "Rohan"}, {id: 2, name: "Pallavi"}]
stuObj.forEach((o)=>{
  stuObj.push(o.id+o.name);
})
console.log(stuObj,"print Roll No X: StudentName for each student from stuObj")
// - Add all numbers from this array using forEach()
//   const marks = [10, 20, 30, 40];
const markArray=[10, 20, 30, 40]
markArray.forEach((m)=>{

})
console.log(markArray,"Add all numbers from this array using forEach")

// - Print only uppercase names using forEach()
//   const names = ["rohan", "pallavi", "suchit"];
const namesArray=["rohan", "pallavi", "suchit"]
namesArray.forEach((n)=>{
  n.toUpperCase()
  console.log(namesArray,"print only uppercase names using foreach")
})

// - Create an array of objects and use forEach() to print —
// “<name> scored <marks> marks.”
const students = [
  { name: "nayna", marks: 85 },
  { name: "dipa", marks: 92 },
  { name: "akshu", marks: 78 },
  { name: "vaisa", marks: 95 }
];

students.forEach(student => {
  console.log(`${student.name} scored ${student.marks} marks.`);
});

// map() 

// - Convert each student name to uppercase using map()
//   const students = ["rohan", "pallavi", "suchit"];
const Student1=["rohan", "pallavi", "suchit"]
const stu2=Student1.map((s)=>{
  return s.toUpperCase()
})
console.log(stu2,"Convert each student name to uppercase using map")

// - Add 5 bonus marks to each student’s score
//   const marks = [75, 80, 92, 60];
const marks1=[75, 80, 92, 60]
const bounusmarks=marks1.map((b)=>{
  return b+5
})
console.log(bounusmarks,"add 5 bonus marks to each student's score")

// - Extract student names from array of objects
//   const data = [
//     { name: "Rohan", age: 20 },
//     { name: "Pallavi", age: 21 }
//   ];
const data1=[
   { name: "Rohan", age: 20 },
   { name: "Pallavi", age: 21 }
   ];
   const names1=data1.map((n)=>{
    return n.name
   })
   console.log(names1,"Extract student names from array of objects")
// - Convert numbers into strings with “marks: ” prefix
//   const scores = [10, 20, 30];
const scores1=[10, 20, 30]
const markstr=scores1.map((m)=>{
  return  (`"marks" ${m.toString()}`);

})
console.log(markstr,"Convert numbers into strings with “marks: ” prefix")
// - Return array of students’ roll numbers multiplied by 10
//   const rollNos = [1, 2, 3, 4];
const rollNos= [1, 2, 3, 4]
const mulNos=rollNos.map((r)=>{
  return r*10
})
console.log(mulNos,"Return array of students’ roll numbers multiplied by 10")

// filter() 

// - Find students who scored above 80
//   const marks = [70, 85, 90, 60, 95];
const marks2=[70, 85, 90, 60, 95]
const findMarks=marks2.filter((m)=>{
  return m>80
})
console.log(findMarks,"Find students who scored above 80")


// - Filter out students whose status is "inactive"
//   const students = [
//    { name: "Rohan", status: "active" },
//    { name: "Pallavi", status: "inactive" }
//   ];

const students3 = [
    { name: "Rohan", status: "active" },
    { name: "Pallavi", status: "inactive" }
   ];
   const stutasstu=students3.filter((s)=>{
    return s.status==='inactive'
   })
   console.log(stutasstu,"Filter out students whose status is inactive")

// - Get all even roll numbers
//   const rollNos = [1, 2, 3, 4, 5];
  const rollNos2 = [1, 2, 3, 4, 5]
  const evenRollno=rollNos2.filter((e)=>{
    return e%2===0
  })
  console.log(evenRollno,"Get all even roll numbers")
// - Filter names starting with “S”
//   const names = ["Samir", "Rohan", "Suchit", "Pallavi"];
const nameData=["Samir", "Rohan", "Suchit", "Pallavi"]
const name2=nameData.filter((n)=>{
  return n=nameData[0]==='s'
})
console.log(name2,"Filter names starting with “S”")
// - Filter all students older than 18 years
// const data = [
//   { name: "Rohan", age: 17 },
//   { name: "Pallavi", age: 19 }
// ];
const dataObj2= [
 { name: "Rohan", age: 17 },
 { name: "Pallavi", age: 19 }
];
const stuInfo=dataObj2.filter((s)=>{
  return s.age>18
})
console.log(stuInfo,"Filter all students older than 18 years")

  return (
    <div className="page-container">
      <div className="dashboard-header">
        <h1 style={{ margin: 0, color: '#1890ff' }}>Dashboard Overview</h1>
        <div style={{ fontSize: '14px', color: '#666' }}>
          Welcome back! Here's what's happening with your students.
        </div>
      </div>
      
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={12} md={6}>
          <Card className="stats-card dashboard-card">
            <Statistic
              title="Total Students"
              value={studentsData.length}
              valueStyle={{ color: '#3f8600' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card className="stats-card dashboard-card">
            <Statistic
              title="Active Students"
              value={activeStudents}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card className="stats-card dashboard-card">
            <Statistic
              title="Average Progress"
              value={averageProgress}
              suffix="%"
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card className="stats-card dashboard-card">
            <Statistic
              title="Total Courses"
              value={4}
              valueStyle={{ color: '#eb2f96' }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} lg={12}>
          <Card 
            title="Recent Students" 
            extra={<Button type="link">View All</Button>}
            className="dashboard-card"
          >
            <List
              itemLayout="horizontal"
              dataSource={studentsData.slice(0, 4)}
              renderItem={student => (
                <List.Item>
                  <List.Item.Meta
                    avatar={<Avatar icon={<UserOutlined />} />}
                    title={student.name}
                    description={`${student.course} - ${student.progress}% complete`}
                  />
                  <Tag color={STATUS_COLORS[student.status]}>
                    {student.status.toUpperCase()}
                  </Tag>
                </List.Item>
              )}
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="Progress Overview" className="dashboard-card">
            {studentsData.slice(0, 5).map(student => (
              <div key={student.id} style={{ marginBottom: '16px' }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  marginBottom: '8px' 
                }}>
                  <span style={{ fontWeight: '500' }}>{student.name}</span>
                  <span style={{ color: '#666' }}>{student.progress}%</span>
                </div>
                <Progress 
                  percent={student.progress} 
                  showInfo={false}
                  strokeColor={{
                    '0%': '#108ee9',
                    '100%': '#87d068',
                  }}

                />
              </div>
            ))}
          </Card>
        </Col>
      </Row>
    </div>
  );

}
