const nestedData = [2, [7, 8, [7]]];

/**
 * @param {Array} arr
 * @param {number} depth
 */
function customFlat(arr, depth = 1) {
  const result = [];

  for (const item of arr) {
    if (Array.isArray(item) && depth > 0) {
      result.push(...customFlat(item, depth - 1));
    } else {
      result.push(item);
    }
  }

  return result;
}

console.log(customFlat(nestedData, 1)); 
console.log(customFlat(nestedData, 2)); 
console.log(customFlat(nestedData, Infinity)); 

function flattenObj(obj, parentKey=""){
    let result = {}

    for(let key in obj){
        let newKey = parentKey ? parentKey + "." + key : key
        if(typeof obj[key] === 'object'){
            result = {...result, ...flattenObj(obj[key], newKey)}
        }else{
            result[newKey] = obj[key]
        }
    }

    return result
}


const obj = {
  name: 'Test',
  address: {
    pinCode: 'xyz'
  }
};

console.log(flattenObj(obj));
// { 'name': 'Test', 'address.pinCode': 'xyz' }


function groupBy(arr, key){
    let result = {}

    for(let i=0;i<arr.length;i++){
        const groupedKey = arr[i][key]
        if(result[groupedKey]){
            result[groupedKey].push(arr[i])
        }else{
            result[groupedKey] = [arr[i]]
        }
    }
    return result
}



const users = [
  { name: "A", role: "admin" },
  { name: "B", role: "user" },
  { name: "C", role: "admin" },
  { name: "D", role: "user" }
];

console.log(groupBy(users, "role"));