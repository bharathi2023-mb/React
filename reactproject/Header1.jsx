
import React, { useEffect, useState } from "react";
import axios from "axios";
import {Card, Drawer,Modal,Form,Input,Radio,Select, message, Popconfirm} from "antd";
import { ShoppingCartOutlined } from "@ant-design/icons";
import { DeleteOutlined } from '@ant-design/icons';





const url = "https://dummyjson.com/products";

const Header1 = () => {
  //form
  const [form] = Form.useForm();
  //all product
  const [productDetails, setProductDetails] = useState([]);
  //table view and card view
  const [viewMode, setViewMode] =useState("table");
  //drawer open
  const[isProductPanelOpen,setIsProductPanelOpen]=useState(false)
  const[viewProductDetails,setViewProductDetails]=useState(null)
  //model concepts
  const [isModalOpen, setIsModalOpen] = useState(false);
   //filter category
  const[allProduct,setAllProduct]=useState([]);
  const[category,setCategory]=useState([])
  const[selectedCategory,setSelectedCategory]=useState('all');
  //filter brand
  const[allProductBrand,setAllProductBrand]=useState([]);
  const[brand,setBrand]=useState([])
  const[selectedBrand,setSelectedBrand]=useState('all')
  //update product
  const[isEditMode,setIsEditMode]=useState(false);
  const[editProduct,setEditProduct]=useState(null);
  //searching concepts
  const[searchText,setSearchText]=useState("")
  const[copy,setCopy]=useState([]);
  //addcart drawer
  const[isAddCart,setIsAddCart]=useState(false);
  const[cartItems,setCartItems]=useState([]);



  

  const getProductDetails=async()=>{
    try {
      const result=await axios.get(url);
      const {products =[]}=result.data||{};
      setProductDetails(products);
      setAllProduct(products);
      setAllProductBrand(products)

      const uniqueCategory=[...new Set(products.map((cate)=>cate.category))]
      setCategory(uniqueCategory)

      const uniqueBrand=[...new Set(products.map((bran)=>bran.brand))]
      setBrand(uniqueBrand)

      setCopy(products)


    } catch(error){
      console.log("Error at getProductDetails()",error);
    }
  };
  useEffect(()=>{
    getProductDetails();
  },[])
  // table click
  const handleTableClick =()=>{
    setViewMode("table");
  };

  const handleCardsClick =()=>{
    setViewMode("cards");
  };
  const handleProductView=(rowdata)=>{
    setIsProductPanelOpen(true)
    console.log(rowdata)
    setViewProductDetails(rowdata)
}
const handleAddProduct = () =>{
  setIsModalOpen(true);
}
const handleEdit=()=>{
  setIsModalOpen(true)
  setIsEditMode(true);      
  setEditProduct(viewProductDetails.id);
  form.setFieldsValue(viewProductDetails);
}

const handleUpdateProduct=()=>{
  const updatedvalues=form.getFieldValue();
  setProductDetails((prev)=>{
    const oldData=[...prev];
    const index=oldData.findIndex((x)=>x.id===viewProductDetails.id)
    oldData[index]={
      ...oldData[index],
      ...updatedvalues
    }
    return oldData;
  })
  setIsProductPanelOpen(false);  
  setViewProductDetails(null);
  form.resetFields();
  setIsModalOpen(false);
  setIsEditMode(false);
}

const handleOk=async()=>{
  setIsModalOpen(false)
   const values=await form.validateFields()
      const newProduct = {
        id: productDetails.length + 1,
        title: values.title||"Untitled",
        description: values.description||"",
        category: values.category||"others",
        brand: values.brand||"",
        productType: values.productType||"",
        thumbnail: values.thumbnail||"https://via.placeholder.com/300",
        price: values.price??0,
        stock: values.stock??0,
        discountPercentage: values.discount??0,
        sku: values.sku||"",
        images:values.images?[values.images]:[],
        rating: 0,
        meta:{
          barcode:"",
          qrcode:"",
        },

      };

      setProductDetails((prev)=>[...prev, newProduct]);
      setAllProduct((prev)=>[newProduct,...prev]);
      setAllProductBrand((prev)=>[newProduct,...prev]);

      setCategory((prev)=>Array.from(new Set([...(prev||{}),newProduct.category])));
      setBrand((prev)=>Array.from(new Set([...(prev||{}),newProduct.category])));



      form.resetFields();
      setIsModalOpen(false);
      message.success("product added successfully");
    }
const handleCancel=()=>{
  setIsModalOpen(false)
}

const handleDelete=(viewProductDetails)=>{
  setProductDetails((prev)=>{
    const oldData=[...prev]
    const index=oldData.findIndex((x)=>(x?.id)===(viewProductDetails?.id))
    oldData.splice(index,1)
    return oldData;
  })
  setIsProductPanelOpen(false);
  setViewProductDetails(null);

}

const handleCategoryChange=(e)=>{
  const cat=e.target.value;
  setSelectedCategory(cat);
  if(cat==="all"){
    setProductDetails(allProduct);
  }
  else{
    const filtered=allProduct.filter((item)=>item.category===cat);
    setProductDetails(filtered)
  }
};
const handleBrandChange=(e)=>{
  const bran=e.target.value;
  setSelectedBrand(bran);
  if(bran==="all"){
    setProductDetails(allProductBrand);
  }
  else{
    const filterBrand=allProductBrand.filter((item)=>item.brand===bran);
    setProductDetails(filterBrand)
  }
};

const handleSearch=(e)=>{
  const searchValues=e.target.value.toLowerCase();
  setSearchText(searchValues);
  const searchdata=copy.filter((item)=>{
    return(
      item.title.toLowerCase().includes(searchValues)
    )

  })
  setProductDetails(searchdata);

}
  const handleAddCart=(product) => {
  setIsAddCart(true);
  setCartItems(prev=>{
    const exist=prev.find(item=>item.id===product.id);
    //ithu duplicated
    if (exist) {
      return prev.map(item =>
        item.id===product.id?{...item,quantity:item.quantity+1,totalPrice:(item.quantity+1)*item.price}:item);
    }
    //ithu new
    return[...prev,{ ...product,quantity:1,totalPrice:product.price }];
  });
};
const handleQuantityChange=(id, type)=> {
  setCartItems(prev=>
    prev.map(item =>{
      if(item.id===id){
        const q=type==="plus"?item.quantity+1:item.quantity-1;
        const newQty=q<1? 1:q;
        return {...item,quantity:newQty,totalPrice:newQty * item.price
        };
      }
      return item;
    })
  );
};
const handleDeleteCart=(item)=>{
  setCartItems((prev)=>{
    const oldData=[...prev];
    const index=oldData.findIndex((x)=>x?.id===item?.id)
    oldData.splice(index,1);
    return oldData;


  })
  

}






const offerBadge = {
    display: "inline-block",
    padding: "3px 8px",
    background: "#ffb703",
    color: "#000",
    fontWeight: "bold",
    borderRadius: "4px",
    fontSize: "12px",
  };
  const featuresGrid = {
  marginTop: "20px",
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "15px",
};

const featureCard = {
  padding: "12px",
  borderRadius: "8px",
  background: "#f1f3f5",
  textAlign: "left",
};


  return (


    <div style={{padding:"20px",border:"10px"}}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "#f8f8f8",
          padding: "16px 20px",
          borderRadius: "8px",
          marginBottom: "15px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: "24px" }}>Product Management</h1>
          <p style={{ margin: "4px 0 0 0", color: "#555" }}>
            Manage your product catalog
          </p>
        </div>
        <ShoppingCartOutlined style={{ fontSize: "40px", cursor: "pointer", color: "grey",paddingLeft:"700px"}}
        onClick={() => setIsAddCart(true)}
        />


        <button 
          onClick={handleAddProduct}
          style={{
            backgroundColor: "#1677ff",
            color: "#fff",
            border: "none",
            padding: "10px 18px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "14px"
          }}
        >
          Add Product
        </button>
      </div>

  
      <div style={{display:"flex",gap:"40px",alignItems:"center" }}>
        <input onChange={handleSearch} value={searchText}
          type="text"
          placeholder="Search products..."
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            width: "700px",
            fontSize: "14px",
          }}/>
        <div style={{ display: "flex", gap: "10px" }}>
                <div style={{display:"flex",gap:"5px"}}>
                <button onClick={handleCardsClick}
                style={{
              padding: "8px 16px",
              background: "#1677ff",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}>Cards</button>

          <button
            onClick={handleTableClick}
            style={{
              padding: "8px 16px",
              background:"#1677ff",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}>Table </button>
        </div>
         
      </div>
        <select onChange={handleCategoryChange} value={selectedCategory??""}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            border: "1px solid #aaa",
          }}>
          <option value="all">All Categories</option>
          {category?.map((cate,i)=>(
            <option key={i} value={cate}>{cate}</option>
          ))}
        </select>

        <select onChange={handleBrandChange} value={selectedBrand}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            border: "1px solid #aaa",
          }}>
          <option value="all">All Brand</option>
          {brand?.map((bran,i)=>(
            <option key={i} value={bran}>{bran}</option>

          ))}
        </select>
      </div>

    
      {viewMode==="table"&&(
        <div style={{marginTop:"30px" }}>
          <table
            border="0.5"
            cellPadding="10"
            style={{width:"100%",borderCollapse:"collapse", borderBottom: "1px solid #ddd" }}
          >
            <thead style={{background:"#eee"}}>
              <tr  style={{ borderBottom: "2px solid #aaa" }}>
                <th>Images</th>
                <th>Product</th>
                <th>Brand</th>
                <th>Category</th>
                <th>Price ($)</th>
                <th>Stock</th>
                <th>Rating</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {productDetails?.length>0&& productDetails?.map((item) => (
                <tr key={item?.id} style={{ borderBottom: "1px solid #ddd" }}>
                    <td>
                        <img src={item?.thumbnail} alt={item?.title} 
                        style={{ width:"50px",height:"50px",borderRadius:"6px"}}/>
                    </td>

                  <td>{item?.title}</td>
                  <td>{item?.brand}</td>
                  <td>{item?.category}</td>
                  <td>{item?.price}</td>
                  <td>{item?.stock}</td>
                  <td>{item?.rating}</td>
                  <td>{item?.actions}
                     <button onClick={()=>handleProductView(item)} style={{background:"#1677ff",border:"none",borderRadius:"5px",padding:"6px  8px" ,color:"white"}}>View</button>
                  </td>
               
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {viewMode==="cards"&&(
        <div 
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "100px",
            marginTop: "25px",
          }}>
          {productDetails?.length>0 && productDetails?.map((item)=>(
            <Card
                 key={item?.id}
                 cover={
                      <img onClick={() => handleProductView(item)} 
                           src={item?.thumbnail}
                           alt={item?.title}
                          style={{
                            height: "200px",
                            width: "100%",
                            objectFit: "cover",
                            borderRadius: "10px 10px 0 0"
                         }}/>
                  }
                 style={{
                    width:300,
                    borderRadius: "12px",
                    overflow: "hidden",
                    transition: "0.3s",
                    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)",
                 }}
                 >
                 <h3 style={{ margin: 0, fontWeight: "600", fontSize: "18px" }}>{item?.title}</h3>
                  <p style={{ margin: "6px 0" }}><b>Brand:</b> {item?.brand}</p>
                  <p style={{ margin: "6px 0" }}><b>Category:</b> {item?.category}</p>
                  <p style={{ margin: "6px 0", fontSize: "18px", color: "violet", fontWeight: "700" }}>
                 ${item?.price} </p>
                <div style={{display:"flex",justifyContent:"space-between"}}>
                   <button style={{background:"#1677ff",border:"none",borderRadius:"5px",padding:"6px  8px" ,color:"white"}}onClick={()=>handleAddCart(item)}>Add to cart</button>
                </div>

            </Card>
         ))}
        </div>
      )}
<Drawer
  title="Product Details"
  onClose={() => setIsProductPanelOpen(false)}
  open={isProductPanelOpen}
  footer={
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      <button onClick={handleEdit} style={{background:"skyblue",border:"none",borderRadius:"5px", padding:"6px",color:"black"}}>Edit</button>
      <Popconfirm
      title="Are you sure want to delete this product?"
      okText="Yes"
      cancelText="No"
      onConfirm={() => handleDelete(viewProductDetails)} >
      <button 
      style={{background:"red",border:"none",borderRadius:"5px",padding:"6px",color:"black"}}>Delete</button>
      </Popconfirm>
    </div>
  }
>
  {viewProductDetails && (
    <div style={{ fontFamily: "Arial" }}>
      <img
        src={viewProductDetails?.thumbnail}
        alt="thumbnail"
        style={{
          width: "100%",
          height: "300px",
          objectFit: "cover",
          borderRadius: "8px",
          background: "lightgrey",
        }}
      />
      <h2 style={{ marginTop: "15px" }}>{viewProductDetails?.title}</h2>
      <div
        style={{
          marginTop: "15px",
          padding: "15px",
          borderRadius: "10px",
          background: "#f8f9fa",
        }}
      >
        <h1 style={{ margin: 0 }}>${viewProductDetails?.price}</h1>

        <p style={{
            margin: "5px 0",
            color: "gray",
            textDecoration: "line-through",
          }}
        >
          ${viewProductDetails?.price + 10}
        </p>

        <div style={offerBadge}>Save 10%</div>

        <div style={{ marginTop: "10px", fontSize: "18px" }}>
          ⭐{viewProductDetails?.rating}
        </div>
      </div>
      <p>
        <b>Description:</b> {viewProductDetails?.description}
      </p>
      <div style={featuresGrid}>
        <div style={featureCard}>
          <b>Stock:</b>
          <p>{viewProductDetails?.stock || 0} units</p>
        </div>

        <div style={featureCard}>
          <b>Shipping:</b>
          <p>{viewProductDetails?.shippingInformation || "N/A"}</p>
        </div>

        <div style={featureCard}>
          <b>Warranty:</b>
          <p>{viewProductDetails?.warrantyInformation || "N/A"}</p>
        </div>

        <div style={featureCard}>
          <b>Return Policy:</b>
          <p>{viewProductDetails?.returnPolicy || "N/A"}</p>
        </div>
      </div>
      <h3 style={{ marginTop: "20px", fontWeight: "bold" }}>
        Technical details
      </h3>

      <div style={{ marginTop: "10px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0" }}>
          <span>SKU</span>
          <span>{viewProductDetails?.sku || "N/A"}</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0" }}>
          <span>Weight</span>
          <span>{viewProductDetails?.weight || 0} oz</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0" }}>
          <span>Dimensions</span>
          <span>
            {viewProductDetails?.dimensions
              ? `${viewProductDetails?.dimensions?.width} × ${viewProductDetails?.dimensions?.height} × ${viewProductDetails?.dimensions?.depth}`
              : "N/A"}
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0" }}>
          <span>Min Order</span>
          <span>{viewProductDetails?.minimumOrderQuantity || 1} units</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0" }}>
          <span>Barcode</span>
          <span>{viewProductDetails?.meta?.barcode || "N/A"}</span>
        </div>
      </div>
      <h3 style={{ marginBottom: "10px", fontWeight: "bold" }}>
        Reviews ({(viewProductDetails?.reviews || []).length})
      </h3>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {(viewProductDetails?.reviews || []).map((review, i) => (
          <div
            key={i}
            style={{
              padding: "15px",
              borderRadius: "10px",
              background: "#f1f3f5",
            }}
          >
            <h4>{review?.reviewerName || "Anonymous"}</h4>
            <p style={{ margin: "5px 0" }}>{review?.comment || "No comment"}</p>

            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: "14px", color: "gray" }}>
                {review?.date || "No date"}
              </span>

              <span style={{ color: "#ffb703", fontWeight: "bold" }}>
                {"★".repeat(review?.rating || 0)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )}
</Drawer>

 <Modal
        title={isEditMode?"Edit Product":"Add new Product"}
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={isEditMode?handleUpdateProduct:handleOk}
        onCancel={handleCancel}
        okText={isEditMode?"Save Changes":"Create Product"}
      >
     
      <Form
        form={form}
        layout="vertical"
         style={{
      background: "#F7EEDB",
      padding: "25px",
      borderRadius: "12px"
    }}
        >
       
        <Form.Item label="Product title" name="title" rules={[{required:true,message:"Please title is required!"}]}>
        <Input placeholder="Enter Product Title" style={{ backgroundColor: "#F7EEDB" }}></Input> 
       
        </Form.Item>
        
        <Form.Item label="Description" name="description" rules={[{required:true,message:"please description required"}]}>
          <textarea placeholder="please product description" rows={4}>
          </textarea>

        </Form.Item>
        <Form.Item label="Category" name="category"rules={[{required:true,message:"please choose category"}]} >
           <Select placeholder="Selected Category" 
           options={[
            {label:"beauty",value:"beauty"},
            {label:"fragrances",value:"fragrances"},
            {label:"furniture",value:"furniture"},
            {label:"groceries",value:"groceries"}
           ]}></Select>

        </Form.Item>
        <Form.Item label="Brand" name="brand"rules={[{required:true}]}>
          <Input placeholder="Enter Brand Name"></Input>

        </Form.Item>
        <Form.Item label="Product type" name="ProductType" rules={[{requried:true}]}>
           <Radio.Group>
             <Radio value="Premium Product<">Premium Product</Radio>
            <Radio value="Elite Product">Elite Product</Radio>
            <Radio value="Super Product">Super Product</Radio>
            </Radio.Group>

        </Form.Item>

        <Form.Item label="Features" name="features">
          <Input></Input>

        </Form.Item>
        <Form.Item label="Price & Stock">
          <div style={featuresGrid}>
            <Form.Item label="Price" name="price"> 
              <Input type="number"></Input>

            </Form.Item> 
             <Form.Item label="Stock" name="stock"> 
              <Input type="number"></Input>

            </Form.Item>
            <Form.Item label="Discount">
              <Input type="number"></Input>

            </Form.Item>
            <Form.Item label="Sku" name="sku">
              <Input></Input>
              </Form.Item>

            </div>
            </Form.Item>

            <Form.Item label="Thumbnail URL" name="thumbnail" rules={[{required:true}]}>
              <Input placeholder="https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp"></Input>
            </Form.Item>
            <Form.Item label="Images URLs">
            <Input placeholder="https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp"></Input>

            </Form.Item>

            <h3>Additional Information</h3>
             <Form.Item label="shipping Information">
                <Input placeholder="e.g shipping 3-5 days"></Input>

              </Form.Item>
               <Form.Item label="Warranty Information">
                <Input placeholder="1 year Warranty"></Input>

              </Form.Item>
               <Form.Item label="Return Policy">
                <Input placeholder="e.g 30 days return policy"></Input>

              </Form.Item>


          


      </Form>
</Modal>
  <Drawer
        title="Add to Cart"
        closable={{ 'aria-label': 'Close Button' }}
        onClose={()=>setIsAddCart(false)}
        open={isAddCart}
      >
        {cartItems.map((item, i) => (
  <div key={i} style={{
    display: "flex",
    alignItems: "center",
    gap: "15px",
    borderBottom: "1px solid #ccc",
    padding: "10px 0"
  }}>
    <img src={item.thumbnail} style={{ width: "60px", height: "60px", borderRadius: "8px", objectFit: "cover" }} />

    <div style={{ flexGrow: 1 }}>
      <h4 style={{ margin: 0 }}>{item.title}</h4>
      <p style={{ margin: 0 }}>Brand: {item.brand}</p>
      <p style={{ margin: 0 }}>Category: {item.category}</p>
      <p style={{ margin: 0, fontWeight: "600", color: "violet" }}>$ {item.price}</p>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "6px" }}>
        {item.quantity>1?(
        <button onClick={() => handleQuantityChange(item.id, "minus")} style={{ padding: "3px 8px" }}>−</button>):(<DeleteOutlined onClick={()=>handleDeleteCart(item)} style={{ color: "red", fontSize: "18px", cursor: "pointer"}} 
        />)
       }
        <span style={{ minWidth: "25px", textAlign: "center", fontWeight: "bold" }}>{item.quantity}</span>
        <button onClick={() => handleQuantityChange(item.id, "plus")} style={{ padding: "3px 8px" }}>+</button>
        <span style={{ fontWeight: "bold", color: "green" }}>$ {item.totalPrice}</span>
      </div>
    </div>
  </div>
))}
</Drawer>
</div>

  );
};

export default Header1;