function memoize(fn){

    let cache = new Map()

    return function(...args){
        const key = JSON.stringify(args)

        if(cache.has(key)){
            console.log("from cache")
            const value = cache.get(key)
            return value
        }else{
             console.log("calculating....")
            const value = fn.apply(this, args)
             cache.set(key, value)
            return value
        }
       
    }
}


const sum = (a,b)=>a+b

const memo = memoize(sum)

console.log(memo(2,3))
console.log(memo(2,3))
console.log(memo(2,3))