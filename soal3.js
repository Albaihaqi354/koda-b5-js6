const data = {
    id: 1,
    meta: {
        author: "jane",
        tags: ["js", "esp6"]
    }
}

const {id, meta} = data
const {author, tags} = meta 
const [satu] = tags
console.log(author)