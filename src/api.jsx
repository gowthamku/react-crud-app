// here we are handling api calls for api calls 3 Quick ComparisonMethodTypeBest ForFetchNative Browser APIModern apps, zero dependencies.AxiosThird-party LibraryLarge apps, interceptors, auto-JSON.XHRLegacy Browser APIMaintaining very old code or IE support.KyTiny Wrapper
// Here we are goining to use axios method
import axios from "axios";
// if we are using same url means we can keep or store in one variable
const api_url=" http://localhost:3000/products"
// here product is a end point

//  GET DATA (Read)
// asy and await promise using
//  This function gets all products from backend
export async function getData() {

    //  axios.get = go to server and ask "give me data"
    // await = wait until data comes back
    return await axios.get(`${api_url}`);
}


//  POST DATA (Create),(after edit)
// This function sends new data to backend (add new product)
export async function postData(data) {

    // axios.post = send data to server
    //  data = what we are sending (like name, price)
    return await axios.post(api_url, data, {

        // headers tell server what type of data we are sending
        headers: {
            'Content-Type': 'application/json' //  we are sending JSON data
        }
    });
}


//  PUT DATA (Update),edit and post
//  This function updates existing product
export async function putData(id, data) {

    // `${url}/${id}` means:
    //  go to specific product using its id
    //  example: http://localhost:3000/products/1
    // “We use template literals ${} to dynamically construct URLs. In PUT and DELETE operations, we pass the id in the URL to target a specific resource.”
    return await axios.put(`${api_url}/${id}`, data, {

        //  again telling server we send JSON
        headers: {
            'Content-Type': 'application/json'
        }
    });
}


// DELETE DATA (Delete)
//  This function deletes a product
export async function deleteData(id) {

    //  axios.delete = tell server to remove data
    //  `${url}/${id}` = which product to delete
    return await axios.delete(`${api_url}/${id}`);
}