//sketch.js
//├── WelcomeScreen
//├── Verification
//│   ├── TextCaptcha
//│   ├── ImageCaptcha
//│   ├── MemoryRecognition
//│   └── HumanIntuition
//│
//├── MemoryPrompt
//│
//└── Exhibition
//    ├── Artwork
//    └── VideoLayer

let welcomeScreen;
let verification;
let memoryPrompt;
let exhibition;

let currentPage = "welcome";

async function setup() {
  createCanvas(1000, 700);

  welcomeScreen = new WelcomeScreen();
  verification = new Verification();
  memoryPrompt = new MemoryPrompt();
  exhibition = new Exhibition();
  await verification.loadImages();
  await exhibition.loadImages();
  console.log("All images loaded!");
}

function draw() {
  background(248);

  if (currentPage === "welcome") {
    welcomeScreen.display();
  }

  else if (currentPage === "verification") {
    verification.display();
  }

  else if (currentPage === "memory") {
    memoryPrompt.display();
  }

  else if (currentPage === "exhibition") {
    exhibition.display();
  }
}

function mousePressed() {

  if (currentPage === "welcome") {
    welcomeScreen.mousePressed();
  }

  else if (currentPage === "verification") {
    verification.mousePressed();
  }

  else if (currentPage === "memory") {
    memoryPrompt.mousePressed();
  }

  else if (currentPage === "exhibition") {
    exhibition.mousePressed();
  }
}

function keyPressed() {
  console.log("Key pressed:", keyCode);
  if (currentPage === "verification") {
    verification.keyPressed();
  }
}

function mouseDragged() {

  if (currentPage === "verification") {
    verification.mouseDragged();
  }
}
// ===================================
// WELCOME SCREEN
// ===================================

class WelcomeScreen {

   constructor() {
     this.buttonX = 400;
     this.buttonY = 490;
     this.buttonW = 200;
     this.buttonH = 55;
  }

  display() {

    background(248);

    // Small exhibition label
    textAlign(CENTER, CENTER);
    noStroke();

    fill(145);
    textSize(22);
    text(
      "Welcome to an exhibition from 2026",
      500, 205
    );

    // Main title
    fill(35);
    textSize(58);
    textStyle(NORMAL);

    text(
      "DEAR FUTURE",
      500, 275
    );

    // Subtitle
    fill(35);
    textSize(27);

    text(
      "an archive of individuality",
      500, 335
    );

    // Divider
    stroke(205);
    strokeWeight(1);
    line(350, 375, 650, 375);

    // Introduction
    noStroke();
    fill(114,178,208);
    textSize(30);

    text(
      "❄",
      500, 425
    );

    // Enter button
    let hovering =
      mouseX > this.buttonX &&
      mouseX < this.buttonX + this.buttonW &&
      mouseY > this.buttonY &&
      mouseY < this.buttonY + this.buttonH;

    if (hovering) {
      fill(65);
    } else {
      fill(35);
    }

    noStroke();

    rect(
      this.buttonX,
      this.buttonY,
      this.buttonW,
      this.buttonH,
      2
    );

    fill(255);
    textSize(14);

    text(
      "ENTER",
      500, this.buttonY + this.buttonH / 2
    );


  }


  mousePressed() {

      if (
        mouseX > this.buttonX &&
        mouseX < this.buttonX + this.buttonW &&
        mouseY > this.buttonY &&
        mouseY < this.buttonY + this.buttonH
      ) {

        verification.start();
        currentPage = "verification";

      }

}
}


// ===================================
// MEMORY PROMPT
// ===================================

class MemoryPrompt {

  constructor() {
    this.memoryInput = "";
    this.state = "idle";
    this.successStart = 0;
    this.successDuration = 5000;

    this.inputBox = createElement("textarea");

    this.inputBox.attribute(
      "placeholder",
      "Write a random memory or experience..."
    );

    this.inputBox.position(1020, 450);
    this.inputBox.size(600, 150);

    this.inputBox.style("font-size", "16px");
    this.inputBox.style("padding", "12px");
    this.inputBox.style("resize", "none");
    this.inputBox.style("box-sizing", "border-box");
    this.inputBox.style("border", "1px solid #aaa");

    this.inputBox.hide();
  }

  display() {
    background(248);

    if (this.state === "success") {
      this.inputBox.hide();
      this.displaySuccess();
      return;
    }

    this.inputBox.show();
    this.displayPrompt();
  }
  
