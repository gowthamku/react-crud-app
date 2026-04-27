import { useState } from "react";

function Form(props) {

    //  product = form data (name, price, category)
    // props.data comes from parent (App.js)
    const [product, setProduct] = useState(props.data);

    //  submitted = check if user clicked submit
    const [sumitted, setSubmitted] = useState(false)


    //  When user types or selects → update form data
    let changeFormData = (event) => {

        //  get input name and value
        const { name, value } = event.target;

        //  update only changed field (keep others same)
        setProduct({ ...product, [name]: value })
    }


    return (
        <div className="form-overlay">

            <form>

                 {/* NAME FIELD */}
                <div className="form-group">
                    <label>Name:</label>

                    <input 
                        className="form-control mt-2" 
                        value={product.name} 
                        type="text" 
                        name="name" 
                        placeholder="Enter Name"
                        onChange={changeFormData} 
                    />

                    {/*  Validation */}
                    {
                        sumitted && product.name.length < 5 && 
                        <span className="text-danger">
                            Product name must be 5 characters
                        </span>
                    }

                </div>


                {/*  PRICE FIELD */}
                <div className="form-group">
                    <label>Price:</label>

                    <input 
                        className="form-control mt-2"
                        value={product.price}
                        onChange={changeFormData}
                        type="number" 
                        name="price" 
                        placeholder="Enter Price" 
                    />

                    {/* Validation */}
                    {
                        sumitted && product.price === "" && 
                        <span className="text-danger">
                            Product Price required
                        </span>
                    }
                </div>


                {/*  CATEGORY FIELD */}
                <div className="form-group">
                    <label>Category:</label>

                    <select 
                        className="form-control mt-2" 
                        name="category"
                        value={product.category}
                        onChange={changeFormData}
                    >

                        <option value='-1'></option>
                        <option value={'mobiles'}>Mobiles</option>
                        <option value={'laptops'}>Laptops</option>
                        <option value={'tv'}>TV's</option>

                    </select>

                    {/*  Validation */}
                    {
                        sumitted && product.category === "" && 
                        <span className="text-danger">
                            Product category required
                        </span>
                    }

                </div>


                {/* SUBMIT BUTTON */}
                <button 
                    className="btn btn-primary float-end"

                    onClick={(e) => {

                        setSubmitted(true) //  user clicked submit

                        e.preventDefault(); //  stop page refresh

                        //  check all fields filled
                        if (!!product.name && !!product.price && !!product.category) {

                            props.add(product) 
                            //  send data to parent (App.js)
                        }
                    }}
                >
                    Send
                </button>


                {/*  CANCEL BUTTON */}
                <button 
                    className="btn btn-danger float-end"

                    onClick={(e) => {

                        e.preventDefault(); //  stop refresh

                        props.close() 
                        //  close form
                    }}
                >
                    Cancel
                </button>

            </form>

        </div>
    )
}

export default Form