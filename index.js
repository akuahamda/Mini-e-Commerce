//http://makeup-api.herokuapp.com/api/v1/products.json
// https://fakestoreapi.com/products

let addtoCart = [];
function myObject(obj) {
  //console.log(obj);
   addtoCart.push(obj)
    console.log(addtoCart)
}
axios
  .get("https://fakestoreapi.com/products")
  .then((result) => {
    console.log(result.data);
    let container = document.getElementById("motherdiv");

    return result.data.map((value) => {
      container.innerHTML += `
        <div class="p-3">
        <div class="w-40 h-40 overflow-hidden hover:scale-110 transition-transform duration-300 rounded-lg">
        <img src="${value.image}">
        </div>
            
            <p class="font-bold truncate">${value.title}</p>
            <p class="font-bold">GHC${value.price}</p>
            <button id="btn"  class="bg-black text-white p-1 w-full rounded-md my-2">+ Add to cart</button>

        </div>
      `;
      let myBtn = document.getElementById("btn")
      myBtn.addEventListener("click",()=>myObject(value))
    }

  );
  })
  .catch((error) => {
    console.log(error);
  });
