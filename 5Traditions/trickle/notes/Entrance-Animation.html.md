<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>GSAP ScrollTrigger Demo</title>
  <link rel="stylesheet" href="style.css" />
</head>

<body>
  <div class="wrapper">
    <div class="content">
      <section class="section hero">
        <video id="heroVideo" autoplay muted playsinline>
          <source src="https://pub-4794858a5f144fa4aab3cf8180c4c73b.r2.dev/ImgRot.mp4" type="video/mp4" />
        </video>
        <div class="fade-overlay"></div>
        <button id="continueBtn">Continue</button>
      </section>
    </div>
    <div class="image-container">
      <img src="https://pub-4794858a5f144fa4aab3cf8180c4c73b.r2.dev/Pent.png" alt="image">
    </div>
  </div>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
  <script src="script.js"></script>
</body>

</html>