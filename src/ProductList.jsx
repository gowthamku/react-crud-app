function ProductList({ products, deleteProduct, editProduct }) {
    //  products = list of all products
    //  deleteProduct = function to delete item
    // editProduct = function to edit item

    return (
        <table className='table m-3 '>

            {/*  TABLE HEADER */}
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th></th> {/*  for buttons */}
                </tr>
            </thead>


            {/*  TABLE BODY */}
            <tbody>
                {

                    // Loop through all products
                    products.map((data) => (

                        // Each row = one product
                        <tr key={data.id} >

                            {/*  Show product details */}
                            <td>{data.id}</td>
                            <td>{data.name}</td>
                            <td>{data.price}</td>
                            <td>{data.category}</td>

                            <td>

                                {/*  EDIT BUTTON */}
                                <button 
                                    className='btn btn-primary m-1' 
                                    onClick={() => editProduct(data)}
                                >
                                    Edit
                                </button>

                                {/*  DELETE BUTTON */}
                                <button 
                                    className="btn btn-danger m-1" 
                                    onClick={() => deleteProduct(data.id)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>
                    ))
                }
            </tbody>

        </table>
    )
};

export default ProductList;