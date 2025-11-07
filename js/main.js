let allProdact = document.getElementById("allProdact");
let searchAll = document.getElementById("searchAll");
let pagination = document.getElementById("pagination")
let saerch = "";
let activePage = 0;
let totol;

async function getGreeting() {
    try {
        let data = await fetch(`https://dummyjson.com/products?skip=${activePage}&limit=10&/search?q=${saerch}`);
        let allprodac = await data.json()
        console.log(allprodac);
        totol = allprodac.totol
        // yoyibolish
        allProdact.innerHTML = "";
        allprodac?.products.map((el) => {
            allProdact.innerHTML += `
            <div
        class="card max-w-[300px] w-full bg-white rounded-[15px] shadow-lg overflow-hidden hover:scale-[1.03] duration-300 cursor-pointer">
        <img class="w-full h-[180px] object-cover" src=${el.images[0]} alt="Country flag">

        <div class="p-[15px] space-y-[8px]">
            <h2 class="text-[20px] font-bold text-[#333]">${el.brand || el.category}</h2>
            <p class="text-[14px] text-[#555] line-clamp-2 leading-[20px]">
                ${el.description}
            </p>
            <div class="flex justify-between items-center pt-[5px]">
                <span class="text-[16px] font-semibold text-[#70C05B]">${el.price}</span>
                <button
                    class="bg-[#FF6633] text-white px-[12px] py-[6px] rounded-[6px] text-sm hover:bg-[#e55a28] duration-200">
                    View
                </button>
            </div>
        </div>
            `
        })


        
        let pages = Math.ceil(totol / 10)
        console.log(totol);
        
         console.log(pages);
         

        pagination.innerHTML = "";
        pagination.innerHTML += `
        <div class="inline-flex -space-x-px text-base h-10">
            <button
            onClick="prev()"
            class="flex cursor-pointer items-center justify-center px-4 h-10 leading-tight text-gray-600 bg-white border border-gray-300 hover:bg-blue-50 hover:text-blue-700 transition-all duration-200">
            Previous
               
            </button>

           <ul id="page" class="inline-flex -space-x-px text-base h-10">
            
           
            
           </ul>
            <button 
            onClick="next()"
            class="flex cursor-pointer items-center justify-center px-4 h-10 leading-tight text-gray-600 bg-white border border-gray-300 hover:bg-blue-50 hover:text-blue-700 transition-all duration-200">
              
                    Next
               
            </button>
        </div>
        `
        let page = document.getElementById("page")
        
        
        for(let i = 1; i <= pages; i++){
            console.log(i);
            
            page.innerHTML += `
            <li class=" cursor-pointer flex items-center justify-center px-4 h-10 leading-tight text-gray-600 bg-white border border-gray-300 hover:bg-blue-50 hover:text-blue-700 transition-all duration-200">
                    ${i}
                    
            </li>
            `
        }
    } catch (err) {
        console.log(err);

    }
}
getGreeting()


//**saerch str */
searchAll.addEventListener("input", (e) => {
    saerch = e.target.value;
    getGreeting()
})
//**saerch end */


//**posination atr */

function prev() {
    activePage -= 10;
    if(activePage < 0 ){
        activePage = 0
    }
    getGreeting()
}




function next(){
    activePage += 10;
    getGreeting()
}
//**posination end */