  displayPrompt() {

    textAlign(CENTER, CENTER);
    noStroke();
    fill(40);

    textSize(20);
    fill(110);
    text(
      "Share a random memory or experience.\nPlease be serious. This will be collected into the archive of individuality.",
      500, 195
    );

    this.drawButton("VERIFY", 425, 460, 150, 45);
  }

  drawButton(label, x, y, w, h) {
    fill(40);
    noStroke();
    rect(x, y, w, h, 5);

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(15);
    text(label, x + w / 2, y + h / 2);
  }

  mousePressed() {
    if (this.state !== "idle") return;

    if (
      mouseX > 425 && mouseX < 575 &&
      mouseY > 460 && mouseY < 505
    ) {
      this.memoryInput = this.inputBox.value();

      if (this.memoryInput.trim().length > 0) {
        this.state = "success";
        this.successStart = millis();
        this.inputBox.hide();
      }
    }
  }

  displaySuccess() {
    background(248);

    textAlign(CENTER, CENTER);
    noStroke();

    fill(40);
    textSize(30);
    text("Verification successful.", 
         500, 300
      );

    fill(40);
    textSize(25);
    text("Your information has been collected into the archive of individuality.",
        500,350
      );

    fill(110);
    textSize(17);
    text(
      "You may enter the exhibition.",
      500, 400
    );

    if (millis() - this.successStart > this.successDuration) {
      currentPage = "exhibition";
    }
  }
}


// ===================================
// EXHIBITION
// ===================================



class Exhibition {

  constructor() {

    // Artwork image names
    this.imageNames = [
      "chanel.jpg",
      "chicken.jpg",
      "huizhang.jpg",
      "lashes.jpg",
      "nyushanghai.jpg",
      "oushudan.jpg",
      "pencil.jpg",
      "shijin.jpg",
      "spoon.jpg",
      "yaxian.jpg"
    ];

    this.images = [];
    this.imageTexts = [
      "A perfume sample from a talkative person\nShe received it as a gift when buying a lipstick.\n[2025.7]", // chanel
      "A wooden piece in the shape of a rooster from a mysterious person\nShe created it while learning laser cutting in her Interaction Lab class.\n[2026.9]", // chicken
      "A badge reading 'Senior Stress-Resistance Expert' from a humorous person\nA mysterious person secretly replaced this person's original item with this badge in the time capsule.\n[2026.11]", // huizhang
      "A box of false eyelashes from a mysterious person\nShe bought it for her Halloween costume.\n[2026.10]", // lashes
      "A fan from an energetic person\nShe received it as a promotional giveaway during the NYU Abu Dhabi study-away activity.\n[2026.11]", // nyushanghai
      "A hand cream sample from an adorable person\nShe received it as a gift when buying hand cream for friends as back-to-school presents.\n[2026.8]", // oushudan
      "A lead refill from a reliable person\nShe received it from her father, who bought it in Japan\n[2022.5]", // pencil
      "A packet of wet wipes from a person who is good at dancing\nShe received it from her mother when she left home to study.\n[2026.8]", // shijin
      "A disposable spoon wrapper from a person who is good at cooking\nHe just randomly selected it to include in the time capsule.\n[2026.11]", // spoon
      "A pack of dental floss from a spontaneous person\nShe received it from her mother when she left home to study.\n[2026.8]"  // yaxian
    ];
    // Selected image
    this.selectedImage = -1;
    this.showEnding = false;
    // Image positions and sizes
    // x and y represent the center of each image
    this.positions = [
      { x: 120, y: 155, w: 145, h: 150 },
      { x: 330, y: 130, w: 155, h: 145 },
      { x: 550, y: 165, w: 165, h: 145 },
      { x: 790, y: 135, w: 145, h: 150 },
      { x: 900, y: 320, w: 130, h: 145 },

      { x: 145, y: 440, w: 155, h: 145 },
      { x: 365, y: 390, w: 175, h: 150 },
      { x: 590, y: 455, w: 145, h: 145 },
      { x: 790, y: 515, w: 155, h: 145 },
      { x: 500, y: 590, w: 145, h: 120 }
    ];

    this.exitButton = {
      x: 820,
      y: 640,
      w: 140,
      h: 35
    };
  }


  // Load all images
  loadImages() {
    return Promise.all(
      this.imageNames.map(name =>
        loadImage("image/" + name)
      )
    ).then(loadedImages => {

      this.images = loadedImages;

      let index = 0;

      const processNext = () => {

        if (index >= this.images.length) {
          console.log("All artwork images loaded!");
          return;
        }

        let img = this.images[index];

        this.removeWhiteBackground(img, () => {
          index++;
          processNext();
        });

      };

      processNext();

    });
  }


