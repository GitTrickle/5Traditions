* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
body {
  background-color: #000;
  overflow-x: hidden;
}
.wrapper {
  position: relative;
  width: 100%;
  height: 100%;
}
.content {
  position: relative;
  width: 100%;
  overflow-x: hidden;
}
.content .section {
  width: 100%;
  height: 100vh;
}
.hero {
  position: relative;
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

/* black fade overlay */
.fade-overlay {
  position: absolute;
  inset: 0;
  background: black;
  opacity: 0;
  z-index: 10;
  transition: opacity 1s ease;
}

/* video styling */
.hero video {
  width: 80%;
  max-width: 900px;
  height: auto;
  border-radius: 50%;
  object-fit: cover;
  position: relative;
  z-index: 1;
}

/* Continue Button */
#continueBtn {
  position: absolute;
  bottom: 15%;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 24px;
  font-size: 18px;
  border: none;
  background: #fff;
  color: #000;
  cursor: pointer;
  display: none; /* hidden initially */
  z-index: 500;
}

.image-container {
  width: 100%;
  height: 100vh;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  perspective: 500px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.image-container img {
  max-width: 100%;
  height: auto;
  display: block;
  transform-origin: center center;
}