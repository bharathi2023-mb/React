// import react,{useEffect, useState} from "react";
// import{Card,Drawer,Popconfirm,Modal,Form,Input, Radio}from "antd";
// import axios from "axios";
// const url = "https://dummyjson.com/products";
// const Header3=()=>{
//     const[form]=Form.useForm()
//     const[productDetails,setProductDetails]=useState([])
//     const[viewMode,setViewMode]=useState("table");
//     const[isDrawerOpen,setIsDrawerOpen]=useState(false);
//     const[viewDrawerDetails,setViewDrawerDetails]=useState(null)
//     const[isModalOpen,setIsModalOpen]=useState(false)
//     const[isEditOpen,setIsEditOpen]=useState(false)
//     const[isEditProduct,setIsEditProduct]=useState(null)
//     const[allProduct,setAllProduct]=useState([])
//     const[category,setCategory]=useState([])
//     const[selectedCategory,setSelectedCategory]=useState("all")
//     const[searchText,setSearchText]=useState([])
//     const[copy,setCopy]=useState([])
//     const getProductDetails=async()=>{
//         try{
//         const result=await axios.get(url)
//         const{products=[]}=result.data||{};
//         setProductDetails(products)
//         setAllProduct(products)
//         setCopy(products)

//         const uniqueCategory=[...new Set(products.map((cate)=>cate.category))]
//         setCategory(uniqueCategory)
//         }
//         catch(error){
//             console.log("error get getProductDetails",error)
//         }
        
//     }
//     useEffect(()=>{
//         getProductDetails();
//     },[]);
//     const handleTableClick=()=>{
//         setViewMode("table");
//     }
//     const handleCardClick=()=>{
//         setViewMode('cards')
//     }
//     const handleProductView=(rowdata)=>{
//         setIsDrawerOpen(true)
//         setViewDrawerDetails(rowdata)

//     }
//     const handleAddProduct=()=>{
//         setIsModalOpen(true);


//     }
//     const handleOk=async()=>{
//         setIsModalOpen(false)
//         try{
//         const values=await form.validateFields();
//         const newProduct={
//             id:productDetails.length+1,
//             title:values.title||"untitled",
//             description:values.description||"",
//             category:values.category||"others",
//             brand:values.brand||"",
//             productType:values.productType||"",
//             price:values.price??0,
//             discount:values.discount??0,
//             sku:values.sku||"",
//             stock:values.stock??0,
//             thumbnail:values.thumbnail||"https://via.placeholder.com/300",
//             images:values.images?[values.images]:[],
//             rating:0


//         }
//         setProductDetails((prev)=>[...prev, newProduct])

//         form.resetFields()
//         setIsDrawerOpen(false)
//         message.success("product added successfully")
//     }catch(error){
//         console.log("please fill this requires")
//     }

        
        
//     }
//     const handleCancel=()=>{
//         setIsModalOpen(false)
//     }
//     const handleEdit=()=>{
//         setIsModalOpen(true)
//         setIsEditOpen(true)
//         setIsEditProduct(viewDrawerDetails.id)
//          form.setFieldsValue(viewDrawerDetails);
        
//     }
//     const handleUpdateProduct=()=>{
//         const updatedValues=form.getFieldsValue();
//         setProductDetails((prev)=>{
//             const oldData=[...prev];
//             const index=oldData.findIndex((x)=>x?.id===viewDrawerDetails?.id)
//             oldData[index]={
//                 ...oldData[index],
//                 ...updatedValues
            
//             }
//             return oldData;
//         })
//         setIsModalOpen(false);
//      }
//      const handleDelete=(viewDrawerDetails)=>{
//         setProductDetails((prev)=>{
//             const oldData=[...prev]
//             const index=oldData.findIndex((x)=>x?.id===viewDrawerDetails?.id)
//             oldData.splice(index,1)
//             return oldData;

//         })
//         setIsDrawerOpen(false)
//         setViewDrawerDetails(null)
        

//      }
//      const handleCategoryChange=(e)=>{
//         const cat=e.target.value;
//         setSelectedCategory(cat);
//         if(cat==="all"){
//             setProductDetails(allProduct);
//         }
//         else{
//             const filtered=allProduct.filter((item)=>item.category===cat)
//             setProductDetails(filtered)
//         }

