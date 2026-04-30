function get(src, path) {
    let arrPath = path.split('.')
    let current = src
    for (let i = 0; i < arrPath.length; i++){
        current = current?.[arrPath[i]]
    }
    return current
}
console.log(get({ nested: { key: 'value' } }, 'nx.nx'))