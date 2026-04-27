import React, { useEffect, useState } from 'react'
import Form from "./form"
// when export is not defauilt we have to give specifed data syntax:---
import { getData, deleteData, postData, putData } from "./api";
// These are API functions (CRUD operations)
import ProductList from "./productList"; 


function App() {
  // useffect is used for to get method when ever want intial data
  // with callback function
  // usesate() >>>>>> Hook is used for to store data intially from api
  // by pass through variable with function 
  // here we passing endpoint variable and function
  const [product, setProducts]= useState([])
  // setproduct is a function to update
  //  edit = check if we are editing or adding
  const [edit, setEdit] = useState(false);
  
  // openForm = show/hide form
  const [openForm, setopenForm] = useState(false);
  
  // initial form data when click on edit button  defaultly it will show
  const [initialForm, setForm] = useState({
    name: "",
    price: "",
    category: "",
  });
const [message, setMessage] = useState("");

  //  When page loads → get all products
  useEffect(() => {
    getProducts();
  }, []);
  // get products from api
  let getProducts = async()=>{
    let res= await getData();
    setProducts(res.data)
  }
  //  Delete product 
  let deleteProduct = async (id)=> {
  //  Ask user "Are you sure?"
  const confirmDelete = window.confirm("Are you sure you want to delete?");

  //  If user clicks Cancel → stop
  if (!confirmDelete) return;

  // If user clicks OK → delete
  await deleteData(id);

    getProducts()

  }
  // Add or update product
  let addProduct = async(product)=>{

    let data={
      name:product.name,
      price:product.price,
      category:product.category
    };
    if(edit){
      await putData(product.id, data);
    setMessage("Product Updated Successfully!");


    }
    else{
      await postData(data)
    setMessage(" Product Added Successfully!");
    

    }
getProducts();
setopenForm(false);
//  hide message after 2 seconds
  setTimeout(() => {
    setMessage("");
  }, 2000);




  };
  // edit product
  let editProduct = async (data) =>{
    // now edit the existing product from api (data means getting from api already existing data)
    setForm(data)
    // open form
    setopenForm(true)
    // now we can edit 
    setEdit(true)

  };
  // show empty form for adding data for add Button
  let showForm= ()=>{
    // open form
    setopenForm(true)
    // here we are passing to form empty
     setForm({
      name: "",
      price: "",
      category: "",
    }); 
    // edit false because of we are add only not edit
    setEdit(false)

  }
  // to close form 
  let clsoeForm = ()=>{
    setopenForm(false)
  };

   return (
    <div className="wrapper m-5 w-50">

      <h2 className="text-primary">CRUD Operations</h2>

      {/* ➕ Button to open form */}
      <button
        className="btn btn-primary"
        onClick={() => {
          showForm();
        }}
      >
        Add Product
      </button>
      {message && <p className="text-success">{message}</p>}


      {/* Show all products */}
      <ProductList
        products={product}
        deleteProduct={deleteProduct}
        editProduct={editProduct}
      ></ProductList>

      {/* Show form only if openForm = true */}
      {openForm && (
        <Form 
          close={clsoeForm} 
          data={initialForm} 
          add={addProduct}>
        </Form>
      )}

    </div>
  );
}

export default App

