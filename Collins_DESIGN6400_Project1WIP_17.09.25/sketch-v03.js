let rows = 15;
let columns = 16;
let cellWidth;
let cellHeight;
let controlPointX;
let controlPointY;
let x, y;

function setup() {
    createCanvas(500, 500);
  fill("#1b5301");
  //background(width, height);
  rect(0, 0, width, height);

  cellWidth = width / columns;
  cellHeight = height / rows; //for loops, to handle the rows and columns. rows are iterate until 15, because there are 15 rows. columns are to iterate until 16, because there are 16 columns



    // Control Points (randomly in the top half of the cell)



  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < columns; j++) {

      
      //whenever j is even, do this

      stroke("#a5de6b");
      noFill();
      let x = j * cellWidth;
      let y = i * cellHeight;

      let startX = x;
      let startY = y + cellHeight / 2;
       // let control1X = random(x, x + cellWidth / 4);
 // let control1Y = random(y, y + cellHeight);
   
// Control Point 2 (also randomly in the top half)


      // End Anchor (middle-right of the cell)
      let endX = x + cellWidth;
      let endY = y + cellHeight / 2;
       peakY = y; // Peak is at the top
        peakX = x + cellWidth / 2;
      
       //   let control2X = random(x + cellWidth/4, peakX);
  //let control2Y = random(y + cellHeight / 4, peakY);


let control3X = random(peakX,  peakX + cellWidth/4);
let control3Y = random(peakY, peakY + cellWidth/4);

let control4X = random(peakX + cellWidth/4, endX);
let control4Y = random(peakY + cellHeight, endY);

  controlPointX = random(x, x + cellWidth);
  controlPointY = random(y, y + cellHeight);

  // Mirror across vertical line at peakX
let control1X = peakX - (control4X - peakX);  
let control1Y = control4Y; // keep same Y, or mirror later if needed

let control2X = peakX - (control3X - peakX);  
let control2Y = control3Y;


   if (j % 2 === 0) {
        peakY = y; // Peak is at the top
        peakX = x + cellWidth / 2;
        control1Y = random(y, startY); // Y-coords are in the top half
        control2Y = random(y, startY);

        control4Y = random(y, startY);
        control1X = random(startX, x + cellWidth / 4);
        control2X = random(x + cellWidth / 4, peakX);
       control3X = peakX + (peakX - control2X);
        control3Y = peakY + (peakY - control2Y);
        control4X = random(peakX + cellWidth / 4, endX);
      } 



        beginShape();
    curveVertex(startX, startY);   // First "handle" (acts like padding)
curveVertex(startX, startY);   // Repeat start point so curve begins here

curveVertex(control1X, control1Y);
curveVertex(control2X, control2Y);

curveVertex(peakX, peakY);
curveVertex(control3X, control3Y);
curveVertex(control4X, control4Y);

curveVertex(endX, endY);       // Real end
curveVertex(endX, endY);
      endShape();
       }}

}

function draw() {
  // Your existing draw code (which seems to be empty)
}