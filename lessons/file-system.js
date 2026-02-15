const fs  = require('fs');
const path = require('path');

// fs.mkdirSync(path.join(__dirname, 'dir','dir2','dir3'), { recursive: true } ); // синхронный способ создания папки

// console.log('Начало создания папки');


// fs.mkdir(path.resolve(__dirname, 'dir'), (err) => {
//     if(err) {
//         console.log(err);
//         return;
//     }

//     console.log('Папка успешно создана');

// })

// console.log('Конец создания папки');

// fs.rmdir(path.resolve(__dirname, 'dir'), (err) => {
//     if(err) {
//         console.log(err);
//         return;
//     }});

// fs.writeFile(path.resolve(__dirname, 'test.txt'),'test data', (err) =>{

//     if(err) {
//         throw err;
//     }
//     console.log('Файл был успешно создан');

// });

const writeFileAsync = async (filePath, data) => {

    return new Promise((resolve, reject) => fs.writeFile(path.resolve(filePath), data, (err) =>{
        if(err) {
            reject(err);
        }
        resolve('Файл был успешно создан');
    }));
}