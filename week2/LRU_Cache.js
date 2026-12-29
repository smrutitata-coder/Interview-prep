function LRUCache(size){
    let cache = new Map()

    return{
        put(key, value){
            if(cache.size>= size){
                const leastRecentlyUsed = cache.keys().next().value
                cache.delete(leastRecentlyUsed)
            }
            if(cache.has(key)){
                cache.delete(key)
            }
            cache.set(key, value)

        },

        get(key){
            if(!cache.has(key)){
                return -1
            }
            if(cache.has(key)){
                const value = cache.get(key)
                cache.delete(key)
                cache.set(key, value)
                return value
            }

        }
    }
}

const cache = new LRUCache(2);

cache.put(1, "A");
cache.put(2, "B");

console.log(cache.get(1));       // "A"

cache.put(3, "C");  // removes key 2

console.log(cache.get(2));       // -1