//      }
//      const handleSearch=(e)=>{
//         const searchValues=e.target.value.toLowerCase();
//         setSearchText(searchValues);
//         const searchdata=copy.filter((item)=>{
//             return(
//                 item.title.toLowerCase().includes(searchValues)
//             )
//         })
//         setProductDetails(searchdata);
//      }

   




//     return(
//         <div style={{padding:"20px",border:"10px"}}>
//             <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",backgroundColor:"lightgrey",padding:"8px 10px",borderRadius:"10px",marginBottom:"15px"}}>
//             <div>
//              <h1>Product Management</h1>
//             <p style={{margin:"4px  0 0 0",color:"#555"}}>Manage your catelog product</p>
//             </div>
//             <button onClick={handleAddProduct}>Add product</button>
//              </div>
//              <div style={{display:"flex",gap:"20px", alignItems:"center"}}>
//                 <input onChange={handleSearch} type="text" placeholder="Search products..." style={{width:"700px",padding:"8px 12px",borderRadius:"5px"}}/>
//                 <button onClick={handleTableClick} style={{padding:"5px 16px"}}>table</button>
//                 <button onClick={handleCardClick} style={{padding:"5px 16px"}}>card</button>
//                 <select onChange={handleCategoryChange} value={selectedCategory??""}>
//                 <option value="all">All Categories</option>
//                 {category.map((cate,i)=>(
//                     <option key={i} value={cate}>{cate}</option>

//                 ))}
//                 </select>
//                 <button style={{padding:"5px 16px"}}>All Brand</button>

//              </div>

//              {viewMode==="table" &&(
//                 <div style={{marginTop:"20px"}}>
//                     <table border="1" cellPadding="10" style={{width:"100%",borderCollapse:"collapse",borderBottom:"1px solid #ddd"}}> 
//                         <thead >
//                             <tr>
//                                 <th>Images</th>
//                                 <th>Title</th>
//                                 <th>Brand</th>
//                                 <th>Category</th>
//                                 <th>Price</th>
//                                 <th>Rating</th>
//                                 <th>Stock</th>
//                                 <th>Actions</th>

//                             </tr>
//                         </thead>
//                         <tbody>
//                             {productDetails?.length>0 && productDetails.map((item,i)=>(
//                                 <tr key={i}>
//                                     <td>
//                                         <img src={item.thumbnail} style={{height:"50px"}}/>
//                                     </td>
//                                     <td>{item.title}</td>
//                                     <td>{item.brand}</td>
//                                     <td>{item.category}</td>
//                                     <td>{item.price}</td>
//                                     <td>{item.rating}</td>
//                                     <td>{item.stock}</td>
//                                     <td>
//                                         <button style={{padding:"6px 8px"}} onClick={()=>handleProductView(item)}>view</button>
//                                     </td>
                                    
//                                 </tr>
//                             ))}
//                         </tbody>
                         
//                     </table>
//                 </div>
//              )}
//              {viewMode==="cards"&&(
//                 <div style={{display:"flex",flexWrap:"wrap",gap:"100px",marginTop:"25px"}}>
//                     {productDetails?.length>0 && productDetails.map((item,i)=>(
//                         <Card key={i}
//                         cover={
//                             <img src={item.thumbnail} style={{height:"200px",width:"100%",objectFit:"cover",borderRadius:"5px"}}>
//                             </img>}
//                           style={{
//                             width:300,
//                             borderRadius: "12px",
//                             overflow: "hidden",
//                             transition: "0.7s",
//                             boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)",
//                         }}
//                         >
//                         <h3><b>Title:</b> {item.title}</h3>
//                         <p><b>Brand:</b> {item.brand}</p>
//                         <p><b>Category:</b> {item.category}</p>
//                         <p><b>Price:</b> {item.price}</p>

//                     </Card>
//                     ))}
//                 </div>
//             )}
//             <Drawer 
//             title="product details"
//             open={isDrawerOpen}
//             onClose={()=>setIsDrawerOpen(false)}
//             footer={
//                 <div style={{display:"flex",justifyContent:"space-between"}}>
//                 <button onClick={handleEdit}>Edit</button>
//                 <Popconfirm title="are you sure wants to delete this product" okText="Yes" okCancel="No"
//                      onConfirm={() => handleDelete(viewDrawerDetails)}>
//                     <button>Delete</button>