  // Remove white background
  removeWhiteBackground(img, onComplete) {
    img.loadPixels();

    let w = img.width;
    let h = img.height;
    let pixelData = img.pixels;

    let visited = new Uint8Array(w * h);
    let queue = [];
    let head = 0;

    function isWhite(index) {
      let i = index * 4;

      return (
        pixelData[i] > 235 &&
        pixelData[i + 1] > 235 &&
        pixelData[i + 2] > 235
      );
    }

    function addPixel(x, y) {
      if (x < 0 || x >= w || y < 0 || y >= h) {
        return;
      }

      let index = y * w + x;

      if (visited[index]) return;

      visited[index] = 1;

      if (isWhite(index)) {
        queue.push(index);
      }
    }

  // Start from image edges
    for (let x = 0; x < w; x++) {
      addPixel(x, 0);
      addPixel(x, h - 1);
    }

    for (let y = 0; y < h; y++) {
      addPixel(0, y);
      addPixel(w - 1, y);
    }

  // Process a small batch each time
    function processBatch() {
      let count = 0;
      let batchSize = 3000;

      while (head < queue.length && count < batchSize) {
        let index = queue[head++];

        let x = index % w;
        let y = Math.floor(index / w);

        pixelData[index * 4 + 3] = 0;

        addPixel(x + 1, y);
        addPixel(x - 1, y);
        addPixel(x, y + 1);
        addPixel(x, y - 1);

        count++;
      }

      if (head < queue.length) {
        setTimeout(processBatch, 0);
      } else {
        img.updatePixels();

        if (onComplete) {
          onComplete();
        }
      }
  }

    processBatch();
  }


  // Display exhibition
  display() {

  // Show final black screen
    if (this.showEnding) {
      this.displayEnding();
      return;
    }

    background(248);

    if (this.selectedImage === -1) {
      this.displayGallery();
    } else {
      this.displayGallery();

      fill(0, 160);
      noStroke();
      rect(0, 0, width, height);

      this.displaySelectedImage();
    }

  // Small arrow button in the bottom-right corner
    let arrowX = width - 45;
    let arrowY = height - 45;

    let hovering = dist(mouseX, mouseY, arrowX, arrowY) < 22;

    noStroke();

    if (hovering) {
      fill(40);
    } else {
      fill(90);
    }

    circle(arrowX, arrowY, 38);

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(22);
    text("→", arrowX, arrowY - 1);
  }

  getImageRect(img, centerX, centerY, maxW, maxH) {

    let scaleFactor = Math.min(
      maxW / img.width,
      maxH / img.height
    );

    let displayW = img.width * scaleFactor;
    let displayH = img.height * scaleFactor;

    return {
      x: centerX - displayW / 2,
      y: centerY - displayH / 2,
      w: displayW,
      h: displayH
    };
  }

  // Display all ten images simultaneously
  displayGallery() {

    for (let i = 0; i < this.images.length; i++) {

      let img = this.images[i];
      let pos = this.positions[i];

      let rectInfo = this.getImageRect(
        img,
        pos.x,
        pos.y,
        pos.w,
        pos.h
      );

      image(
        img,
        rectInfo.x,
        rectInfo.y,
        rectInfo.w,
        rectInfo.h
      );
    }
  }


  // Display enlarged selected image
  displaySelectedImage() {
    let img = this.images[this.selectedImage];

  // Calculate enlarged image size
    let maxW = 650;
    let maxH = 450;

    let scaleFactor = Math.min(
      maxW / img.width,
      maxH / img.height
    );

    let displayW = img.width * scaleFactor;
    let displayH = img.height * scaleFactor;

  // Display image in the center
    let imageX = (width - displayW) / 2;
    let imageY = (height - displayH) / 2 - 35;

    image(img, imageX, imageY, displayW, displayH);

  // Small caption below the image
    fill(255);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(20);
    textStyle(NORMAL);

    text(
      this.imageTexts[this.selectedImage],
      width / 2,
      imageY + displayH + 30
    );

  // Close button
    fill(255);
    circle(width - 55, 55, 42);

    fill(30);
    textSize(24);
    text("×", width - 55, 55);
  }

