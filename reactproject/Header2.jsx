import react,{useState,useEffect} from "react";
import axios from "axios";
import{Card,Drawer,Modal,Form,Input, message}from "antd";
import "./Header2.css";

const url="https://dummyjson.com/carts";
const Header2=()=>{
    const[form]=Form.useForm()
    const[cartDetails,setCartDetails]=useState([])
    const[viewMode,setViewMode]=useState("table")
    const[isDrawerOpen,setIsDrawerOpen]=useState(false);
    const[viewDetails,setViewDetails]=useState(null);
    const[isModalOpen,setIsModalOpen]=useState(false)
    const[isEdit,setIsEdit]=useState(false);

    const getCartDetails=async()=>{
        try{
            const result=await axios.get(url);
            const{carts=[]}=result.data||{}
            setCartDetails(carts);


        }
        catch(error){
            console.log("error are getCartDetails",error)

        }
    }
    useEffect(()=>{
        getCartDetails();
    },[])

    const handleAddCart=()=>{
        setIsModalOpen(true)

    }
    const handleSearch=()=>{

    }
    const handleTableClick=()=>{
        setViewMode("table")

    }
    const handleCardClick=()=>{
        setViewMode("cards");

    }
    const handleView=(cart)=>{
        setViewDetails(cart)
        setIsDrawerOpen(true);

    }
//    const handleDelete = () => {
//   setCartDetails((prev) =>
//     prev.map((cart) => ({
//       ...cart,
//       products: cart.products.filter(
//         (x)=> x?.id !== viewDetails.id
//       ),
//     }))
//   );

//   setIsDrawerOpen(false);
//   setViewDetails(null);
// };
   const handleDelete=()=>{
  setCartDetails((prev) =>{
    const newData=[...prev];

    newData.forEach((cart)=>{
      const index=cart.products.findIndex(
        (p)=>p.id===viewDetails.id
      );

      if(index!==-1){
        cart.products.splice(index, 1); 
      }
    });

    return newData;
  });

  setIsDrawerOpen(false);
  setViewDetails(null);
  message.success("cart delete successfully")
};

const handleOk = async () => {
  try {
    const values = await form.validateFields();

    const newproduct = {
      id: cartDetails.length + 1,
      products: [
        {
          id: Math.random(),
          title: values?.title || "",
          price: values?.price ?? 0,
          quantity: values?.quantity ?? 0,
          total: values?.total ?? 0,
          discountPercentage: values?.discountPercentage ?? 0,
          thumbnail: values?.thumbnail || ""
        }
      ]
    };

    setCartDetails((prev) => [...prev, newproduct]);
    form.resetFields();
    message.success("Added successfully");
    setIsModalOpen(false);
  } catch (error) {
    console.log("Validation Error: ", error);
  }
};

const handleCancel=()=>{
    setIsModalOpen(false)

}
const handleEdit=()=>{
    setIsEdit(true);
    setIsModalOpen(true);
    setIsDrawerOpen(false);
    setFieldV
}
const handleUpdate=(viewDetails)=>{
    setCartDetails((prev)=>{
        const updatedvalues=form.getFieldValue();
        const oldData=[...prev];
        oldData.forEach((cart)=>{
            const index=cart.products.findIndex((x)=>x?.id===viewDetails?.id)
            oldData[index]={
                ...oldData[index],
                ...updatedvalues
            }

        })
        return oldData;
       
    })



}




    return(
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
          <h1 style={{ margin: 0, fontSize: "24px" }}>Cart Management</h1>
          <p style={{ margin: "4px 0 0 0", color: "#555" }}>
            Manage your Cart catalog
          </p>
        </div>
         <button 
          onClick={handleAddCart}
          style={{
            backgroundColor: "#222427ff",
            color: "#fff",
            border: "none",
            padding: "10px 18px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "14px"
          }}
        >
        Add Cart 
        </button>
      </div>
     <div style={{display:"flex",gap:"8px"}} className="top-bar">
         <input type="text" onChange={handleSearch} style={{width:"600px",height:"20px"}} placeholder="search carts....."/>
         <button onClick={handleTableClick} className="btn switch-btn">
         Table
         </button>
         <button onClick={handleCardClick} className="btn switch-btn">
         Card</button>
     </div>
     {viewMode==="table" &&(
        <div className="table-container">
        <table cellPadding="10" className="cart-table">
           <thead>
            <tr>
                <th>Images</th>
                <th>Title</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>DiscountPer</th>
                <th>Actions</th>

            </tr>
           </thead>
           <tbody>
              {cartDetails?.length > 0 && cartDetails.map((cart, i) =>cart.products.map((item, j) => (
             <tr key={`${i}-${j}`}>
                 <td>
                    <img src={item.thumbnail} alt={item.title} width="70" />
                </td>
               <td>{item.title}</td>
               <td>{item.price}</td>
               <td>{item.quantity}</td>
              <td>{item.total}</td>
               <td>{item.discountPercentage}</td>
               <td  className="action-cell">{item.actions}
                <button className="view-btn"  onClick={()=>{handleView(item)}}>View</button>
               </td>
            </tr>
            ))
            )}
          </tbody>
       </table>
       </div>
    )}
    {viewMode==="cards"&&(
       <div style={{display:"flex",flexWrap:"wrap",gap:"50px",marginTop:"25px"}} className="card-container">
         {cartDetails?.length>0 && cartDetails.map((cart,i)=>cart.products.map((item,j)=>(
            <Card key={`${i}-${j}`}  className="product-card" >
                <img src={item.thumbnail} alt={item.title}  className="card-img"/>

                <h3 className="card-title">{item.title}</h3>
                <p className="card-text"><b>Price:</b>{item.price}</p>
                <p className="card-text"><b>Quantity:</b>{item.quantity}</p>
             
             
             </Card>
            )
            ))}
       </div>

    )}
    <Drawer
        title="Cart Details"
        closable={{ 'aria-label': 'Close Button' }}
        onClose={()=>setIsDrawerOpen(false)}
        open={isDrawerOpen}
         className="custom-drawer"
        footer={
            <div style={{display:"flex",justifyContent:"space-between"}} className="drawer-footer">
                <button  className="edit-btn" onClick={handleEdit}>Edit</button>
                <button className="delete-btn"onClick={()=>handleDelete(viewDetails)}>Delete</button>
            </div>

        }
      >
        {viewDetails &&(
            <div className="drawer-content">
            <img src={viewDetails?.thumbnail} alt="thumbnail" className="drawer-img"/>
            <h3><b>title:</b> {viewDetails.title}</h3>
            <h3><b>Price:</b> {viewDetails?.price}</h3>
            <h3><b>Quantity:</b> {viewDetails?.quantity}</h3>
            <h3><b>Total:</b> {viewDetails?.total}</h3>
            <h3><b>discountPer:</b> {viewDetails?.discountPercentage}</h3>
            <h3><b>disTotal:</b> {viewDetails?.discountedTotal}</h3>
            </div>
           

        )}
      </Drawer>
       <Modal
      
        title={isEdit?"Edit Cart":"Add Cart"}
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={isEdit? handleUpdate:handleOk}
        onCancel={handleCancel}
        okText={isEdit?"save changes":"create cart"}
      >
        <Form
        form={form}
        layout="vertical">
             <Form.Item label="Card title" name="title" rules={[{required:true,message:"please title fill"}]}>
                <Input placeholder="enter title"></Input>   


            </Form.Item>
             <Form.Item label="Cart price" name="price" rules={[{required:true,message:"please price fill"}]}>
                <Input placeholder="enter price"></Input>   


            </Form.Item>
             <Form.Item label="Cart quantity" name="quantity" rules={[{required:true,message:"please quantity fill"}]}>
                <Input placeholder="enter quantity"></Input>   


            </Form.Item>
             <Form.Item label="Cart total" name="total" rules={[{required:true,message:"please total fill"}]}>
                <Input placeholder="enter total"></Input>   


            </Form.Item>
             <Form.Item label="Cart discountPercentage" name="discountPercentage" rules={[{required:true,message:"please discountper fill"}]}>
                <Input placeholder="enterdiscountPercentage "></Input>   


            </Form.Item>
             <Form.Item label="Cart discountedTotal" name="discountedTotal" rules={[{required:true,message:"please distotal fill"}]}>
                <Input placeholder="enter  discountedTotal"></Input>   


            </Form.Item>
            <Form.Item label="Cart images" name="thumbnail" rules={[{required:true,message:"please thumbnail fill"}]}>
                <Input placeholder="enter  imagesURLs"></Input>   


            </Form.Item>

        </Form>

      </Modal>
    





      </div>

    )

}
export default Header2;