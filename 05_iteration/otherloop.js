// for of

// ["", "", ""]
// [{}, {}, {}]

const arr = [1, 2, 3, 4, 5]

for (const val of arr) {
    // console.log(val);
    
}

const greeting = "hello world"
for (const greet of greeting) {
    // console.log(`each char is ${greet}`)
}
// map

const map = new Map()
map.set('IN', "India")
map.set('USA', "United State of America")
map.set('Fr', "France")

// console.log(map);

for (const [key, value] of map) {
    // console.log(key,':-', value);
}

// const myObject = {
//     'game1': 'NFS'
//     'game2': 'spiderman'
// }
// for (const [key, value] of myObject) {
//     console/log(key, ':-', value);
// }

// 