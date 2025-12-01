

 
// import React, {useState, useEffect} from "react";
// // import "./style.css";
//   let productList = [
//     {
//       sku: "TP-12345",
//       price: 1000,
//       stock: 20,
//     },
//   ];
// export default function App() {
 
//   const [productDetails, setProductDetails] = useState([]);
//   const [isEnalbled, setInabled] = useState(false)
 
//   // console.log("setProductD etails", setProductDetails);
 
//   // useEffect(()=>{
//   //  handleAddProduct()
//   // }, [])



//   const handleAddProduct = () => {
//     const newProduct = {
//       sku: 'SK-34444',
//       price: 67676,
//       stock: 89
//     }


//   // setProductDetails([...productDetails, newProduct]);
 
//     setProductDetails((prev) => {
//       const oldData = [...prev]
//       oldData.push(newProduct);
//       return oldData;
     
//     });

 
//   };
 
 
 
//   return (
//     <div style={{padding: '40px'}}>
//       <h1>Product Details</h1>
//       <button onClick={() => handleAddProduct()}>Add Product</button>
 
//       <div style={{
//                   background: "grey",
//                   color: "white",
//                   padding: "20px",
//                   margin: "40px",
//                 }}>
//         {productDetails?.length &&
//           productDetails?.map((products, i) => {
//             return (
//               <div
               
//                 //index={i}
//               >
//                 <div>SKU: {products?.sku}</div>
//                 <div>Price: {products?.price}</div>
//                 <div>Stock: {products?.stock}</div>
//               </div>
//             );
//           })}
//       </div>
//     </div>
//   );
// }

// import React, { useState, useEffect } from "react";
// import axios from "axios";
 
// const url = "https://dummyjson.com/products";
 
// export default function App() {
// const [productDetails, setProductDetails] = useState([]);
 
// useEffect(() => {
// fetchProducts();
// },[]);
 
// const fetchProducts = async () => {
// try {
// const result = await axios.get(url);
// const {products =[]} = result.data || {};
// setProductDetails(products);
// } catch (error) {
// console.log("Error fetching data:", error);
// }
// };
 
// const handleAddProduct = () => {
// const newProduct1 = {
// sku: "SK-342111",
// price: 69,
// stock: 8,
// };


// setProductDetails((prev) =>{
// const newData=[...prev];
// newData.push(newProduct1);
// return newData
// }
// )
// };
 
// return (
// <div style={{ padding: "40px" }}>
// <h1>Product Details</h1>
// <button onClick={handleAddProduct}>Add Product</button>
 
// <div>
// {productDetails.length>0 &&
// productDetails.map((product,i) => (
// <div
// key={i}
// style={{
// background: "grey",
// color: "white",
// padding: "20px",
// margin: "40px",
// }}>
// <div>SKU: {product.sku}</div>
// <div>Price: {product.price}</div>
// <div>Stock: {product.stock}</div>
// </div>
// ))}
// </div>
// </div>
// );
// }

// return (
// <div style={{padding:'40px'}}>
//   <button onClick={handleAddButton}>add products</button>
//   <div>
//     {productDetails.lenght>0 && productDetails.map((products,i)=>(
//       <div style={{
//         background: "grey",
//         color: "white",
//         padding: "20px",
//         margin: "40px",
// }}>
//   <div>SKU: {product.sku}</div>
// <div>Price: {product.price}</div>
// <div>Stock: {product.stock}</div>
// </div>
//     )
//     )}
//   </div>
// </div>
// )

// import React ,{useState,useEffect} from "react";
// import axios from "axios";

// const url="https://dummyjson.com/products";

// export default function App(){
//   const [productDetails,setProductDetails]=useState([])
  
//   useEffect(()=>{
//     fetchProducts()
//     console.log(productDetails)

//   },[])

//   const fetchProducts=async()=>{
//     try{
//       const result=await axios.get(url)
//       const{products=[]}=result.data||{}
//       setProductDetails(products)

