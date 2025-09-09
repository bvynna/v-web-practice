function sumArray(nums) {
    let s = 0;
    for (var i = 0; i < nums.length; i++){
       s += nums[i]; 
    }
return(s);
}

function findMax(nums) {
    let maxx = nums[0];
    for (var i = 1; i < nums.length; i++){
        if (nums[i] > maxx){
            maxx = nums[i]
        }
    }
    return(maxx);

 }
   
  // Нужно преобразовать в:
  /**
  * {
  * "Electronics": [
  *   { "productName": "Laptop", "price": 1000 },
  *    { "productName": "Phone", "price": 500 }
  *  ],
  *  "Education": [
  *    { "productName": "Book", "price": 20 }
  *  ],
  *  "Office": [
  *    { "productName": "Pen", "price": 2 }
  *  ]
  * }
  **/
  
function groupByCategory(data) {
    const result = {};
    data.products.forEach(product => {
        const {category, name, price} = product;
        if(!result[category]){
            result[category] = [];
        }
        result[category].push({productName: name, price: price});
     });
     return result;
}
  
 
const nums = [1,2,3,4,5,6,7];
const result = {
    "products": [
      { "id": 1, "name": "Laptop", "category": "Electronics", "price": 1000 },
      { "id": 2, "name": "Book", "category": "Education", "price": 20 },
      { "id": 3, "name": "Phone", "category": "Electronics", "price": 500 },
      { "id": 4, "name": "Pen", "category": "Office", "price": 2 }
    ]
  };

console.log(sumArray(nums));
console.log(findMax(nums));
console.log(groupByCategory(result));