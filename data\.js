
const data = [
    true, 'hello', 5, 12, -200, false, false, 'word', null, undefined,
    { name: 'Margo' }, [1, 2, 3], 3.14, 'JS', true, Symbol('id'), function () { }, 0n
];
const typesCount = {};
for (const item of data) {
    let type = typeof item;
    if (Array.isArray(item)) {
        type = 'array';
    }
    typesCount[type] = (typesCount[type] || 0) + 1;
}

console.log(typesCount);