//     }
//     catch(error){
//       console.log("error",error)
//     }
//   };
//   const handleAddProduct=()=>{
//     const newData={
//       sku:"3455",
//       price:234,
//       stock:4
//     }

//   setProductDetails((prev)=>{
//     const upDate=[...prev]
//     upDate.push(newData);
//     return upDate
//   })
//   }

//   return (
//     <div style={{padding:"40px"}}>
      
//     <h1>product Details</h1>
//     <button onClick={handleAddProduct}>Add products</button>
//     <div>
//       {productDetails.length>0 && productDetails.map((product,i)=>(
//         <div 
//         key={i}
//         style={{
//           background: "blue",
//           color: "white",
//           padding: "20px",
//           margin: "40px",
//         }}>
//           <div>SKU:{product.sku}</div>
//            <div>PRICE:{product.price}</div>
//             <div>STOCK:{product.price}</div>

//         </div>

//       ))}
//     </div>

//     </div>

//   );



// }

// import React,{useState,useEffect} from "react";
// const initialUserDetails={userName:"",userAge:""}
// export default function App(){
//   const[userList,setUserList]=useState([]);
//   const[userDetails,setUserDetails]=useState(initialUserDetails)

//   const handleUserData=()=>{
//     const newData={
//       id:userList?.length+1,
//       userName:userDetails.userName,
//       userAge:userDetails.userAge
//     };
//     setUserList((prev)=>{
//       const update=[...prev]
//       update.push(newData)
//       return update
//     })
//     setUserDetails(initialUserDetails)


//   };


//   const handleChange=(e)=>{
//     const{name,value}=e.target||{};
//     console.log(name,value)
//     //console.log({...e.target})
//     if(name==="userName"){
//       setUserDetails((prev)=>({
//         ...prev,
//         userName:value,
//       }))
//     }
//       else{
//         setUserDetails((prev)=>({
//           ...prev,
//           userAge:value
//         }))
//       }
//     }
//     const handleDelete=(rowdata)=>{
//       console.log(rowdata,"rowdata");

//       setUserList((prev)=>{
//         const oldData=[...prev]
//         const index=oldData.findIndex((x)=>Number(x?.id)===Number(rowdata?.id))
//         oldData.splice(index,1)
      
//         return oldData
       
//       })
//       console.log(index,"index")
    
      
//     };



//   return(
//   <div>
//     <h1>user details</h1>
//     <div style={{display:"flex", gap:"6px"}}>
//       <input 
     
//       name="userName"
//       value={userDetails?.userName}
//       onChange={handleChange}
//       placeholder='userName'/>
//       <input 
//       //name="userAge"
//       type="Number"
//       value={userDetails?.userAge}
//       onChange={handleChange}
//       placeholder="userAge"/>
//       <button
//       onClick={handleUserData}
//     disabled={!userDetails?.userName || !userDetails?.userAge} >add users</button>
//      </div>
//       <div>
//         {userList?.length>0 && userList.map((user,i)=>(
//         <div key={i}
//         style={{
//           background:"grey",
//           text:"black",
//           padding:"20px",
//           margin:"40px"
//         }}>
//           <h3>id:{user.id}</h3>
//           <h3>firstName:{user.userName}</h3>
//           <h3>lastName:{user.userAge}</h3>
//           <button onClick={()=>handleDelete(user)}>Delete</button>

//         </div>
//         ))}
     


//     </div>
//   </div>


//   )
// };

// import React,{useState,useEffect} from "react";
// const initialUserDetails={userName:"",userAge:""}
// export default function App(){
//   const[userDetails,setUserDetails]=useState(initialUserDetails)
//   const[userList,setUserList]=useState([])
//   //const[isUpdate, setIsUpdate] = useState(false);


// const handleAddButton=()=>{
//   const data={
//     id:userList?.length,
//     name:userDetails?.userName,
//     age:userDetails?.userAge
//   }
//   setUserList((prev)=>{
//     const newData=[...prev]
//     newData.push(data)
//     return newData;
//   })
//   setUserDetails(initialUserDetails)
// };