  displayEnding() {
    background(0);

    fill(255);
    noStroke();

    textAlign(CENTER, CENTER);
    textSize(23);
    textStyle(NORMAL);

    text(
      "The future may imitate what we do, but it can never replace who we are.",
      width / 2,
      height / 2
    );
  }

  // Mouse interaction
  mousePressed() {

    let arrowX = width - 45;
    let arrowY = height - 45;

    if (dist(mouseX, mouseY, arrowX, arrowY) < 22) {
      this.selectedImage = -1;
      this.showEnding = true;
      return;
    }
    
    // If an image is already open
    if (this.selectedImage !== -1) {

      // Click close button
      if (
        dist(mouseX, mouseY, width - 55, 55) < 25
      ) {
        this.selectedImage = -1;
      }

      return;
    }


    // Check which image was clicked
    for (let i = 0; i < this.images.length; i++) {

      let img = this.images[i];
      let pos = this.positions[i];

      let rectInfo = this.getImageRect(
        img,
        pos.x,
        pos.y,
        pos.w,
        pos.h
      );

      if (
        mouseX > rectInfo.x &&
        mouseX < rectInfo.x + rectInfo.w &&
        mouseY > rectInfo.y &&
        mouseY < rectInfo.y + rectInfo.h
      ) {

        this.selectedImage = i;
        break;
      }
    }
  }

}






// ===================================
// VERIFICATION CLASS
// ===================================

class Verification {

  constructor() {

    this.round = 1;
    this.state = "idle";
    this.nextRound = 1;
    // Images
    this.textImage = null;
    this.captchaImages = [];
    this.robotImages = [];
    this.notRobotImage = null;

    // Round 1
    this.captchaInput = "";
    this.inputActive = false;

    // Round 2
    this.selectedImages = [];

    // Round 3
    this.robotClicked = false;

    // Round 4
    this.drawingLayer = createGraphics(800,500);
    this.brushSize = 5;
    

    // Failure
    this.failureStart = 0;
    this.failureDuration = 200;
    this.nextAction = "";
  }


  // =================================
  // LOAD IMAGES
  // =================================

  async loadImages() {

    this.textImage = await loadImage("image/textcaptcha.png");
    console.log("Text image:", this.textImage);
    this.captchaImages = await Promise.all(
      [1, 2, 3, 4, 5, 6, 7, 8, 9].map(
        n => loadImage("image/" + n + ".jpg")
      )
    );

    this.robotImages = await Promise.all(
      [1, 2, 3, 4, 5, 6, 7, 8].map(
        n => loadImage("image/robot" + n + ".jpg")
      )
    );

    this.notRobotImage = await loadImage(
      "image/notrobot.jpg"
    );

    this.drawingLayer = createGraphics(width, height);
    this.drawingLayer.clear();
  }


  // =================================
  // START VERIFICATION
  // =================================

  start() {

    this.openRound(this.nextRound);
  }


  openRound(round) {

    this.round = round;
    this.state = "active";

    if (round === 1) {
      this.captchaInput = "";
      this.inputActive = false;
    }

    if (round === 2) {
      this.selectedImages = [];
    }

    if (round === 3) {
      this.robotClicked = false;
    }

    if (round === 4) {
      this.drawingLayer.clear();
    }
  }


  // =================================
  // DISPLAY
  // =================================

  display() {

    background(248);

    if (this.state === "failure") {
      this.displayFailure();
      return;
    }

    if (this.round === 1) {
      this.displayTextCaptcha();
    }

    else if (this.round === 2) {
      this.displayImageCaptcha();
    }

    else if (this.round === 3) {
      this.displayRound3();
    }

    else if (this.round === 4) {
      this.displayDrawing();
    }
  }


  // =================================
  // HEADER AND BUTTON
  // =================================

  drawHeader(message) {

    fill(35);
    noStroke();

    textAlign(CENTER, CENTER);
    textSize(22);
    text(message, width / 2, 90);

    textSize(12);
    fill(150);
    text("Human verification system", width / 2, 120);
  }


  drawButton(label, x, y, w, h) {

    fill(35);
    noStroke();
    rect(x, y, w, h, 4);

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(14);
    text(label, x + w / 2, y + h / 2);
  }


  drawImageFit(img, x, y, w, h) {

    if (!img) return;

    let s = min(w / img.width, h / img.height);

    let newW = img.width * s;
    let newH = img.height * s;

    image(
      img,
      x + (w - newW) / 2,
      y + (h - newH) / 2,
      newW,
      newH
    );
  }


