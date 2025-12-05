//reference image for me

let img;

/*function preload() {
  img = loadImage("Screenshot 2025-09-04 225906.png");
}*/

//Since the photoshop image creates a grid,

let rows = 15;

let columns = 16;
//declaring variables globally so we an use em in our scopes
let cellWidth;
let cellHeight;
let controlPointX;
let controlPointY;
let x, y;

function setup() {
  createCanvas(500, 500);
  fill("#1b5301");
  background(width, height);
  rect(0, 0, width, height);

  cellWidth = width / columns;
  cellHeight = height / rows; //for loops, to handle the rows and columns. rows are iterate until 15, because there are 15 rows. columns are to iterate until 16, because there are 16 columns

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < columns; j++) {
      //whenever j is even, do this

      stroke("#a5de6b");
      noFill();
      let x = j * cellWidth;
      let y = i * cellHeight;

      let startX = x;
      let startY = y + cellHeight / 2;

      // End Anchor (middle-right of the cell)
      let endX = x + cellWidth;
      let endY = y + cellHeight / 2;
      let peakX, peakY;
      let control1X, control1Y, control2X, control2Y;
      let control3X, control3Y, control4X, control4Y;

      /* // Control Points (randomly in the top half of the cell)
  let control1X = random(x, x + cellWidth / 4);
  let control1Y = random(y, y + cellHeight);

// Control Point 2 (also randomly in the top half)
  let control2X = random(x + cellWidth/4, peakX);
  let control2Y = random(y + cellHeight / 4, peakY);


let control3X = random(peakX,  peakX + cellWidth/4);
let control3Y = random(peakY, peakY + cellWidth/4);

let control4X = random(peakX + cellWidth/4, endX);
let control4Y = random(peakY + cellHeight, endY);

  controlPointX = random(x, x + cellWidth);
  controlPointY = random(y, y + cellHeight);*/

      if (j % 2 === 0) {
        peakY = y; // Peak is at the top
        peakX = x + cellWidth / 2;
        control1Y = random(y, startY); // Y-coords are in the top half
        control2Y = random(y, startY);

        control4Y = random(y, startY);
        control1X = random(startX, x + cellWidth / 4);
        control2X = random(x + cellWidth / 4, peakX);
        let distanceX = peakX - control2X;
        let distanceY = peakY - control2Y;
        control3Y = control3Y = peakY + distanceY;
        control3X = control3X = peakX + distanceX;
        control4X = random(peakX + cellWidth / 4, endX);
      } else if (j % 2 != 0) {
        peakY = y + cellHeight; // Peak is at the bottom
        peakX = x + cellWidth / 2;
        control1Y = random(startY, peakY);
        control2Y = random(startY, peakY);

        control4Y = random(startY, peakY);

        control1X = random(startX, x + cellWidth / 4);
        control2X = random(x + cellWidth / 4, peakX);
        let distanceX = peakX - control2X;
        let distanceY = peakY - control2Y;
        control3Y = peakY + distanceY;
        control3X = control3X = peakX + distanceX;
        control4X = random(peakX + cellWidth / 4, endX);
      }

      //REMINDER, this is only for one cell and it iterates through the grid.
      beginShape();
      vertex(startX, startY);
      bezierVertex(control1X, control1Y, control2X, control2Y, peakX, peakY);
      bezierVertex(control3X, control3Y, control4X, control4Y, endX, endY);
      endShape();
    }
  }

  /*if (MousePressed) {
   location.reload();
  }*/
}
function draw() {
  //reference image to be semi-transparent and serve as a reference.
  /*
  image(img, 0, 0, width, height); 

  fill(255, 255, 255, 125);               

  rect(0, 0, width, height);   
   
  //colour of rectangle
  fill("#1b5301");
  background(width, height);
  rect(0,0,width,height);*/
}
