const fs = require("fs");
const path = require("path");

// fs.mkdir(path.join(__dirname, 'templetes'), err => {
//     if(err)  throw new Error()

//     console.log("Fles creted seccessfully");

// })

// fs.mkdir(path.join(__dirname, 'notes'), err =>{
//     if(err) throw new Error()

//     console.log('Folder was created seccessfully');

// })

fs.writeFile(
  path.join(__dirname, "notes", "text.txt"),
  "Node o'rganyabman",
  (err) => {
    if (err) throw new Error();

    console.log("File was created seccessfully");

    fs.appendFile(
      path.join(__dirname, "notes", "text.txt"),
      " va project qilyabman",
      (err) => {
        if (err) throw new Error();

        console.log("File was chenged seccessfully");

        fs.readFile(path.join(__dirname, "notes", "text.txt"), (err, data) => {
          if (err) throw new Error();

          console.log(Buffer.from(data).toString());
        });
      }
    );
  }
);

fs.readFile(path.join(__dirname, "notes", "text.txt"), (err, data) => {
  if (err) throw new Error();

  console.log(Buffer.from(data).toString());
});