// const handleChange=(e)=>{
//   const{name,value}=e.target||{}
//   console.log(name,value);

//   if(name==="userName"){
//     setUserDetails((prev)=>({
//       ...prev,userName:value
//     }))
//   }
//   if(name==="userAge"){
//     setUserDetails((prev)=>({
//       ...prev,userAge:value
//     }))
//   }
// }
// const handleDelete=(rowdata)=>{
//   console.log(rowdata)
//   setUserList((prev)=>{
//     const data=[...prev]
//     const index=data.findIndex((x)=>x?.id===rowdata?.id)
//     data.splice(index,1)
//     return data
//   })
//   console.log(index,"deleting")
// };
// // const handleUpdate=()=>{
// //    setIsUpdate(true);
// //   const data={
// //     id:userList?.length,
// //     name:userDetails?.userName,
// //     age:userDetails?.userAge
// //   }
// // }
// // const handleUpdateStudent=(rowdata)=>{
// //   console.log(rowdata)
// //   setUserList((prev)=>{
// //     const data=[...prev]
// //     const index=data.findIndex((x)=>x?.id===userDetails?.id)
// //       data[index] = {
// //         ...data[index],
// //         name: userDetails.name,
// //         age: userDetails.age
// //       };
// //   })

// // }


//   return(
//     <div>
//       <h1>user details</h1>
//       <div style={{display:"flex",gap:"6px"}}>
//         <input name="userName"onChange={handleChange} value={userDetails?.userName}placeholder="username" style={{padding:"10px"}}/>
//         <input  name="userAge"onChange={handleChange} value={userDetails?.userAge} placeholder="userAge"  style={{padding:"10px"}}/>
//         <button onClick={handleAddButton} disabled={!userDetails?.userName||!userDetails?.userAge}>Add users</button>
       

//         </div>
//         <div>
//           {userList?.length>0 && userList.map((item,i)=>(
//             <div style={{background:"grey",text:"black",padding:"10px",margin:"20px"

//             }}>
//               <h3>id:{item.id}</h3>
//               <h3>name:{item.name}</h3>
//               <h3>age:{item.age}</h3>
//               <button onClick={()=>{handleDelete(item)}} >Delete</button>
//             </div>

//           ))}
//         </div>


//     </div>
//   )
// }



// import React,{useState,useEffect} from "react";
// const initialUserDetails={userName:"",userAge:""}
// export default function App(){
//   const[userDetails,setUserDetails]=useState(initialUserDetails)
//   const[userList,setUserList]=useState([])
//   const[effect,setEffect]=useState(false)
  
  
//   useEffect(()=>{
//   setUserDetails((prev)=>({
//     ...prev,
//     userName:"",userAge:""
//   }))
// },[])
// useEffect(()=>{
//   if(effect){
//   setUserDetails((prev)=>({
//     ...prev,
//     userAge:21
//   }))}
// },[effect])


// const handleAddButton=()=>{
//   const data={
//     id:userList?.length,
//     name:userDetails?.userName,
//     age:userDetails?.userAge
//   }
//   setUserList((prev)=>{
//     const newData=[...prev]
//     newData.push(data)
//     return newData;
//   })
//   //setUserDetails(initialUserDetails)
// };

// const handleChange=(e)=>{
//   const{name,value}=e.target||{}
//   console.log(name,value);

//   if(name==="userName"){
//     setUserDetails((prev)=>({
//       ...prev,userName:value
//     }))
//   }
//   if(name==="userAge"){
//     setUserDetails((prev)=>({
//       ...prev,userAge:value
//     }))
//   }
// }
// const handleDelete=(rowdata)=>{
//   console.log(rowdata)
//   setUserList((prev)=>{
//     const data=[...prev]
//     const index=data.findIndex((x)=>x?.id===rowdata?.id)
//     data.splice(index,1)
//     return data
//   })
//   console.log(index,"deleting")
// };
// const handleClear=()=>{
//   setUserDetails(initialUserDetails)


