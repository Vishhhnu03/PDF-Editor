const multer = require("multer");
const path = require("path");


const storage = multer.diskStorage({

    destination:(req,file,cb)=>{
        cb(null,"uploads/")
    },
    filename:(req,file,cb)=>{

        const uniqueName = Date.now() + "" + file.originalname;
        cb(null,uniqueName);

    }

});


// file filter

const fileFilter = (req,file,cb)=>{
    if (file.mimetype ==="application/pdf"){
        cb(null,true);
    }else{
        cb(new Error("only pdf files are allowed"),false);
    }
};


const upload = multer({
    storage: storage,
    fileFilter:fileFilter,
    limits:{
        fileSize: 10 * 1024 * 1024
    }
});

// console.log(req.file)


module.exports = upload;