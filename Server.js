// //creating a server
// const http=require('http')
// const fs=require('fs')
// const server=http.createServer((req,res)=>{
//     fs.readFile('index.html',(err,data)=>{
//         if(err){
//             res.write('error is loading')
//         }  
//         else{
//             res.writeHead(200,{'content-type':'text/html'})
//             res.write(data)
//         }
//         res.end();
//     })
//     //res.write('<h1>Node</h2>');
//     // if(req.url=='/'){
//     //     res.write('home page')
//     // }
//     // else if(req.url=='/about'){
//     //      res.write('about page')
//     // }
//     //  else {
//     //     res.write('404 not found')
//     // }


// }); 
// server.listen(3000,()=>{
//     console.log("server is runniing at http://localhost:3000")
// })    

//file handling

// const fs=require('fs')
// fs.writeFile('output.txt','hello',(err)=>{
//     if(err)throw err;
//     console.log('file has been created')
// })

const http = require("http")
let data = []
http.createServer((req, res) => {
    if (req.method == 'POST') {
        let body = ''
        req.on('data', chunk => {
            body += chunk
        })
        req.on('end', () => {
            let finalDate = JSON.parse(body)
            data.push(finalDate)
            console.log(data)
            res.statusCode = 200
            res.end("data inserted")
        })
    }
    if (req.method == 'GET') {

        if (req.url === 'getStudentByrollnum') {

            let body = ''

            req.on('data', chunk => {

                body += chunk

            })

            req.on('end', () => {

                if (body) {

                    let finalData = JSON.parse(body)

                    if (finalData) {

                        if (finalData.rollnum) {

                            let result = data.find(s => s.rollnum === finalData.rollnum)

                            res.end(JSON.stringify(result || {}))

                            return

                        }



                    }

                }

                else {

                    res.end("no body")

                }

            })

        }

        else {

            res.end(JSON.stringify(data))

        }

    }
    if (req.method == 'DELETE') {
        let body = ''
        req.on('data', chunk => {
            body += chunk
        })
        req.on('end', () => {
            if (body) {
                let finalData = JSON.parse(body)
                if (finalData) {
                    data = data.filter(s => s.rollnum != finalData.rollnum)
                    res.end(JSON.stringify(data))
                    console.log(data)
                    return
                }
            }
        })
    }

    if (req.method == 'PUT') {

        let body = "";

        req.on('data', chunk => {
            body += chunk;
        })

        req.on("end", () => {
            let parsed = JSON.parse(body);
            let index = data.findIndex(s => s.rollNo === parsed.rollNo);
            data[index] = parsed;
            console.log(data);
            res.end("Data Updated")
        })
    }
}

).listen(3000)