// }



//   return(
//     <div>
//       <h1>user details</h1>
//       <div style={{display:"flex",gap:"6px"}}>
//         <input name="userName"onChange={handleChange} value={userDetails?.userName}placeholder="username" style={{padding:"10px"}}/>
//         <input  name="userAge"onChange={handleChange} value={userDetails?.userAge} placeholder="userAge"  style={{padding:"10px"}}/>
//         <button onClick={handleAddButton} disabled={!userDetails?.userName||!userDetails?.userAge}>Add users</button>
       

//         </div>
//         <button onClick={handleClear}>clear</button>
//         <button onClick={()=>setEffect((prev)=>!prev)}>Effect</button>
//         <div>
//           {userList?.length>0 && userList.map((item,i)=>(
//             <div style={{background:"grey",text:"black",padding:"10px",margin:"20px"

//             }}>
//               <h3>id:{item.id}</h3>
//               <h3>name:{item.name}</h3>
//               <h3>age:{item.age}</h3>
//               <button onClick={()=>{handleDelete(item)}} >Delete</button>
//             </div>

//           ))}
//         </div>


//     </div>
//   )
// }
// import React,{useState,useEffect} from "react";
// // const initialStudeDetails = [
// //   { id: 1, name: "Tharik", age: 78 },
// //   { id: 2, name: "Karthi", age: 45 },
// //   { id: 3, name: "Bharathi", age: 34 },
// // ];
// export default function App() {
//   const [studentDetails, setStudentDetails] = useState({
//     name: "",
//     age: "",
//     id: ''
//   });
//   const [studentList, setStudentList] = useState([]);
//   const [isUpdate, setIsUpdate] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target || {};
//     if (name === "name") {
//       setStudentDetails((prev) => ({
//         ...prev,
//         name: value,
//       }));
//     }
//     if (name === "age") {
//       setStudentDetails((prev) => ({
//         ...prev,
//         age: value,
//       }));
//     }
//   };
//   const handleAddStudent = () => {
//     console.log({ studentDetails });
//      setStudentList((prev) => {
//       const oldData = [...prev];
//       oldData.push({ ...studentDetails, id: studentList.length + 1 });
//       return oldData;
//     });
//     setStudentDetails({
//       name: "",
//       age: "",
//     });
//   };

//   const handleDelete = (rowData) => {
//     setStudentList((prev) => {
//       const oldData = [...prev];
//       const index = oldData.findIndex(
//         (x) => Number(x?.id) === Number(rowData.id)
//       );
//       oldData.splice(index, 1);
//       return oldData;
//     });
//   };

//   const handleUpdate = (rowData) => {
//     setIsUpdate(true);
//     console.log("handleUpdate", rowData);
//     setStudentDetails({
//       name: rowData?.name,
//       age: rowData?.age,
//       id: rowData?.id
//     });
//   };

 

//   const handleUpdateStudent = () => {
//     console.log("handleUpdateStudent", studentDetails);
//      setStudentList((prev) => {
//        const oldData = [...prev];
//       const index = oldData.findIndex(
//         (x) => Number(x?.id) === Number(studentDetails?.id)
//       );
//       oldData[index] = {
//         ...oldData[index],
//         name: studentDetails.name,
//         age: studentDetails.age
//       };
//        return oldData;
//      });
//   };

//   return (
//     <div style={{ marginLeft: "60px" }}>
//       <div>Student Details</div>
//       <div style={{ display: "flex", gap: "6px" }}>
//         <input
//           name="name"
//           value={studentDetails?.name || ""}
//           onChange={handleChange}
//         />
//         <input
//           name="age"
//           value={studentDetails?.age || ""}
//           onChange={handleChange}
//         />
//         {isUpdate ? (
//           <button onClick={() => handleUpdateStudent()}>Update Student</button>
//         ) : (
//           <button onClick={() => handleAddStudent()}>Add Student</button>
//         )}
//       </div>
//       <div style={{ display: "flex", gap: "8px" }}>
//         <div style={{ marginTop: "20px" }}>
//           {studentList?.length &&
//             studentList?.map((st, i) => {
//               return (
//                 <div
//                   index={i}
//                   style={{
//                     backgroundColor: "grey",
//                     padding: "8px",
//                     marginTop: "8px",
//                   }}
//                 >
//                   <div>Student Name: {st?.name || ""}</div>
//                   <div>Student Age: {st?.age || ""}</div>
//                   <button onClick={() => handleUpdate(st)}>Update</button>
//                   <button onClick={() => handleDelete(st)}>Delete</button>
//                 </div>
//               );
//             })}
//         </div>
//       </div>
//     </div>
//   );
// }


