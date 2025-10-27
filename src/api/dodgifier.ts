// export const fetchDodgeyUrls = async () => {
//   const response = await fetch(`http://localhost:3939/show`);
//   return response.json();
// }
import axios from 'axios';

const url = import.meta.env.VITE_API_URL
console.log('url => ', url)

export async function fetchDodgeyUrls() {
    return await axios.get(`${url}/show`)
        .then(function(response){
            return response.data
        })
        .catch(function(error){
            throw new Error(`Response status: ${error.status}`);
        })

}

export async function registerDodgeyUrl(urlArg: string) {
    console.log(urlArg)
    return await axios.get(url)
        .then(function(response){
            console.log(response.data)
            return response.data
        })
        .catch(function(error){
            throw new Error(`Response status: ${error.status}`);
        })
}