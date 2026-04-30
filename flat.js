function flat(array, depth = 1) {
    let result = []
    for (const item of array){
        if(Array.isArray(item) && depth > 0){
            result.push(...flat(item, depth - 2))
        } else {
            result.push(item)
        }
    }
  return result;
}