// import react,{useState} from "react";
// export default function App(){
// const [studentDetials,setStudentDetails]=useState({
//   stuName:"",stuMarks:""
// })
// const[studentList,setStudentList]=useState([])
// const[isUpdate,setIsUpdate]=useState(false)

// const handleChange=(e)=>{
//   const{name,value}=e.target||{}
//   console.log(name,value)
//   if(name==="stuName"){
//     setStudentDetails((prev)=>({
//       ...prev,
//       stuName:value
//     }))
//   }
//   if(name==="stuMarks"){
//     setStudentDetails((prev)=>({
//       ...prev,stuMarks:value
//     }))
//   }
  
  

// }
// const handleAddStudent=()=>{
//   const data={
//     id:studentList?.length+1,
//     stuName:studentDetials?.stuName,
//     stuMarks:studentDetials?.stuMarks
// }
//   setStudentList((prev)=>{
//     const newData=[...prev];
//     newData.push(data);
//     return newData;
// })
// setStudentDetails({
//   stuName:"",stuMarks:""
// })
// }
// const handleDelete=(rowdata)=>{
//   setStudentList((prev)=>{
//     const data=[...prev]
//     const index=data.findIndex((x)=>x?.id===rowdata?.id)
//     data.splice(index,1);
//     return data
   
//   })
//   console.log(data)
// }
// const handleUpdate=(rowdata)=>{
//   setIsUpdate(true)
//   console.log(rowdata);
//   setStudentDetails((prev)=>({
//     ...prev,
//     id:rowdata?.id,
//     stuName:rowdata?.stuName,
//     stuMarks:rowdata?.stuMarks
//   }))

// }
// const handleUpdateStudent=()=>{
//   console.log({studentDetials})
//   setStudentList((prev)=>{
//     const data=[...prev]
//     const index=data.findIndex((x)=>x?.id===studentDetials?.id)
//     data[index]={
//       ...data[index],
//       stuName:studentDetials?.stuName,
//       stuMarks:studentDetials?.stuMarks
//     }
//    return data
//   })
//   setStudentDetails({
//     stuName:"",stuMarks:""
//   })

// }

//   return(
//     <div>
//       <h1>students details</h1>
//       <div style={{display:"flex",gap:"6px"}}>
//         <input name="stuName" value={studentDetials?.stuName} onChange={handleChange} placeholder="stuName" />
//         <input name="stuMarks"value={studentDetials?.stuMarks}onChange={handleChange} placeholder="stuMarks" />
//         {isUpdate?  (<button onClick={handleUpdateStudent}>update student</button>):
//         (<button onClick={handleAddStudent}>add student</button>)}
//       </div>
//       <div>
//         {studentList?.length>0 && studentList.map((item,i)=>(
//           <div key={i} style={{background:"grey", text:"black",padding:"10px",margin:"20px"}}>
//             <h3>id:{item.id}</h3>
//             <h3>name:{item.stuName}</h3>
//             <h3>mark:{item.stuMarks}</h3>
//             <button onClick={()=>{handleDelete(item)}}>Delete</button>
//             <button onClick={()=>{handleUpdate(item)}}>update</button>
//           </div>
//         ))}

//       </div>