  // =================================
  // ROUND 1: TEXT CAPTCHA
  // =================================

  displayTextCaptcha() {

    this.drawHeader("Please enter the characters you see.");
    textAlign(CENTER, CENTER);
    textSize(15);
    fill(0);
    noStroke();

    text(
      "You need to verify that you are human before entering the exhibition.",
      width / 2,
      150
    );
    this.drawImageFit(
      this.textImage,
      350, 190, 300, 120
    );

    stroke(150);
    fill(255);
    rect(350, 340, 300, 45, 4);

    noStroke();
    fill(30);
    textAlign(LEFT, CENTER);
    textSize(18);

    let cursorIndex = frameCount % 60 < 30 ? "|" : "";

    text(
      this.captchaInput +
      (this.inputActive ? cursorIndex : ""),
      365, 362
    );

    this.drawButton("VERIFY", 425, 420, 150, 45);
  }


  // =================================
  // ROUND 2: IMAGE CAPTCHA
  // =================================

  displayImageCaptcha() {

    this.drawHeader("Select all images containing souls.");

    let startX = 335;
    let startY = 155;

    let cellW = 110;
    let cellH = 100;
    let gap = 5;

    for (let i = 0; i < 9; i++) {

      let x = startX + (i % 3) * (cellW + gap);
      let y = startY + floor(i / 3) * (cellH + gap);

      this.drawImageFit(
        this.captchaImages[i],
        x, y, cellW, cellH
      );

      if (this.selectedImages.includes(i)) {

        noFill();
        stroke(40, 130, 240);
        strokeWeight(5);
        rect(x, y, cellW, cellH);
      }
    }

    this.drawButton("VERIFY", 425, 490, 150, 45);
  }


  // =================================
  // ROUND 3: ROBOT SELECTION
  // =================================

  displayRound3() {
    this.drawHeader("Please identify yourself.");

    let imgW = 215;
    let imgH = 160;

    let gapX = 25;
    let gapY = 20;

    let startX = (width - (3 * imgW + 2 * gapX)) / 2;
    let startY = 130;

  // Draw 8 robot images
    for (let i = 0; i < 8; i++) {
      let col = i % 3;
      let row = Math.floor(i / 3);

      let x = startX + col * (imgW + gapX);
      let y = startY + row * (imgH + gapY);

      let img = this.robotImages[i];

      let scaleFactor = Math.min(
        imgW / img.width,
        imgH / img.height
      );

      let displayW = img.width * scaleFactor;
      let displayH = img.height * scaleFactor;

      image(
        img,
        x + (imgW - displayW) / 2,
        y + (imgH - displayH) / 2,
        displayW,
        displayH
      );
    }

  // Draw the notRobot image in the ninth position
    let col = 2;
    let row = 2;

    let x = startX + col * (imgW + gapX);
    let y = startY + row * (imgH + gapY);

    let img = this.notRobotImage;

    let scaleFactor = Math.min(
      imgW / img.width,
      imgH / img.height
    );

    let displayW = img.width * scaleFactor;
    let displayH = img.height * scaleFactor;

    image(
      img,
      x + (imgW - displayW) / 2,
      y + (imgH - displayH) / 2,
      displayW,
      displayH
    );
  }


  // =================================
  // ROUND 4: DRAW YOURSELF
  // =================================

  displayDrawing(){

    this.drawHeader("Draw yourself.");

  // Drawing area
    fill(255);
    stroke(190);
    strokeWeight(1);
    rect(150, 170, 700, 400);

  // Display drawing
    image(this.drawingLayer, 150, 170);

  // VERIFY button
    this.drawButton("VERIFY", 425, 610, 150, 45);
  }


  // =================================
  // FAILURE
  // =================================

  
  fail() {
    this.state = "failure";
    this.failureStart = frameCount;
  }

    
  displayFailure() {

    background(248);

    fill(50);
    noStroke();

    textAlign(CENTER, CENTER);
    textSize(28);
    text("Verification failed.", width / 2, height / 2);

    textSize(14);
    fill(150);
    text("We couldn't verify that you're human. An AI could have made the exact same choices.", width / 2, height / 2 + 40);

    if (frameCount - this.failureStart > this.failureDuration) {

    // ROUND 1 -> ROUND 2
      if (this.round === 1) {
        this.openRound(2);
      }

    // ROUND 2 -> ROUND 3
      else if (this.round === 2) {
        this.openRound(3);
      }

    // ROUND 3 -> ROUND 4
      else if (this.round === 3) {
        this.openRound(4);
      }

    // ROUND 4 -> MEMORY PROMPT
      else if (this.round === 4) {
        this.state = "idle";
        currentPage = "memory";
      }
    }
}