//                 </Popconfirm>
//                 </div>
//             }
//             >
//             {viewDrawerDetails &&(
//                     <div> 
//                         <img src={viewDrawerDetails?.thumbnail}/>
//                         <h3>{viewDrawerDetails?.title}</h3>
//                         <p>{viewDrawerDetails?.brand}</p>
//                         <p>{viewDrawerDetails?.price}</p>
//                     </div>
//                 )}

                

                 
//             </Drawer>
//             <Modal 
//             title={isEditOpen?"Edit Product":"Add a Product"} 
//             onClose={()=>setIsModalOpen(false)}
//             open={isModalOpen}
//             onOk={isEditOpen?handleUpdateProduct:handleOk}
//             onCancel={handleCancel}
//             okText={isEditOpen?"save changes":"creat prdouct"}
//              >

//                 <Form form={form} layout="vertical">
//                     <Form.Item label="Product Title" name="title" rules={[{required:true,message:"please fill title"}]}>
//                         <Input placeholder="Enter Title"></Input>
//                     </Form.Item>
//                      <Form.Item label="Product Description" name="description" rules={[{required:true,message:"please fill description"}]}>
//                        <textarea placeholder="Enter Description" style={{width:"100%"}}></textarea>
//                     </Form.Item>
//                     <div style={{display:"flex",gap:"10px"}}> 
//                     <Form.Item label="category" name="category" rules={[{required:true,message:"please fill category"}]}>
//                         <Input placeholder="Enter Category">
//                         </Input>
//                     </Form.Item>
//                     <Form.Item label="brand" name="brand" rules={[{required:true,message:"please fill brand"}]}>
//                         <Input placeholder="Enter brand">
//                         </Input>
//                     </Form.Item>
//                      </div>
//                    <Form.Item label="Product type" name="productType">
//                     <Radio.Group>
//                         <Radio value="Premium type">Primium Type</Radio>
//                         <Radio value="Elite Product">Elite Product</Radio>
//                         <Radio value="supre Product">Supre Product</Radio>
//                     </Radio.Group>

//                    </Form.Item>
//                    <Form.Item label="Price & Stock">
//                     <div style={{marginTop:"20px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"15px"}}>
//                    <Form.Item label="Price" name="price">
//                     <Input placeholder="Price"></Input>
//                     </Form.Item>
//                     <Form.Item label="Stock" name="stock">
//                     <Input placeholder="Stock"></Input>
//                     </Form.Item>
//                     <Form.Item label="SKU" name="sku">
//                     <Input placeholder="SKU"></Input>
//                     </Form.Item>
//                     <Form.Item label="Discount" name="discount">
//                     <Input placeholder="discount"></Input>
//                     </Form.Item>
//                     </div>
//                     </Form.Item>

//                    <h3>Images</h3>
//                         <Form.Item label="Thumnail URLs" name="thumbnail">
//                             <Input></Input>

//                         </Form.Item>
//                         <Form.Item label="Images URLS">
//                             <Input></Input>
//                         </Form.Item>
//                         <h3>Additional Information</h3>
//                         <Form.Item label="Shipping Information">
//                             <Input></Input>
//                         </Form.Item>
//                          <Form.Item label="Warranty Information">
//                             <Input></Input>
//                         </Form.Item>
//                          <Form.Item label="return policy">
//                             <Input></Input>
//                         </Form.Item>



//                 </Form>

//             </Modal>


//         </div>
//     )
// }
// export default Header3;