//     </div>
//   )
// }
// import react,{useState} from "react";
// const initialvalues=[{
//   name:"shoes",
//   price:234
// }]
// export default function App(){
//   const[productDetails,setProductDetails]=useState(initialvalues)
// const handleAdd=()=>{
//     const data={
//       name:"watch",
//       price:240
//     }
//     setProductDetails((prev)=>{
//       const newData=[...prev]
//       newData.push(data)
//       return newData
//     })
    

//   }
//     const handleDelete = (row) => {
//     setProductDetails((prev) => {
//       const data = [...prev];
//       console.log(data);
//       const index = data.findIndex((x) => x.id=== row.id);
//       console.log(index)
//       data.splice(index, 1);
//       return data;
//     });

//   };
//   return(
//     <div>
//       <h1>About product</h1>
//       <div>
//         <button onClick={handleAdd}>Add product</button>
//       </div>
//       <div>
//         {productDetails.length>0 && productDetails.map((item,i)=>(
//           <div style={{background:"grey",text:"black",padding:"10px",margin:"20px"}}>
//             <h3>name:{item.name}</h3>
//             <h3>price:{item.price}</h3>
//             <button onClick={() => handleDelete(item)}>Delete</button>

//           </div>
//         ))}

//       </div>



//     </div>
//   )
// }

// import react ,{useState} from "react";
// const inititalMovies=({movieName:"",movieYear:""})
// export default function App(){
//   const[movieDetails,setMovieDetails]=useState(inititalMovies);
//   const[movieList,setMovieList]=useState([])
//   const[isUpdate,setIsUpdate]=useState(false)


//   const handleChange=(e)=>{
//     const{name,value}=e.target||{};
//     console.log(name,value)
//     if(name==="movieName"){
//       setMovieDetails((prev)=>({
//         ...prev,
//         movieName:value
//       }))
//     }
//     if(name==="movieYear"){
//       setMovieDetails((prev)=>({
//         ...prev,
//         movieYear:value
//       }))
//     }
//   }

//   const handleAddMovie=()=>{

//     const data={
//       id:movieList?.length+1,
//       movieName:movieDetails?.movieName,
//       movieYear:movieDetails?.movieYear
//     }
//     setMovieList((prev)=>{
//       const olddata=[...prev];
//       olddata.push(data);
//       return olddata
//     })
//      setMovieDetails(inititalMovies)

//   }
//   const handleDelete=(rowdata)=>{
//     setMovieList((prev)=>{
//       const data=[...prev];
//       const index=data.findIndex((x)=>x?.id===rowdata?.id)
//       data.splice(index,1)
//       return data
//     })

//   }
//   const handleUpdate=(rowdata)=>{
//     setIsUpdate(true)
//     setMovieDetails((prev)=>({
//      ...prev,
//      id:rowdata?.id,
//      movieName:rowdata?.movieName,
//      movieYear:rowdata?.movieYear
//     }))

//   }
//   const handleUpdateMovie=()=>{
//     setMovieList((prev)=>{
//       const data=[...prev]
//       const index=data.findIndex((x)=>x?.id===movieDetails?.id)
//       data[index]={
//         ...data[index],
//         movieName:movieDetails?.movieName,
//         movieYear:movieDetails?.movieYear
//       }
//       return data
      
//     })

//   }


//   return(
//     <div>
//       <h1>movie details</h1>
//       <div style={{display:"flex",gap:"6px"}}>
//         <input name="movieName" value={movieDetails?.movieName} onChange={handleChange} placeholder="moviename"/>
//         <input name="movieYear"value={movieDetails?.movieYear} onChange={handleChange} placeholder="movieyear"/>
//        {isUpdate?( <button onClick={handleUpdateMovie}>update movie</button>):( <button onClick={handleAddMovie}>Add movie</button>)}
//       </div>
//       <div>
//         {movieList?.length>0 && movieList.map((movie,i)=>(
//           <div key={i} style={{background:"grey",text:"black",padding:"10px",margin:"10px"}}>
//           <h3>id:{movie.id}</h3>
//           <h3>movieName:{movie.movieName}</h3>
//           <h3>movieYear:{movie.movieYear}</h3>
//           <button onClick={()=>{handleDelete(movie)}}>Delete</button>
//           <button onClick={()=>{handleUpdate(movie)}}>Update</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// import react,{useState} from "react";
// const initialValues=({userName:"",userAge:""})
// export default function App(){
//   const[userList,setUserList]=useState([])
//   const[userDetails,setUserDetails]=useState()



