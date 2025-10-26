// export const fetchDodgeyUrls = async () => {
//   const response = await fetch(`http://localhost:3939/show`);
//   return response.json();
// }

export async function fetchDodgeyUrls() {
  const url = "http://localhost:3939/show";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    return result
  } catch (error) {
    console.error(error.message);
  }
}