import react,{useState,useEffect} from "react";
import axios from "axios";
import{Card,Drawer,Modal,Form,Input,Radio} from "antd";
const url = "https://dummyjson.com/products"
const Header3=()=>{
    const[form]=Form.useForm();
    const[productDetails,setProductDetails]=useState([]);
    const[viewMode,setViewMode]=useState("table")
    //panel
    const[isPanelOpen,setIsPanelOpen]=useState(false)
    //panel inside details
    const[viewDrawerDetails,setViewDrawerDetails]=useState(null);
    //model open
    const[isModalOpen,setIsModalOpen]=useState(false)
    //editMode
    const[isEditMode,setIsEditMode]=useState(false);
    const[isEditProduct,setEditProduct]=useState(null);
    //category
    const[allProduct,setAllProduct]=useState([])
    const[category,setCategory]=useState([])
    const[selectedCategory,setSelectedCategory]=useState("all")
    //brand
    const[allProductBrand,setAllProductBrand]=useState([]);
    const[brand,setBrand]=useState([])
    const[selectedBrand,setSelectedBrand]=useState("all")
    //search
    const[searchText,setSearchText]=useState([]);
    const[copy,setCopy]=useState([])
    //cart panelOPen
    const[isCartPanelOPen,setIsCartPanelOpen]=useState(false)
    const[viewCartDetails,setViewCartDetails]=useState([])


    const getProductDetails=async()=>{
        try{
            const result=await axios.get(url);
           const {products=[]}=result.data||{};
           setProductDetails(products)
           setAllProduct(products)
           setAllProductBrand(products)
           setCopy(products)
        




        const uniqueCategory=[...new Set(products.map((cate)=>cate.category))]
        setCategory(uniqueCategory);

        const uniqueBrand=[...new Set(products.map((bran)=>bran.brand))]
        setBrand(uniqueBrand);





           
        }
        catch(error){
            console.log("error get occur getProductDetails",error);
        }
    }
    useEffect(()=>{
        getProductDetails();
    },[]);

    const handleCardClick=()=>{
        setViewMode("cards");

    }
    const handleTableClick=()=>{
        setViewMode("table");
    }
    const handleProductView=(rowdata)=>{
        setIsPanelOpen(true)
        setViewDrawerDetails(rowdata)



    }
    const handleAddProduct=()=>{
        setIsModalOpen(true)


    }
    const handleOk=async()=>{
        setIsModalOpen(true)
        const values=await form.getFieldsValue()
        const newProduct={
            id:productDetails.length+1,
            title:values.title||"untitled",
            category:values.category||"others",
            brand:values.brand||"",
            price:values.price??0,
            stock:values.stock??0,
            discount:values.discount??0,
            sku:values.sku??0,
            images:values.images?[values.images]:[],
            producttype:values.productType||"",
            thumbnail:values.thumbnail,

        }
        setProductDetails((prev)=>[...prev, newProduct]);
        setIsModalOpen(false)
        form.resetFields()
        message.success("product added successfully")
    }
    const handleCancel=()=>{
        setIsModalOpen(false)

    }
    const handleDelete=(viewDrawerDetails)=>{
        setProductDetails((prev)=>{
            const oldData=[...prev]
            const index=oldData.findIndex((x)=>x?.id===viewDrawerDetails?.id)
            oldData.splice(index,1);
            return oldData


        })
        setIsPanelOpen(false)
    }
    const handleEdit=()=>{
        setIsModalOpen(true)
        setIsEditMode(true)
        setEditProduct(viewDrawerDetails.id)
       form.setFieldsValue(viewDrawerDetails)

    }
    const handleUpdateProduct=()=>{
        const updatedValues=form.getFieldsValue();
        setProductDetails((prev)=>{
            const oldData=[...prev]
            const index=oldData.findIndex((x)=>x?.id===viewDrawerDetails?.id)
            oldData[index]={
                ...oldData[index],
                ...updatedValues
            }
            return oldData
        })
        setIsPanelOpen(false)
        setIsModalOpen(false)
        form.resetFields()
        

    }
    const handleCategoryChange=(e)=>{
        const cat=e.target.value;
        setSelectedCategory(cat);
        if(cat==="all"){
            setProductDetails(allProduct);
        }
        else{
            const filtered=allProduct.filter((item)=>item.category===cat)
            setProductDetails(filtered)
        }
    }
    const handleBrandChange=(e)=>{
        const bran=e.target.value;
        setSelectedBrand(bran)
        if(bran==="all"){
            setProductDetails(allProductBrand);
        }
        else{
            const filtered=allProductBrand.filter((item)=>item.brand===bran)
            setProductDetails(filtered)
        }
    }
    const handleSearch=(e)=>{
        const searchValues=e.target.value.toLowerCase();
        setSearchText(searchValues);
        const searchdata=copy.filter((item)=>(
            item.title.toLowerCase().includes(searchValues)
        ))
        setProductDetails(searchdata)


    }
    const handleAddCart=(product)=>{

        setIsCartPanelOpen(true)
        setViewCartDetails(prev=>{
            const exist=prev.find((x)=>x?.id===product?.id)
            if(exist){
                return prev.map(item=>item?.id===product?.id?{...item,quantity:item.quantity+1,totalPrice:(item.quantity)*item.price}:item)
            }
            return[...prev,{...product,quantity:1,totalPrice:product.price}];

        })

    }
    
    const handleQuantityChange=(id,type)=>{
        setViewCartDetails(prev=>
            prev.map(item=>{
                if(item.id===id){
                    const q=type==="plus"?item.quantity+1:item.quantity-1;
                    const newQuantity=q<1?1:q;
                    return{...item,quantity:newQuantity,totalPrice:newQuantity*item.price}
                }
                return item;

            })
        )
    }






    return(
        <>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",background:"lightgrey",borderRadius:"8px",padding:'8px'}}>
            <div>
            <h1 style={{margin:"4px 0 0 0"}}>Product Management</h1>
            <p>Manage a catelog product</p>
            </div>
            <button onClick={handleAddProduct}>Add a product</button>
        </div>
        <div style={{marginTop:"20px",display:"flex",gap:"25px"}}>
            <input  onChange={handleSearch}placeholder="Search Products" style={{width:"700px",padding:"5px",borderRadius:"5px"}}></input>
            <button onClick={handleTableClick} style={{padding:"5px 15px"}}>Table</button>
            <button onClick={handleCardClick}style={{padding:"5px 15px"}}>Card</button>
            <select  onChange={handleCategoryChange} value={selectedCategory??""} >
                <option value="all">All Categories</option>
                {category?.map((cate,i)=>(
                <option key={i} value={cate}>{cate}</option>
                ))}

            </select>
            <select onChange={handleBrandChange} value={selectedBrand??""}>
                <option value="all">All Brand</option>
                {brand?.map((bran,i)=>(
                    <option key={i} value={bran}>{bran}</option>
                ))}

            </select>

        </div>

        {viewMode==="table" &&(
            <div style={{marginTop:"20px"}}>
                
                        <table border="1" cellPadding="10" style={{width:"100%",borderCollapse:"collapse"}}>
                            <thead >
                                <tr>
                                    <th>Imgaes</th>
                                    <th>Product</th>
                                    <th>category</th>
                                    <th>Brand</th>
                                    <th>Stock</th>
                                    <th>Price</th>
                                    <th>Actions</th>


                                </tr>
                            </thead>
                            <tbody>
                                {productDetails?.length >0 && productDetails?.map((item,i)=>(
                                    <tr key={i}>
                                        <td>
                                            <img src={item.thumbnail}alt={item.title} style={{height:"50px"}}/>
                                        </td>
                                        <td>{item.title}</td>
                                        <td>{item.category}</td>
                                        <td>{item.brand}</td>
                                        <td>{item.stock}</td>
                                        <td>{item.price}</td>
                                        <td>
                                            <button onClick={()=>handleProductView(item)}>view</button>
                                        </td>


                                    </tr>
                                ))}
                            </tbody>
                        </table>

                  
            </div>
        )}
        {viewMode==="cards"&&(
            <div style={{display:"flex",flexWrap:"wrap",gap:"100px", marginTop:"20px"}}>
                {productDetails?.length>0 && productDetails?.map((item,i)=>(
                    <Card key={i} 
                    cover={
                        <img src={item.thumbnail} alt={item.title} style={{height:"200px",width:"100%",objectFit:"cover"}}>  
                        </img>
                    }
                    style={{
                        width:300,
                        overflow:"hidden",
                        borderRadius:"20px",
                        transition:"0.3s",
                        boxShadow:"0px 4px 12px black" 
                    }}

                    >
                        <h3>{item.title}</h3>
                        <p><b>Category:</b> {item.category}</p>
                        <p><b>Brand:</b> {item.brand}</p>
                        <p><b>Price:</b> {item.price}</p>
                        <button onClick={()=>handleAddCart(item)}>Add to Cart</button>


                    </Card>

                ))}

            </div>


        )}
        <Drawer title="Product Details" 
        open={isPanelOpen}
        onClose={()=>setIsPanelOpen(false)}
        footer={
            <div style={{display:"flex",justifyContent:"space-between"}}>
                <button onClick={handleEdit}>Edit</button>
                <button onClick={()=>handleDelete(viewDrawerDetails)}>Delete</button>
            </div>
        }
        >
           {viewDrawerDetails &&(
            <div>
                <img src={viewDrawerDetails?.thumbnail}/>
                <h3>{viewDrawerDetails?.title}</h3>
                <p><b>Brand:</b> {viewDrawerDetails?.brand}</p>
                <p><b>Category:</b> {viewDrawerDetails?.category}</p>
                <p><b>Peice:</b> {viewDrawerDetails?.price}</p>

            </div>
           )}

        </Drawer>
        <Modal 
        title={isEditMode?"Edit a product":"Add a product"}
        open={isModalOpen}
        onOk={isEditMode?handleUpdateProduct:handleOk}
        onCancel={handleCancel}
        okText={isEditMode?"save a changes":  "create a product"}
        >
            <Form form={form} layout="vertical">
                <Form.Item label="Product title" name="title" rules={[{required:true,message:"please fill title"}]}>
                    <Input placeholder="Enter title"></Input>

                </Form.Item>
                 <Form.Item label="Product description" name="description" rules={[{required:true,message:"please fill description"}]}>
                    <textarea placeholder="Enter Description" style={{width:"300px"}}>

                    </textarea>

                </Form.Item>
               <div style={{display:"flex",gap:"15px"}}>
                  <Form.Item label="Product category" name="category" rules={[{required:true,message:"please fill category"}]}>
                    <Input placeholder="Enter category"></Input>

                </Form.Item>
                 <Form.Item label="Product brand" name="brand" rules={[{required:true,message:"please fill brand"}]}>
                    <Input placeholder="Enter brand"></Input>

                </Form.Item>
               </div>
             
               <Form.Item label="product type" name="productType" rules={[{required:true}]}>
                <Radio.Group >
                    <Radio value="Primium Type">Primium Type</Radio>
                    <Radio value="Elite Type">Elite Type</Radio>
                    <Radio value="Supre Type">Supre Type</Radio>
                </Radio.Group>

               </Form.Item>
            <h3>Price & Stock</h3>
               <div style={{display:"grid" ,gridTemplateColumns:"1fr 1fr",}}>
                <Form.Item label="Price" name="price">
                    <Input placeholder="price">
                    </Input>

                </Form.Item>
                <Form.Item label="Stock" name="stock">
                    <Input placeholder="Stock">
                    </Input>

                </Form.Item>
                <Form.Item label="SKU" name="sku">
                    <Input placeholder="sku">
                    </Input>

                </Form.Item>
                <Form.Item label="Discount" name="discount">
                    <Input placeholder="discount">
                    </Input>

                </Form.Item>
                

               </div>
               <h3>Images</h3>
               <Form.Item label="ImgaesURLs" name="images">
                    <Input placeholder="images">
                    </Input>

                </Form.Item>
                <Form.Item label="ThumbnailURLs" name="thumbnail">
                    <Input placeholder="thumbnail">
                    </Input>

                </Form.Item>
                <h3>Additional Information</h3>
                <Form.Item label="Shipping Information">
                    <Input placeholder="">
                    </Input>

                </Form.Item>
                <Form.Item label="warranty Information">
                    <Input placeholder="30 days warranty">
                    </Input>

                </Form.Item>
                <Form.Item label="return policy">
                    <Input placeholder="15 days return">
                    </Input>

                </Form.Item>

                
                



            </Form>


        </Modal>

        <Drawer title="Cart Details" 
        open={isCartPanelOPen}
        onClose={()=>setIsCartPanelOpen(false)}

        
        >
            {viewCartDetails?.map((item,i)=>(
                <div key={i}> 
                <img src={item.thumbnail} />
                <p><b>Brand:</b> {item.brand}</p>
                <p><b>Category:</b> {item.category}</p>
                <button onClick={()=>handleQuantityChange(item.id,"minus")}>-</button>
                <div>{item.quantity}</div>
                <button onClick={()=>handleQuantityChange(item.id,"plus")}>+</button>


                </div>
            ))}

        </Drawer>





        





        </>
    )

}
export default Header3;