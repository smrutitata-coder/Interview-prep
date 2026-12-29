
function myStringify(obj){
    if(obj === null) return "null"

    if(typeof obj === 'string'){
        return `"${obj}"`
    }

    if(typeof obj === 'number' || typeof obj === 'boolean'){
        return String(obj)
    }

    if(Array.isArray(obj)){
        let result = []
        for(let i =0;i<obj.length;i++){
            result = [...result, myStringify(obj[i])]
        }

        return `[${result.join(",")}]`
    }

    if(typeof obj === 'object'){
        let result=[]
        for(let key in obj){
            result = [...result, `"${key}" : ${myStringify(obj[key])}`]
        }

        return `{${result.join(",")}}`
    }
}
console.log(myStringify("hello"));  // "hello"
console.log(myStringify(42));       // 42
console.log(myStringify(true));     // true
console.log(myStringify(null));     // null

console.log(myStringify(["React", 1, null, true]));
// ["React",1,null,true]

console.log(myStringify([["a"], ["b", 2]]));
// [["a"],["b",2]]

console.log(myStringify({ a: 1, b: "hi" }));
// {"a":1,"b":"hi"}

console.log(myStringify({ x: { y: [1, null] }, z: true }));
// {"x":{"y":[1,null]},"z":true}
