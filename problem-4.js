
 

/** Problem 04 - (Delete / Store) */

var fileName = [
    "result.pdf",
    "data.docx",
    "pdfData.jpg",
    "#exp.mp4",
    "docx.txt",
    "docx.xpdf",
    "slipdf.txt"
];
for(var  fileName of fileName)
    if (fileName[0] === '#' || fileName.endsWith('.pdf') || fileName.endsWith('.docx')) {
        console.log("Store");
    } else {
        console.log("Delete");
    }