// const handleChange=(e)=>{
//   const{name,value}=e.target||{};
//   console.log(name.value);
//   if(name==="userName"){
//     setUserDetails((prev)=>({
//       ...prev,
//       userDetails:value

//     }))

//   }
//   if(name==="userAge"){
//     setUserDetails((prev)=>({
//       ...prev,
//       userDetails:value
//     }))
//   }
// }

// const handleAddButton=()=>{
//   const data={
//     id:userList?.length+1,
//     userName:userDetails?.userName,
//     userAge:userDetails?.userAge

//   }
//   setUserList((prev)=>{
//     const olddata=[...prev]
//     olddata.push(data)
//     return olddata
//   })

// }

//   return(
//     <div>
//       <h1>user details</h1>
//       <div style={{display:"flex",gap:"6px"}}>
//         <input name="userName" onChange={handleChange} placeholder="userName"/>
//         <input name="userAge" onChange={handleChange} placeholder="userAge" />
//         <button onClick={handleAddButton}>Add users</button>
//       </div>
//       <div>
//         {userList.length>0 && userList.map((item,i)=>(
//           <div key={i} style={{background:"yellow",text:"black",padding}}>

//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }
// crud operation

import react,{useState,useEffect} from "react";
import axios from 'axios';
import{Button,Drawer,Modal} from "antd";
import ProductSidePanel from "./ProductSidePanel";

const columnList=["product title","category","brand","price","stock","rating","actions"];