  // =================================
  // MOUSE PRESSED
  // =================================

  mousePressed() {

    if (this.state !== "active") return;

    // ---------- ROUND 1 ----------
    if (this.round === 1) {

      if (
        mouseX > 350 && mouseX < 650 &&
        mouseY > 340 && mouseY < 385
      ) {
        this.inputActive = true;
      }

      else if (
        mouseX > 425 && mouseX < 575 &&
        mouseY > 420 && mouseY < 465
      ) {
        this.inputActive = false;
        this.captchaInput = "";

        this.fail();
      }

      else {
        this.inputActive = false;
      }
    }


    // ---------- ROUND 2 ----------
    else if (this.round === 2) {

      let startX = 335;
      let startY = 155;
      let cellW = 110;
      let cellH = 100;
      let gap = 5;

      for (let i = 0; i < 9; i++) {

        let x = startX + (i % 3) * (cellW + gap);
        let y = startY + floor(i / 3) * (cellH + gap);

        if (
          mouseX > x && mouseX < x + cellW &&
          mouseY > y && mouseY < y + cellH
        ) {

          if (this.selectedImages.includes(i)) {

            this.selectedImages =
              this.selectedImages.filter(n => n !== i);
          }

          else {
            this.selectedImages.push(i);
          }

          return;
        }
      }

      if (
        mouseX > 425 && mouseX < 575 &&
        mouseY > 490 && mouseY < 535
      ) {
        this.fail();
      }
    }


    // ---------- ROUND 3 ----------
    else if (this.round === 3) {

      let imgW = 215;
      let imgH = 160;

      let gapX = 25;
      let gapY = 20;

      let startX = (width - (3 * imgW + 2 * gapX)) / 2;
      let startY = 100;

  // First row, first image
      let x1 = startX;
      let y1 = startY;

  // Second row, first image
      let x2 = startX;
      let y2 = startY + (imgH + gapY);

  // Third row, third image
      let x3 = startX + 2 * (imgW + gapX);
      let y3 = startY + 2 * (imgH + gapY);

  // Check whether one of the three images is clicked
    if (
      (mouseX > x1 && mouseX < x1 + imgW &&
     mouseY > y1 && mouseY < y1 + imgH) ||

      (mouseX > x2 && mouseX < x2 + imgW &&
     mouseY > y2 && mouseY < y2 + imgH) ||

      (mouseX > x3 && mouseX < x3 + imgW &&
     mouseY > y3 && mouseY < y3 + imgH)
    ) {
      this.fail();
    }
}
      


    // ---------- ROUND 4 ----------
    else if (this.round === 4) {

      // CLEAR
      if (
        mouseX > 650 && mouseX < 740 &&
        mouseY > 565 && mouseY < 605
      ) {
        this.drawingLayer.clear();
      }

      // VERIFY
      // VERIFY
      else if (
        mouseX > 425 && mouseX < 575 &&
        mouseY > 610 && mouseY < 655
      ) {
        this.fail();
      }

      

      
    }
  }


  // =================================
  // KEYBOARD
  // =================================


  keyPressed() {

    if (
      this.round !== 1 ||
      this.state !== "active" ||
      !this.inputActive
    ) return;

    if (keyCode === 8) {
      this.captchaInput = this.captchaInput.slice(0, -1);
      return false;
    }

    else if (keyCode === ENTER || keyCode === RETURN) {
      this.inputActive = false;
      this.fail();
      return false;
    }

    else if (
      key.length === 1 &&
      this.captchaInput.length < 12
    ) {
      this.captchaInput += key;
      return false;
    }
}


  // =================================
  // DRAWING
  // =================================

  mouseDragged() {

    if (
      this.round !== 4 ||
      this.state !== "active"
    ) return;

  // Only draw inside the 700 × 400 area
    if (
      mouseX > 150 && mouseX < 850 &&
      mouseY > 170 && mouseY < 570
    ) {

      this.drawingLayer.stroke(0);
      this.drawingLayer.strokeWeight(4);
      this.drawingLayer.strokeCap(ROUND);

      this.drawingLayer.line(
        pmouseX - 150,
        pmouseY - 170,
        mouseX - 150,
        mouseY - 170
      );
    }
  }
}