export default function App(){
  const[productList,setProductList]=useState([])
  const[isProductPanelOpen,setIssProductPanelOpen]=useState(false)
  const[viewProductDetails,setViewProductDetails]=useState(null)

  useEffect(()=>{
    getProductDetails();

  });
  

  const getProductDetails = async () => {
    try {
      const url = `https://dummyjson.com/products`;
      const result= await axios.get(url);
      const{products=[]}=result.data||{}
      setProductList(products)


    }
    catch(error){
      console.log("error get getProductDetails",error)
    }
  }
  const handleAddProduct=()=>{

  }
  const handleProductView=(rowdata)=>{
    setIssProductPanelOpen(true)
    setViewProductDetails(rowdata)


  }

  return(
    <div style={{margin:"40px"}}>
      <div>product details</div>
      <div>
        <button onClick={()=>{handleAddProduct}}>add product</button>
      </div>
      <div>
        <div>
          <table border="1" cellpadding="10">
          <thead>
          <tr>
            {columnList?.length && columnList.map((columns,i)=>(
              <th key={i}>{columns}</th>
              
           ))}
          </tr>
        </thead>
        <tbody>
          {productList?.length && productList.map((products,i)=>(
            <tr key={i}>
              <td>{products.title}</td>
              <td>{products.category}</td>
              <td>{products.brand}</td>
              <td>{products.price}</td>
              <td>{products.stock}</td>
              <td>{products.rating}</td>
              <td>
                <div style={{display:"flex",gap:"5px"}}>
                  <button onClick={()=>handleProductView(products)}>View</button>
                  <button>Edit</button>
                  <button>Delete</button>
                </div>
              </td>
              </tr>
          ))}
          </tbody>
          </table>
        </div>
        </div>
            <Drawer
        title="Product Details"
        closable={{ "aria-label": "Close Button" }}
        onClose={() => setIssProductPanelOpen(false)}
        open={isProductPanelOpen}
        width="40rem"
      >
        <div style={{ fontFamily: "Arial" }}>
          {/* Thumbnail */}
          <img
            src={viewProductDetails?.thumbnail}
            alt="thumb"
            style={{
              width: "100%",
              height: "200px",
              objectFit: "cover",
              borderRadius: "8px",
            }}
          />

          <h2 style={{ marginTop: "15px" }}>{viewProductDetails?.title}</h2>

          <p style={{ color: "#444", marginBottom: "10px" }}>
            {viewProductDetails?.description}
          </p>

          {/* Basic Info */}
          <div style={{ marginBottom: "15px" }}>
            <p>
              <b>Category:</b> {viewProductDetails?.category}
            </p>
            <p>
              <b>Brand:</b> {viewProductDetails?.brand}
            </p>
            <p>
              <b>SKU:</b> {viewProductDetails?.sku}
            </p>
            <p>
              <b>Price:</b> ${viewProductDetails?.price}
            </p>
            <p>
              <b>Discount:</b> {viewProductDetails?.discountPercentage}%
            </p>
            <p>
              <b>Rating:</b> {viewProductDetails?.rating}
            </p>
            <p>
              <b>Stock:</b> {viewProductDetails?.stock}
            </p>
          </div>

          {/* Tags */}
          <div style={{ marginBottom: "15px" }}>
            <b>Tags:</b>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {viewProductDetails?.tags.map((tag, index) => (
                <span
                  key={index}
                  style={{
                    background: "#ddd",
                    padding: "5px 8px",
                    borderRadius: "5px",
                    fontSize: "12px",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Dimensions */}
          <div style={{ marginBottom: "15px" }}>
            <b>Dimensions:</b>
            <p>Width: {viewProductDetails?.dimensions.width}</p>
            <p>Height: {viewProductDetails?.dimensions.height}</p>
            <p>Depth: {viewProductDetails?.dimensions.depth}</p>
          </div>

          <p>
            <b>Weight:</b> {viewProductDetails?.weight} 
          </p>

          {/* Extra Info */}
          <p>
            <b>Warranty:</b> {viewProductDetails?.warrantyInformation}
          </p>
          <p>
            <b>Shipping:</b> {viewProductDetails?.shippingInformation}
          </p>
          <p>
            <b>Status:</b> {viewProductDetails?.availabilityStatus}
          </p>
          <p>
            <b>Return Policy:</b> {viewProductDetails?.returnPolicy}
          </p>
          <p>
            <b>Min Order Qty:</b> {viewProductDetails?.minimumOrderQuantity}
          </p>

          {/* Meta */}
          <div style={{ marginTop: "15px" }}>
            <p>
              <b>Created At:</b> {viewProductDetails?.meta.createdAt}
            </p>
            <p>
              <b>Updated At:</b> {viewProductDetails?.meta.updatedAt}
            </p>
            <p>
              <b>Barcode:</b> {viewProductDetails?.meta.barcode}
            </p>
            <img
              src={viewProductDetails?.meta.qrCode}
              alt="qr"
              style={{ width: "120px", marginTop: "10px" }}
            />
          </div>

          {/* Images */}
          <div style={{ marginTop: "20px" }}>
            <b>Images:</b>
            {viewProductDetails?.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt=""
                style={{
                  width: "100%",
                  marginTop: "10px",
                  borderRadius: "8px",
                }}
              />
            ))}
          </div>

          {/* Reviews */}
          <div style={{ marginTop: "20px" }}>
            <h3>Reviews:</h3>
            {viewProductDetails?.reviews.map((rev, index) => (
              <div
                key={index}
                style={{
                  background: "#fff",
                  padding: "10px",
                  borderRadius: "6px",
                  marginBottom: "10px",
                  border: "1px solid #eee",
                }}
              >
                <p>
                  <b>Rating:</b> {rev.rating}
                </p>
                <p>
                  <b>Comment:</b> {rev.comment}
                </p>
                <p>
                  <b>By:</b> {rev.reviewerName}
                </p>
                <p style={{ fontSize: "12px", color: "#666" }}>{rev.date}</p>
              </div>
            ))}
          </div>
        </div>
      </Drawer>
            




    </div>
  )


}
